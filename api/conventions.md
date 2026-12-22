---
title: "DZ API: Conventions"
description: "Pagination, filtering, sorting, rate limits, idempotency, versioning, and data formats for the DZ Enterprise API."
source: https://thenameisdmitry.github.io/KBDZ/api/conventions
section: "API Reference"
---

# Conventions

This page describes the rules that apply to every endpoint of the DZ Enterprise API: pagination, filtering and sorting, rate limits, idempotency, versioning, and data formats. Because these rules are the same for all resources, the endpoint pages do not repeat them.

## Pagination

Every collection endpoint returns the same list envelope and accepts the same two parameters, `limit` and `offset`. The maximum page size is 100. When a request contains a `limit` above 100, the API reduces the value to 100 and processes the request. Therefore, the client must use the `limit` value returned in the response. The parameters and the envelope are described below:

Pagination parameters

| Parameter | Type    | Required | Description                                         |
| --------- | ------- | -------- | --------------------------------------------------- |
| `limit`   | integer | Optional | Results per page. Default: 20. Maximum: 100.        |
| `offset`  | integer | Optional | Results to skip before the page starts. Default: 0. |

List envelope

| Field    | Type    | Description                                                             |
| -------- | ------- | ----------------------------------------------------------------------- |
| `data`   | array   | The page of results. Empty when nothing matches the filter; never null. |
| `total`  | integer | Total number of records matching the filter, across all pages.          |
| `limit`  | integer | The limit applied to this response, after clamping to the maximum.      |
| `offset` | integer | The offset applied to this response.                                    |

Response: 200 OK

```json
{
  "data": [
    "…"
  ],
  "total": 137,
  "limit": 20,
  "offset": 0
}
```

### Retrieving every page

To retrieve all records, request pages until `offset` reaches `total`. A page with fewer records than the limit does not mean that the collection has ended, because a filter applied after paging can return a short page while more pages remain. See the example below:

Pagination

cURL

```bash
curl -X GET "https://api.dzenterprise.io/v1/accounts?limit=50&offset=100&sort=-created_at" \
  -H "Authorization: Bearer {access_token}"
```

Python

```python
import requests

BASE_URL = "https://api.dzenterprise.io/v1"
headers = {"Authorization": "Bearer {access_token}"}

def iter_accounts(page_size=100):
    """Walk every page until the envelope says we have seen them all."""
    offset = 0
    while True:
        response = requests.get(
            f"{BASE_URL}/accounts",
            params={"limit": page_size, "offset": offset},
            headers=headers,
        )
        payload = response.json()
        yield from payload["data"]

        offset += page_size
        if offset >= payload["total"]:
            break
```

JavaScript

```javascript
const BASE_URL = 'https://api.dzenterprise.io/v1';
const headers = { Authorization: `Bearer ${accessToken}` };

async function* iterAccounts(pageSize = 100) {
  let offset = 0;

  while (true) {
    const query = new URLSearchParams({ limit: pageSize, offset });
    const response = await fetch(`${BASE_URL}/accounts?${query}`, { headers });
    const payload = await response.json();

    yield* payload.data;

    offset += pageSize;
    if (offset >= payload.total) break;
  }
}
```

## Filtering and sorting

Each endpoint documents its own filters (for example, `status` on Accounts or `account_id` on Transactions). When a request contains several filters, the API combines them with AND. The parameters listed below are available on every collection:

Common query parameters

| Parameter        | Type   | Required | Description                                                                            |
| ---------------- | ------ | -------- | -------------------------------------------------------------------------------------- |
| `sort`           | string | Optional | Field to sort by. Prefix with a hyphen for descending order, for example -created\_at. |
| `created_after`  | string | Optional | RFC 3339 timestamp. Returns records created strictly after this instant.               |
| `created_before` | string | Optional | RFC 3339 timestamp. Returns records created strictly before this instant.              |

By default, results are sorted by `-created_at`, so the newest record comes first. Sorting is applied before paging.

## Rate limits

Requests are limited per client and per environment: **600 requests per minute** on production and **120 requests per minute** on UAT. When a client exceeds the limit, the API returns `429 rate_limit_exceeded`. Every response contains the headers listed below, which show the remaining budget. Based on these values, the client can reduce its request rate before it reaches the limit.

Rate limit headers

| Field                   | Type    | Description                                          |
| ----------------------- | ------- | ---------------------------------------------------- |
| `X-RateLimit-Limit`     | integer | Requests permitted in the current window.            |
| `X-RateLimit-Remaining` | integer | Requests still available in the current window.      |
| `X-RateLimit-Reset`     | integer | Unix timestamp at which the window resets.           |
| `Retry-After`           | integer | Sent with 429 only. Seconds to wait before retrying. |

For the retry pattern that waits for the `Retry-After` interval, see [Errors](https://thenameisdmitry.github.io/api/errors).

## Idempotency

`GET`, `PATCH`, and `DELETE` requests are idempotent: repeating them leaves the resource in the same state. `POST` requests are not idempotent. If a `POST` request times out, the client cannot tell whether the resource was created, and a simple retry can create a duplicate.

To make a `POST` request safe to repeat, send an `Idempotency-Key` header with it. Generate one UUID for each logical operation and reuse it on every retry of that operation. The API processes the first request with a given key. Any later request with the same key returns the original response, and the API does not create a second resource. Keys are retained for 24 hours.

POST /transactions

cURL

```bash
curl -X POST "https://api.dzenterprise.io/v1/transactions" \
  -H "Authorization: Bearer {access_token}" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: 5f2b8c14-9d7a-4e31-b6c0-1a2f3e4d5c6b" \
  -d '{
    "account_id": "acc_007",
    "type": "wire",
    "amount": 5000.00,
    "currency": "USD"
  }'
```

Python

```python
import uuid
import requests

BASE_URL = "https://api.dzenterprise.io/v1"

# Generate the key once, then reuse it for every retry of this same payment.
idempotency_key = str(uuid.uuid4())

headers = {
    "Authorization": "Bearer {access_token}",
    "Content-Type": "application/json",
    "Idempotency-Key": idempotency_key,
}

payload = {
    "account_id": "acc_007",
    "type": "wire",
    "amount": 5000.00,
    "currency": "USD",
}

response = requests.post(f"{BASE_URL}/transactions", json=payload, headers=headers)
print(response.json())
```

JavaScript

```javascript
// Generate the key once, then reuse it for every retry of this same payment.
const idempotencyKey = crypto.randomUUID();

const response = await fetch('https://api.dzenterprise.io/v1/transactions', {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${accessToken}`,
    'Content-Type': 'application/json',
    'Idempotency-Key': idempotencyKey,
  },
  body: JSON.stringify({
    account_id: 'acc_007',
    type: 'wire',
    amount: 5000.0,
    currency: 'USD',
  }),
});

console.log(await response.json());
```

## Versioning and deprecation

The major version is part of the path (`/v1`). It changes only when a breaking change is introduced, and two major versions run in parallel for at least twelve months.

The following changes are **not** breaking, and client applications must handle them without a new release:

- A new field added to a response object.
- A new optional request parameter.
- A new value added to an existing enumeration.
- A new endpoint or a new error code.

When an endpoint is deprecated, its responses contain a `Deprecation` header with the announcement date and a `Sunset` header with the date when the endpoint stops responding. Both dates are published in the changelog before the headers appear.

## Data formats

The API accepts and returns `application/json` only. Field names are written in lowercase with underscores. The formats used across the API are described below:

Formats used across the API

| Field          | Type   | Description                                                                                                      |
| -------------- | ------ | ---------------------------------------------------------------------------------------------------------------- |
| `Timestamps`   | string | RFC 3339 in UTC, for example 2026-03-15T10:30:00Z. Fields ending in \_at are timestamps.                         |
| `Dates`        | string | ISO 8601 calendar dates without a time component, for example 2026-01-15. Fields ending in \_date are dates.     |
| `Money`        | number | Decimal in the major unit of the currency, for example 12500000.00 for GBP. Always paired with a currency field. |
| `Currency`     | string | ISO 4217 three-letter code in upper case, for example GBP.                                                       |
| `Identifiers`  | string | Opaque, prefixed strings such as acc\_007 or prt\_BNPParibas\_001. Treat them as opaque and never parse them.    |
| `Enumerations` | string | Lower case with underscores, for example money\_market. New values may be added in a minor release.              |

### Null and absent fields

A `null` field is present in the response and intentionally empty. An absent field is not returned at all, usually because the token does not have the scope required to see it. In a `PATCH` request, sending `null` clears the value, whereas omitting the field leaves the value unchanged.

Related

[Base URL & Authentication](https://thenameisdmitry.github.io/api/authentication) · · [Errors](https://thenameisdmitry.github.io/api/errors)
