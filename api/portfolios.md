---
title: "DZ API: Portfolios"
description: "CRUD endpoints for managing DZ Portfolios and their Account allocations."
source: https://thenameisdmitry.github.io/KBDZ/api/portfolios
section: "API Reference"
---

# Portfolios

Create and manage Portfolios in your environment. The API supports full CRUD operations.

A Portfolio aggregates assets from one or more Accounts and tracks its own total value, currency, and investment strategy. To learn more about assembling Portfolios in the DZ environment, see the [Reference Data User Guide](https://thenameisdmitry.github.io/KBDZ/docs/stub). Pagination, filtering, and idempotency follow the shared · [Conventions](https://thenameisdmitry.github.io/KBDZ/api/conventions).

`GET /portfolios`

### List portfolios

Returns a paginated list of Portfolios. Filter by strategy or status to narrow results.

Query parameters

| Parameter  | Type    | Required | Description                                                           |
| ---------- | ------- | -------- | --------------------------------------------------------------------- |
| `strategy` | string  | Optional | Filter by investment strategy label, for example "loan benchmarking". |
| `status`   | string  | Optional | Filter by status. One of: active, paused, closed.                     |
| `limit`    | integer | Optional | Results per page. Default: 20. Maximum: 100.                          |
| `offset`   | integer | Optional | Results to skip before the page starts. Default: 0.                   |

Request

cURL

```bash
curl -X GET "https://api.dzenterprise.io/v1/portfolios?strategy=loan%20benchmarking&limit=20" \
  -H "Authorization: Bearer {access_token}" \
  -H "Content-Type: application/json"
```

Python

```python
import requests

BASE_URL = "https://api.dzenterprise.io/v1"

params  = {"strategy": "loan benchmarking", "limit": 20}
headers = {"Authorization": "Bearer {access_token}"}

response = requests.get(f"{BASE_URL}/portfolios", params=params, headers=headers)
print(response.json())
```

JavaScript

```javascript
const BASE_URL = 'https://api.dzenterprise.io/v1';

const query = new URLSearchParams({ strategy: 'loan benchmarking', limit: 20 });

const response = await fetch(`${BASE_URL}/portfolios?${query}`, {
  headers: { Authorization: `Bearer ${accessToken}` },
});

const { data } = await response.json();
console.log(data);
```

Response fields

| Field    | Type    | Description                                                            |
| -------- | ------- | ---------------------------------------------------------------------- |
| `data`   | array   | The page of Portfolio objects. Empty when nothing matches, never null. |
| `total`  | integer | Total Portfolios matching the filter, across all pages.                |
| `limit`  | integer | The limit applied to this response, after clamping to 100.             |
| `offset` | integer | The offset applied to this response.                                   |

Response: 200 OK

```json
{
  "data": [
    {
      "portfolio_id": "prt_BNPParibas_001",
      "name": "BHMS Portfolio BNP Paribas",
      "strategy": "loan benchmarking",
      "currency": "GBP",
      "total_value": 20000000,
      "status": "active",
      "accounts": [
        {
          "id": "acc_007",
          "name": "BHMS Account 007",
          "owner_id": "james_b",
          "type": "fee",
          "allocation_pct": 58.93
        },
        {
          "id": "acc_8901",
          "name": "US PNGN Account 8901",
          "owner_id": "felix_l",
          "type": "custody",
          "allocation_pct": 41.07
        }
      ],
      "created_at": "2026-02-01T08:00:00Z",
      "updated_at": "2026-03-25T11:15:00Z"
    },
    {
      "portfolio_id": "prt_BNY_897",
      "name": "Derivatives Portfolio",
      "strategy": "conservative",
      "currency": "GBP",
      "total_value": 3420000,
      "status": "active",
      "accounts": [
        {
          "id": "acc_007",
          "name": "BHMS Account 007",
          "owner_id": "james_b",
          "type": "fee",
          "allocation_pct": 58.93
        },
        {
          "id": "acc_8901",
          "name": "US PNGN Account 8901",
          "owner_id": "felix_l",
          "type": "custody",
          "allocation_pct": 41.07
        }
      ],
      "created_at": "2026-02-01T08:00:00Z",
      "updated_at": "2026-03-25T11:15:00Z"
    }
  ],
  "total": 2,
  "limit": 20,
  "offset": 0
}
```

`GET /portfolios/{portfolio_id}`

### Get portfolio by ID

Retrieves a single Portfolio, including its current total value and Account allocations.

Path parameters

| Parameter      | Type   | Required | Description                                            |
| -------------- | ------ | -------- | ------------------------------------------------------ |
| `portfolio_id` | string | Required | Unique Portfolio ID, for example prt\_BNPParibas\_001. |

Request

cURL

```bash
curl -X GET "https://api.dzenterprise.io/v1/portfolios/prt_BNPParibas_001" \
  -H "Authorization: Bearer {access_token}"
```

Python

```python
import requests

BASE_URL     = "https://api.dzenterprise.io/v1"
PORTFOLIO_ID = "prt_BNPParibas_001"

headers = {"Authorization": "Bearer {access_token}"}

response = requests.get(f"{BASE_URL}/portfolios/{PORTFOLIO_ID}", headers=headers)
print(response.json())
```

JavaScript

```javascript
const BASE_URL = 'https://api.dzenterprise.io/v1';
const portfolioId = 'prt_BNPParibas_001';

const response = await fetch(`${BASE_URL}/portfolios/${portfolioId}`, {
  headers: { Authorization: `Bearer ${accessToken}` },
});

console.log(await response.json());
```

Response fields: Portfolio object

| Field          | Type   | Description                                                                   |
| -------------- | ------ | ----------------------------------------------------------------------------- |
| `portfolio_id` | string | Unique Portfolio identifier, generated by the API.                            |
| `name`         | string | Descriptive name shown in the UI.                                             |
| `strategy`     | string | Investment strategy label, for example "loan benchmarking" or "conservative". |
| `currency`     | string | ISO 4217 base currency. Fixed at creation.                                    |
| `total_value`  | number | Sum of all Account balances, in the major unit of currency.                   |
| `status`       | string | One of: active, paused, closed.                                               |
| `accounts`     | array  | Accounts allocated to this Portfolio. See the allocation object below.        |
| `created_at`   | string | RFC 3339 timestamp in UTC.                                                    |
| `updated_at`   | string | RFC 3339 timestamp in UTC of the last change.                                 |

Response fields: accounts\[] allocation object

| Field            | Type   | Description                                                              |
| ---------------- | ------ | ------------------------------------------------------------------------ |
| `id`             | string | Unique Account identifier.                                               |
| `name`           | string | Account display name, denormalized for convenience.                      |
| `owner_id`       | string | Identifier of the user who owns the Account.                             |
| `type`           | string | Account type. One of: trading, operating, custody, fee.                  |
| `allocation_pct` | number | Share of the Portfolio held in this Account. All allocations sum to 100. |

Response: 200 OK

```json
{
  "portfolio_id": "prt_BNPParibas_001",
  "name": "BHMS Portfolio BNP Paribas",
  "strategy": "loan benchmarking",
  "currency": "GBP",
  "total_value": 20000000,
  "status": "active",
  "accounts": [
    {
      "id": "acc_007",
      "name": "BHMS Account 007",
      "owner_id": "james_b",
      "type": "fee",
      "allocation_pct": 58.93
    },
    {
      "id": "acc_8901",
      "name": "US PNGN Account 8901",
      "owner_id": "felix_l",
      "type": "custody",
      "allocation_pct": 41.07
    }
  ],
  "created_at": "2026-02-01T08:00:00Z",
  "updated_at": "2026-03-25T11:15:00Z"
}
```

`POST /portfolios`

### Create portfolio

Creates a Portfolio and attaches the supplied Account allocations.

Request body

| Parameter                   | Type   | Required | Description                                                                      |
| --------------------------- | ------ | -------- | -------------------------------------------------------------------------------- |
| `name`                      | string | Required | Descriptive name for the Portfolio.                                              |
| `strategy`                  | string | Required | Investment strategy label, for example "loan benchmarking".                      |
| `currency`                  | string | Required | ISO 4217 base currency. Cannot be changed later.                                 |
| `accounts`                  | array  | Optional | Accounts investing in this Portfolio. Omit to create an empty Portfolio.         |
| `accounts[].id`             | string | Required | Unique identifier of the Account. Required when accounts is supplied.            |
| `accounts[].allocation_pct` | number | Required | Share of the Portfolio held in this Account. All values must sum to exactly 100. |

**Note:** `portfolio_id` is generated by the API and must not be sent. The fields inside `accounts[]` are required only when the `accounts` array is supplied; if it is omitted, the Portfolio is created with no allocations. Allocations that do not sum to 100 are rejected with `422 validation_failed`.

Request

cURL

```bash
curl -X POST "https://api.dzenterprise.io/v1/portfolios" \
  -H "Authorization: Bearer {access_token}" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: 7c1d4a90-3b52-4f88-9e10-6d5a2b7c8e41" \
  -d '{
    "name": "BHMS Portfolio BNP Paribas",
    "strategy": "loan benchmarking",
    "currency": "GBP",
    "accounts": [
      { "id": "acc_007",  "allocation_pct": 58.93 },
      { "id": "acc_8901", "allocation_pct": 41.07 }
    ]
  }'
```

Python

```python
import uuid
import requests

BASE_URL = "https://api.dzenterprise.io/v1"

headers = {
    "Authorization": "Bearer {access_token}",
    "Content-Type": "application/json",
    "Idempotency-Key": str(uuid.uuid4()),
}

payload = {
    "name": "BHMS Portfolio BNP Paribas",
    "strategy": "loan benchmarking",
    "currency": "GBP",
    "accounts": [
        {"id": "acc_007",  "allocation_pct": 58.93},
        {"id": "acc_8901", "allocation_pct": 41.07},
    ],
}

response = requests.post(f"{BASE_URL}/portfolios", json=payload, headers=headers)
print(response.json())
```

JavaScript

```javascript
const BASE_URL = 'https://api.dzenterprise.io/v1';

const response = await fetch(`${BASE_URL}/portfolios`, {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${accessToken}`,
    'Content-Type': 'application/json',
    'Idempotency-Key': crypto.randomUUID(),
  },
  body: JSON.stringify({
    name: 'BHMS Portfolio BNP Paribas',
    strategy: 'loan benchmarking',
    currency: 'GBP',
    accounts: [
      { id: 'acc_007', allocation_pct: 58.93 },
      { id: 'acc_8901', allocation_pct: 41.07 },
    ],
  }),
});

console.log(await response.json());
```

Response fields: Portfolio object

| Field          | Type   | Description                                                                   |
| -------------- | ------ | ----------------------------------------------------------------------------- |
| `portfolio_id` | string | Unique Portfolio identifier, generated by the API.                            |
| `name`         | string | Descriptive name shown in the UI.                                             |
| `strategy`     | string | Investment strategy label, for example "loan benchmarking" or "conservative". |
| `currency`     | string | ISO 4217 base currency. Fixed at creation.                                    |
| `total_value`  | number | Sum of all Account balances, in the major unit of currency.                   |
| `status`       | string | One of: active, paused, closed.                                               |
| `accounts`     | array  | Accounts allocated to this Portfolio. See the allocation object below.        |
| `created_at`   | string | RFC 3339 timestamp in UTC.                                                    |
| `updated_at`   | string | RFC 3339 timestamp in UTC of the last change.                                 |

Response: 201 Created

```json
{
  "portfolio_id": "prt_BNPParibas_001",
  "name": "BHMS Portfolio BNP Paribas",
  "strategy": "loan benchmarking",
  "currency": "GBP",
  "total_value": 20000000,
  "status": "active",
  "accounts": [
    {
      "id": "acc_007",
      "name": "BHMS Account 007",
      "owner_id": "james_b",
      "type": "fee",
      "allocation_pct": 58.93
    },
    {
      "id": "acc_8901",
      "name": "US PNGN Account 8901",
      "owner_id": "felix_l",
      "type": "custody",
      "allocation_pct": 41.07
    }
  ],
  "created_at": "2026-02-01T08:00:00Z",
  "updated_at": "2026-03-25T11:15:00Z"
}
```

`PATCH /portfolios/{portfolio_id}`

### Update portfolio

Partially updates a Portfolio. Only the fields you send are modified.

Path parameters

| Parameter      | Type   | Required | Description          |
| -------------- | ------ | -------- | -------------------- |
| `portfolio_id` | string | Required | Unique Portfolio ID. |

Request body

| Parameter  | Type   | Required | Description                                 |
| ---------- | ------ | -------- | ------------------------------------------- |
| `name`     | string | Optional | New display name for the Portfolio.         |
| `strategy` | string | Optional | Updated investment strategy label.          |
| `status`   | string | Optional | New status. One of: active, paused, closed. |

Allocations are not editable here. Change them by updating the Accounts attached to the Portfolio, so the sum can be revalidated as a whole.

Request

cURL

```bash
curl -X PATCH "https://api.dzenterprise.io/v1/portfolios/prt_BNPParibas_001" \
  -H "Authorization: Bearer {access_token}" \
  -H "Content-Type: application/json" \
  -d '{"name": "BHMS Core Growth Portfolio", "strategy": "moderate"}'
```

Python

```python
import requests

BASE_URL     = "https://api.dzenterprise.io/v1"
PORTFOLIO_ID = "prt_BNPParibas_001"

headers = {
    "Authorization": "Bearer {access_token}",
    "Content-Type": "application/json",
}

payload = {"name": "BHMS Core Growth Portfolio", "strategy": "moderate"}

response = requests.patch(
    f"{BASE_URL}/portfolios/{PORTFOLIO_ID}", json=payload, headers=headers
)
print(response.json())
```

JavaScript

```javascript
const BASE_URL = 'https://api.dzenterprise.io/v1';
const portfolioId = 'prt_BNPParibas_001';

const response = await fetch(`${BASE_URL}/portfolios/${portfolioId}`, {
  method: 'PATCH',
  headers: {
    Authorization: `Bearer ${accessToken}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ name: 'BHMS Core Growth Portfolio', strategy: 'moderate' }),
});

console.log(await response.json());
```

Response fields: Portfolio object

| Field          | Type   | Description                                                                   |
| -------------- | ------ | ----------------------------------------------------------------------------- |
| `portfolio_id` | string | Unique Portfolio identifier, generated by the API.                            |
| `name`         | string | Descriptive name shown in the UI.                                             |
| `strategy`     | string | Investment strategy label, for example "loan benchmarking" or "conservative". |
| `currency`     | string | ISO 4217 base currency. Fixed at creation.                                    |
| `total_value`  | number | Sum of all Account balances, in the major unit of currency.                   |
| `status`       | string | One of: active, paused, closed.                                               |
| `accounts`     | array  | Accounts allocated to this Portfolio. See the allocation object below.        |
| `created_at`   | string | RFC 3339 timestamp in UTC.                                                    |
| `updated_at`   | string | RFC 3339 timestamp in UTC of the last change.                                 |

Response: 200 OK

```json
{
  "portfolio_id": "prt_BNPParibas_001",
  "name": "BHMS Core Growth Portfolio",
  "strategy": "moderate",
  "currency": "GBP",
  "total_value": 20000000,
  "status": "active",
  "accounts": [
    {
      "id": "acc_007",
      "name": "BHMS Account 007",
      "owner_id": "james_b",
      "type": "fee",
      "allocation_pct": 58.93
    },
    {
      "id": "acc_8901",
      "name": "US PNGN Account 8901",
      "owner_id": "felix_l",
      "type": "custody",
      "allocation_pct": 41.07
    }
  ],
  "created_at": "2026-02-01T08:00:00Z",
  "updated_at": "2026-04-05T10:00:00Z"
}
```

`DELETE /portfolios/{portfolio_id}`

### Remove portfolio

Permanently deletes a Portfolio and all its holdings records.

Path parameters

| Parameter      | Type   | Required | Description                    |
| -------------- | ------ | -------- | ------------------------------ |
| `portfolio_id` | string | Required | Unique Portfolio ID to delete. |

A Portfolio with unsettled Transactions returns `409 conflict`. The Accounts themselves are not deleted.

Request

cURL

```bash
curl -X DELETE "https://api.dzenterprise.io/v1/portfolios/prt_BNPParibas_001" \
  -H "Authorization: Bearer {access_token}"
```

Python

```python
import requests

BASE_URL     = "https://api.dzenterprise.io/v1"
PORTFOLIO_ID = "prt_BNPParibas_001"

headers = {"Authorization": "Bearer {access_token}"}

response = requests.delete(f"{BASE_URL}/portfolios/{PORTFOLIO_ID}", headers=headers)
print(response.status_code)  # 204
```

JavaScript

```javascript
const BASE_URL = 'https://api.dzenterprise.io/v1';
const portfolioId = 'prt_BNPParibas_001';

const response = await fetch(`${BASE_URL}/portfolios/${portfolioId}`, {
  method: 'DELETE',
  headers: { Authorization: `Bearer ${accessToken}` },
});

console.log(response.status); // 204
```

Response: 204 No Content

```
// No body returned
```
