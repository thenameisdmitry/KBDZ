---
title: "DZ API: Accounts"
description: "CRUD endpoints for managing DZ Custodian Accounts."
source: https://thenameisdmitry.github.io/KBDZ/api/accounts
section: "API Reference"
---

# Accounts

Create and manage Accounts in your environment. The API supports full CRUD operations.

For Account management, Account parameters, and reference data in the DZ environment, see the [Reference Data User Guide](https://thenameisdmitry.github.io/KBDZ/docs/stub). Pagination, filtering, and idempotency work the same way here as everywhere else: see · [Conventions](https://thenameisdmitry.github.io/KBDZ/api/conventions) and · [Errors](https://thenameisdmitry.github.io/KBDZ/api/errors).

`GET /accounts`

### List accounts

Returns a paginated list of Accounts. Filter by status to narrow results.

Query parameters

| Parameter | Type    | Required | Description                                                  |
| --------- | ------- | -------- | ------------------------------------------------------------ |
| `limit`   | integer | Optional | Results per page. Default: 20. Maximum: 100.                 |
| `offset`  | integer | Optional | Results to skip before the page starts. Default: 0.          |
| `status`  | string  | Optional | Filter by Account status. One of: active, suspended, closed. |

Request

cURL

```bash
curl -X GET "https://api.dzenterprise.io/v1/accounts?limit=20&offset=0&status=active" \
  -H "Authorization: Bearer {access_token}" \
  -H "Content-Type: application/json"
```

Python

```python
import requests

BASE_URL = "https://api.dzenterprise.io/v1"

params  = {"limit": 20, "offset": 0, "status": "active"}
headers = {"Authorization": "Bearer {access_token}"}

response = requests.get(f"{BASE_URL}/accounts", params=params, headers=headers)
data = response.json()
print(data["data"])
```

JavaScript

```javascript
const BASE_URL = 'https://api.dzenterprise.io/v1';

const query = new URLSearchParams({ limit: 20, offset: 0, status: 'active' });

const response = await fetch(`${BASE_URL}/accounts?${query}`, {
  headers: { Authorization: `Bearer ${accessToken}` },
});

const { data } = await response.json();
console.log(data);
```

Response fields

| Field    | Type    | Description                                                          |
| -------- | ------- | -------------------------------------------------------------------- |
| `data`   | array   | The page of Account objects. Empty when nothing matches, never null. |
| `total`  | integer | Total Accounts matching the filter, across all pages.                |
| `limit`  | integer | The limit applied to this response, after clamping to 100.           |
| `offset` | integer | The offset applied to this response.                                 |

Response: 200 OK

```json
{
  "data": [
    {
      "id": "acc_007",
      "owner_id": "james_b",
      "name": "BHMS Account 007",
      "type": "fee",
      "currency": "GBP",
      "balance": 12500000,
      "status": "active",
      "created_at": "2026-03-15T10:30:00Z",
      "updated_at": "2026-03-20T14:22:00Z"
    },
    {
      "id": "acc_006",
      "owner_id": "alec_t",
      "name": "Operating Account",
      "type": "operating",
      "currency": "GBP",
      "balance": 42000000,
      "status": "active",
      "created_at": "2026-03-15T10:30:00Z",
      "updated_at": "2026-03-20T14:22:00Z"
    }
  ],
  "total": 2,
  "limit": 20,
  "offset": 0
}
```

`GET /accounts/{id}`

### Get account by ID

Retrieves the full details of a single Account by its unique identifier.

Path parameters

| Parameter | Type   | Required | Description                                  |
| --------- | ------ | -------- | -------------------------------------------- |
| `id`      | string | Required | The unique Account ID, for example acc\_007. |

Request

cURL

```bash
curl -X GET "https://api.dzenterprise.io/v1/accounts/acc_007" \
  -H "Authorization: Bearer {access_token}"
```

Python

```python
import requests

BASE_URL = "https://api.dzenterprise.io/v1"
ACCOUNT_ID = "acc_007"

headers = {"Authorization": "Bearer {access_token}"}

response = requests.get(f"{BASE_URL}/accounts/{ACCOUNT_ID}", headers=headers)
print(response.json())
```

JavaScript

```javascript
const BASE_URL = 'https://api.dzenterprise.io/v1';
const accountId = 'acc_007';

const response = await fetch(`${BASE_URL}/accounts/${accountId}`, {
  headers: { Authorization: `Bearer ${accessToken}` },
});

console.log(await response.json());
```

Response fields: Account object

| Field        | Type   | Description                                                                              |
| ------------ | ------ | ---------------------------------------------------------------------------------------- |
| `id`         | string | Unique Account identifier. Opaque, do not parse it.                                      |
| `owner_id`   | string | Identifier of the user who owns this Account.                                            |
| `name`       | string | Human-readable label shown in the UI.                                                    |
| `type`       | string | Purpose the Account serves. One of: trading, operating, custody, fee. Fixed at creation. |
| `currency`   | string | ISO 4217 code. Fixed at creation.                                                        |
| `balance`    | number | Current balance in the major unit of currency.                                           |
| `status`     | string | One of: active, suspended, closed.                                                       |
| `created_at` | string | RFC 3339 timestamp in UTC.                                                               |
| `updated_at` | string | RFC 3339 timestamp in UTC of the last change.                                            |

Response: 200 OK

```json
{
  "id": "acc_007",
  "owner_id": "james_b",
  "name": "BHMS Account 007",
  "type": "fee",
  "currency": "GBP",
  "balance": 12500000,
  "status": "active",
  "created_at": "2026-03-15T10:30:00Z",
  "updated_at": "2026-03-20T14:22:00Z"
}
```

`POST /accounts`

### Create account

Creates an Account for the specified owner and returns the created resource.

Request body

| Parameter  | Type   | Required | Description                                                                      |
| ---------- | ------ | -------- | -------------------------------------------------------------------------------- |
| `owner_id` | string | Required | ID of the user who owns this Account.                                            |
| `name`     | string | Required | Human-readable label for the Account.                                            |
| `type`     | string | Required | Account type. One of: trading, operating, custody, fee. Cannot be changed later. |
| `currency` | string | Required | ISO 4217 currency code, for example USD, EUR, GBP. Cannot be changed later.      |

Send an `Idempotency-Key` header so a retry after a timeout returns the original Account instead of creating a second one.

Request

cURL

```bash
curl -X POST "https://api.dzenterprise.io/v1/accounts" \
  -H "Authorization: Bearer {access_token}" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: 5f2b8c14-9d7a-4e31-b6c0-1a2f3e4d5c6b" \
  -d '{
    "owner_id": "james_b",
    "name": "Main Trading Account",
    "type": "trading",
    "currency": "USD"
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
    "owner_id": "james_b",
    "name": "Main Trading Account",
    "type": "trading",
    "currency": "USD",
}

response = requests.post(f"{BASE_URL}/accounts", json=payload, headers=headers)
print(response.json())
```

JavaScript

```javascript
const BASE_URL = 'https://api.dzenterprise.io/v1';

const response = await fetch(`${BASE_URL}/accounts`, {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${accessToken}`,
    'Content-Type': 'application/json',
    'Idempotency-Key': crypto.randomUUID(),
  },
  body: JSON.stringify({
    owner_id: 'james_b',
    name: 'Main Trading Account',
    type: 'trading',
    currency: 'USD',
  }),
});

console.log(await response.json());
```

Response fields: Account object

| Field        | Type   | Description                                                                              |
| ------------ | ------ | ---------------------------------------------------------------------------------------- |
| `id`         | string | Unique Account identifier. Opaque, do not parse it.                                      |
| `owner_id`   | string | Identifier of the user who owns this Account.                                            |
| `name`       | string | Human-readable label shown in the UI.                                                    |
| `type`       | string | Purpose the Account serves. One of: trading, operating, custody, fee. Fixed at creation. |
| `currency`   | string | ISO 4217 code. Fixed at creation.                                                        |
| `balance`    | number | Current balance in the major unit of currency.                                           |
| `status`     | string | One of: active, suspended, closed.                                                       |
| `created_at` | string | RFC 3339 timestamp in UTC.                                                               |
| `updated_at` | string | RFC 3339 timestamp in UTC of the last change.                                            |

Response: 201 Created

```json
{
  "id": "acc_007",
  "owner_id": "james_b",
  "name": "BHMS Account 007",
  "type": "fee",
  "currency": "GBP",
  "balance": 12500000,
  "status": "active",
  "created_at": "2026-03-15T10:30:00Z",
  "updated_at": "2026-03-20T14:22:00Z"
}
```

`PATCH /accounts/{id}`

### Update account

Partially updates an Account. Only the fields you send are modified.

Path parameters

| Parameter | Type   | Required | Description            |
| --------- | ------ | -------- | ---------------------- |
| `id`      | string | Required | The unique Account ID. |

Request body

| Parameter | Type   | Required | Description                                    |
| --------- | ------ | -------- | ---------------------------------------------- |
| `name`    | string | Optional | New display name for the Account.              |
| `status`  | string | Optional | New status. One of: active, suspended, closed. |

The `type` and `currency` of an Account are set once, at creation. You cannot change either later: sending them returns `422 validation_failed`.

Request

cURL

```bash
curl -X PATCH "https://api.dzenterprise.io/v1/accounts/acc_007" \
  -H "Authorization: Bearer {access_token}" \
  -H "Content-Type: application/json" \
  -d '{"name": "Primary Custodian Account", "status": "active"}'
```

Python

```python
import requests

BASE_URL   = "https://api.dzenterprise.io/v1"
ACCOUNT_ID = "acc_007"

headers = {
    "Authorization": "Bearer {access_token}",
    "Content-Type": "application/json",
}

payload = {"name": "Primary Custodian Account", "status": "active"}

response = requests.patch(
    f"{BASE_URL}/accounts/{ACCOUNT_ID}", json=payload, headers=headers
)
print(response.json())
```

JavaScript

```javascript
const BASE_URL = 'https://api.dzenterprise.io/v1';
const accountId = 'acc_007';

const response = await fetch(`${BASE_URL}/accounts/${accountId}`, {
  method: 'PATCH',
  headers: {
    Authorization: `Bearer ${accessToken}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ name: 'Primary Custodian Account', status: 'active' }),
});

console.log(await response.json());
```

Response fields: Account object

| Field        | Type   | Description                                                                              |
| ------------ | ------ | ---------------------------------------------------------------------------------------- |
| `id`         | string | Unique Account identifier. Opaque, do not parse it.                                      |
| `owner_id`   | string | Identifier of the user who owns this Account.                                            |
| `name`       | string | Human-readable label shown in the UI.                                                    |
| `type`       | string | Purpose the Account serves. One of: trading, operating, custody, fee. Fixed at creation. |
| `currency`   | string | ISO 4217 code. Fixed at creation.                                                        |
| `balance`    | number | Current balance in the major unit of currency.                                           |
| `status`     | string | One of: active, suspended, closed.                                                       |
| `created_at` | string | RFC 3339 timestamp in UTC.                                                               |
| `updated_at` | string | RFC 3339 timestamp in UTC of the last change.                                            |

Response: 200 OK

```json
{
  "id": "acc_007",
  "owner_id": "james_b",
  "name": "Primary Custodian Account",
  "type": "fee",
  "currency": "GBP",
  "balance": 12500000,
  "status": "active",
  "created_at": "2026-03-15T10:30:00Z",
  "updated_at": "2026-04-01T09:00:00Z"
}
```

`DELETE /accounts/{id}`

### Remove account

Permanently deletes an Account and all its associated data. This action cannot be undone.

Path parameters

| Parameter | Type   | Required | Description                      |
| --------- | ------ | -------- | -------------------------------- |
| `id`      | string | Required | The unique Account ID to delete. |

An Account that still holds an open Position returns `409 conflict`. Close the Position first, then retry.

Request

cURL

```bash
curl -X DELETE "https://api.dzenterprise.io/v1/accounts/acc_007" \
  -H "Authorization: Bearer {access_token}"
```

Python

```python
import requests

BASE_URL   = "https://api.dzenterprise.io/v1"
ACCOUNT_ID = "acc_007"

headers = {"Authorization": "Bearer {access_token}"}

response = requests.delete(f"{BASE_URL}/accounts/{ACCOUNT_ID}", headers=headers)
print(response.status_code)  # 204
```

JavaScript

```javascript
const BASE_URL = 'https://api.dzenterprise.io/v1';
const accountId = 'acc_007';

const response = await fetch(`${BASE_URL}/accounts/${accountId}`, {
  method: 'DELETE',
  headers: { Authorization: `Bearer ${accessToken}` },
});

console.log(response.status); // 204
```

Response: 204 No Content

```
// No body returned
```
