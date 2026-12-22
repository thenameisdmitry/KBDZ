---
title: "DZ API: Custodians"
description: "CRUD endpoints for managing Custodians: banks, prime brokers, and clearing houses holding your assets."
source: https://thenameisdmitry.github.io/KBDZ/api/custodians
section: "API Reference"
---

# Custodians

Create and manage Custodians in your environment. The API supports full CRUD operations.

A Custodian is the institution that holds your assets: a custodian bank, a prime broker, a clearing house, a commercial bank, or a fund administrator. Every [Account](https://thenameisdmitry.github.io/KBDZ/api/accounts) is opened at a Custodian, and Custodian records supply the routing details that · [Payments](https://thenameisdmitry.github.io/KBDZ/api/payments) settle through. Pagination, filtering, and idempotency follow the shared · [Conventions](https://thenameisdmitry.github.io/KBDZ/api/conventions).

`GET /custodians`

### List custodians

Returns a paginated list of Custodians. Filter by institution type, country, or status to narrow results.

Query parameters

| Parameter          | Type    | Required | Description                                                                                                                 |
| ------------------ | ------- | -------- | --------------------------------------------------------------------------------------------------------------------------- |
| `institution_type` | string  | Optional | Filter by institution type. One of: custodian\_bank, prime\_broker, clearing\_house, commercial\_bank, fund\_administrator. |
| `country`          | string  | Optional | Filter by ISO 3166-1 alpha-2 country code, for example FR.                                                                  |
| `status`           | string  | Optional | Filter by status. One of: active, suspended, inactive.                                                                      |
| `limit`            | integer | Optional | Results per page. Default: 20. Maximum: 100.                                                                                |
| `offset`           | integer | Optional | Results to skip before the page starts. Default: 0.                                                                         |

Request

cURL

```bash
curl -X GET "https://api.dzenterprise.io/v1/custodians?institution_type=custodian_bank&limit=20" \
  -H "Authorization: Bearer {access_token}" \
  -H "Content-Type: application/json"
```

Python

```python
import requests

BASE_URL = "https://api.dzenterprise.io/v1"

params  = {"institution_type": "custodian_bank", "limit": 20}
headers = {"Authorization": "Bearer {access_token}"}

response = requests.get(f"{BASE_URL}/custodians", params=params, headers=headers)
print(response.json()["data"])
```

JavaScript

```javascript
const BASE_URL = 'https://api.dzenterprise.io/v1';

const query = new URLSearchParams({ institution_type: 'custodian_bank', limit: 20 });

const response = await fetch(`${BASE_URL}/custodians?${query}`, {
  headers: { Authorization: `Bearer ${accessToken}` },
});

const { data } = await response.json();
console.log(data);
```

Response fields

| Field    | Type    | Description                                                            |
| -------- | ------- | ---------------------------------------------------------------------- |
| `data`   | array   | The page of Custodian objects. Empty when nothing matches, never null. |
| `total`  | integer | Total Custodians matching the filter, across all pages.                |
| `limit`  | integer | The limit applied to this response, after clamping to 100.             |
| `offset` | integer | The offset applied to this response.                                   |

Response: 200 OK

```json
{
  "data": [
    {
      "id": "cus_BNP_001",
      "name": "BNP Paribas Securities Services",
      "code": "BNPPSS",
      "institution_type": "custodian_bank",
      "bic": "PARBFRPP",
      "country": "FR",
      "contact_email": "custody.ops@example-bnp.com",
      "status": "active",
      "created_at": "2026-01-08T09:15:00Z",
      "updated_at": "2026-03-18T13:40:00Z"
    },
    {
      "id": "cus_JPM_002",
      "name": "J.P. Morgan Prime Brokerage",
      "code": "JPMPB",
      "institution_type": "prime_broker",
      "bic": "CHASGB2L",
      "country": "GB",
      "contact_email": "pb.support@example-jpm.com",
      "status": "active",
      "created_at": "2026-01-08T09:15:00Z",
      "updated_at": "2026-03-18T13:40:00Z"
    }
  ],
  "total": 2,
  "limit": 20,
  "offset": 0
}
```

`GET /custodians/{id}`

### Get custodian by ID

Retrieves the full details of a single Custodian by its unique identifier.

Path parameters

| Parameter | Type   | Required | Description                                         |
| --------- | ------ | -------- | --------------------------------------------------- |
| `id`      | string | Required | The unique Custodian ID, for example cus\_BNP\_001. |

Request

cURL

```bash
curl -X GET "https://api.dzenterprise.io/v1/custodians/cus_BNP_001" \
  -H "Authorization: Bearer {access_token}"
```

Python

```python
import requests

BASE_URL     = "https://api.dzenterprise.io/v1"
CUSTODIAN_ID = "cus_BNP_001"

headers = {"Authorization": "Bearer {access_token}"}

response = requests.get(f"{BASE_URL}/custodians/{CUSTODIAN_ID}", headers=headers)
print(response.json())
```

JavaScript

```javascript
const BASE_URL = 'https://api.dzenterprise.io/v1';
const custodianId = 'cus_BNP_001';

const response = await fetch(`${BASE_URL}/custodians/${custodianId}`, {
  headers: { Authorization: `Bearer ${accessToken}` },
});

console.log(await response.json());
```

Response fields: Custodian object

| Field              | Type   | Description                                                                                                          |
| ------------------ | ------ | -------------------------------------------------------------------------------------------------------------------- |
| `id`               | string | Unique Custodian identifier. Opaque, do not parse it.                                                                |
| `name`             | string | Full legal name of the institution.                                                                                  |
| `code`             | string | Short internal code, upper case, unique across the environment. Used on statements and feed files.                   |
| `institution_type` | string | Kind of institution. One of: custodian\_bank, prime\_broker, clearing\_house, commercial\_bank, fund\_administrator. |
| `bic`              | string | SWIFT BIC, 8 or 11 characters. Null when the institution has none.                                                   |
| `country`          | string | ISO 3166-1 alpha-2 country code of the registered entity.                                                            |
| `contact_email`    | string | Operations mailbox used for reconciliation queries.                                                                  |
| `status`           | string | One of: active, suspended, inactive. Only active Custodians accept new Accounts.                                     |
| `created_at`       | string | RFC 3339 timestamp in UTC.                                                                                           |
| `updated_at`       | string | RFC 3339 timestamp in UTC of the last change.                                                                        |

Response: 200 OK

```json
{
  "id": "cus_BNP_001",
  "name": "BNP Paribas Securities Services",
  "code": "BNPPSS",
  "institution_type": "custodian_bank",
  "bic": "PARBFRPP",
  "country": "FR",
  "contact_email": "custody.ops@example-bnp.com",
  "status": "active",
  "created_at": "2026-01-08T09:15:00Z",
  "updated_at": "2026-03-18T13:40:00Z"
}
```

`POST /custodians`

### Create custodian

Registers a Custodian in your environment and returns the created resource.

Request body

| Parameter          | Type   | Required | Description                                                                                                          |
| ------------------ | ------ | -------- | -------------------------------------------------------------------------------------------------------------------- |
| `name`             | string | Required | Full legal name of the institution.                                                                                  |
| `code`             | string | Required | Short internal code, upper case. Must be unique across the environment.                                              |
| `institution_type` | string | Required | Kind of institution. One of: custodian\_bank, prime\_broker, clearing\_house, commercial\_bank, fund\_administrator. |
| `bic`              | string | Optional | SWIFT BIC, 8 or 11 characters. Required before the Custodian can settle SWIFT Payments.                              |
| `country`          | string | Required | ISO 3166-1 alpha-2 country code of the registered entity.                                                            |
| `contact_email`    | string | Optional | Operations mailbox used for reconciliation queries.                                                                  |

A new Custodian starts with `status: active`. Reusing an existing `code` returns `409 conflict`.

Request

cURL

```bash
curl -X POST "https://api.dzenterprise.io/v1/custodians" \
  -H "Authorization: Bearer {access_token}" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: b91f0d47-2c6e-4a35-8f71-0e4c9a3b6d28" \
  -d '{
    "name": "BNP Paribas Securities Services",
    "code": "BNPPSS",
    "institution_type": "custodian_bank",
    "bic": "PARBFRPP",
    "country": "FR",
    "contact_email": "custody.ops@example-bnp.com"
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
    "name":             "BNP Paribas Securities Services",
    "code":             "BNPPSS",
    "institution_type": "custodian_bank",
    "bic":              "PARBFRPP",
    "country":          "FR",
    "contact_email":    "custody.ops@example-bnp.com",
}

response = requests.post(f"{BASE_URL}/custodians", json=payload, headers=headers)
print(response.json())
```

JavaScript

```javascript
const BASE_URL = 'https://api.dzenterprise.io/v1';

const response = await fetch(`${BASE_URL}/custodians`, {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${accessToken}`,
    'Content-Type': 'application/json',
    'Idempotency-Key': crypto.randomUUID(),
  },
  body: JSON.stringify({
    name: 'BNP Paribas Securities Services',
    code: 'BNPPSS',
    institution_type: 'custodian_bank',
    bic: 'PARBFRPP',
    country: 'FR',
    contact_email: 'custody.ops@example-bnp.com',
  }),
});

console.log(await response.json());
```

Response fields: Custodian object

| Field              | Type   | Description                                                                                                          |
| ------------------ | ------ | -------------------------------------------------------------------------------------------------------------------- |
| `id`               | string | Unique Custodian identifier. Opaque, do not parse it.                                                                |
| `name`             | string | Full legal name of the institution.                                                                                  |
| `code`             | string | Short internal code, upper case, unique across the environment. Used on statements and feed files.                   |
| `institution_type` | string | Kind of institution. One of: custodian\_bank, prime\_broker, clearing\_house, commercial\_bank, fund\_administrator. |
| `bic`              | string | SWIFT BIC, 8 or 11 characters. Null when the institution has none.                                                   |
| `country`          | string | ISO 3166-1 alpha-2 country code of the registered entity.                                                            |
| `contact_email`    | string | Operations mailbox used for reconciliation queries.                                                                  |
| `status`           | string | One of: active, suspended, inactive. Only active Custodians accept new Accounts.                                     |
| `created_at`       | string | RFC 3339 timestamp in UTC.                                                                                           |
| `updated_at`       | string | RFC 3339 timestamp in UTC of the last change.                                                                        |

Response: 201 Created

```json
{
  "id": "cus_BNP_001",
  "name": "BNP Paribas Securities Services",
  "code": "BNPPSS",
  "institution_type": "custodian_bank",
  "bic": "PARBFRPP",
  "country": "FR",
  "contact_email": "custody.ops@example-bnp.com",
  "status": "active",
  "created_at": "2026-01-08T09:15:00Z",
  "updated_at": "2026-03-18T13:40:00Z"
}
```

`PATCH /custodians/{id}`

### Update custodian

Partially updates a Custodian. Only the fields you send are modified.

Path parameters

| Parameter | Type   | Required | Description              |
| --------- | ------ | -------- | ------------------------ |
| `id`      | string | Required | The unique Custodian ID. |

Request body

| Parameter       | Type   | Required | Description                                        |
| --------------- | ------ | -------- | -------------------------------------------------- |
| `name`          | string | Optional | Updated legal name of the institution.             |
| `bic`           | string | Optional | Updated SWIFT BIC.                                 |
| `contact_email` | string | Optional | Updated operations mailbox. Send null to clear it. |
| `status`        | string | Optional | New status. One of: active, suspended, inactive.   |

`code`, `institution_type`, and `country` are fixed at creation, because downstream feed files and settlement instructions are keyed on them. Sending any of them returns `422 validation_failed`. Setting a Custodian to `suspended` blocks new Accounts and Payments but leaves existing ones untouched.

Request

cURL

```bash
curl -X PATCH "https://api.dzenterprise.io/v1/custodians/cus_BNP_001" \
  -H "Authorization: Bearer {access_token}" \
  -H "Content-Type: application/json" \
  -d '{"contact_email": "custody.emea@example-bnp.com", "status": "active"}'
```

Python

```python
import requests

BASE_URL     = "https://api.dzenterprise.io/v1"
CUSTODIAN_ID = "cus_BNP_001"

headers = {
    "Authorization": "Bearer {access_token}",
    "Content-Type": "application/json",
}

payload = {
    "contact_email": "custody.emea@example-bnp.com",
    "status":        "active",
}

response = requests.patch(
    f"{BASE_URL}/custodians/{CUSTODIAN_ID}", json=payload, headers=headers
)
print(response.json())
```

JavaScript

```javascript
const BASE_URL = 'https://api.dzenterprise.io/v1';
const custodianId = 'cus_BNP_001';

const response = await fetch(`${BASE_URL}/custodians/${custodianId}`, {
  method: 'PATCH',
  headers: {
    Authorization: `Bearer ${accessToken}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    contact_email: 'custody.emea@example-bnp.com',
    status: 'active',
  }),
});

console.log(await response.json());
```

Response fields: Custodian object

| Field              | Type   | Description                                                                                                          |
| ------------------ | ------ | -------------------------------------------------------------------------------------------------------------------- |
| `id`               | string | Unique Custodian identifier. Opaque, do not parse it.                                                                |
| `name`             | string | Full legal name of the institution.                                                                                  |
| `code`             | string | Short internal code, upper case, unique across the environment. Used on statements and feed files.                   |
| `institution_type` | string | Kind of institution. One of: custodian\_bank, prime\_broker, clearing\_house, commercial\_bank, fund\_administrator. |
| `bic`              | string | SWIFT BIC, 8 or 11 characters. Null when the institution has none.                                                   |
| `country`          | string | ISO 3166-1 alpha-2 country code of the registered entity.                                                            |
| `contact_email`    | string | Operations mailbox used for reconciliation queries.                                                                  |
| `status`           | string | One of: active, suspended, inactive. Only active Custodians accept new Accounts.                                     |
| `created_at`       | string | RFC 3339 timestamp in UTC.                                                                                           |
| `updated_at`       | string | RFC 3339 timestamp in UTC of the last change.                                                                        |

Response: 200 OK

```json
{
  "id": "cus_BNP_001",
  "name": "BNP Paribas Securities Services",
  "code": "BNPPSS",
  "institution_type": "custodian_bank",
  "bic": "PARBFRPP",
  "country": "FR",
  "contact_email": "custody.emea@example-bnp.com",
  "status": "active",
  "created_at": "2026-01-08T09:15:00Z",
  "updated_at": "2026-04-02T11:05:00Z"
}
```

`DELETE /custodians/{id}`

### Remove custodian

Permanently deletes a Custodian. This action cannot be undone.

Path parameters

| Parameter | Type   | Required | Description                        |
| --------- | ------ | -------- | ---------------------------------- |
| `id`      | string | Required | The unique Custodian ID to delete. |

A Custodian that still has Accounts or unsettled Payments returns `409 conflict`. To retire an institution while keeping its history, set `status` to `inactive` instead of deleting it.

Request

cURL

```bash
curl -X DELETE "https://api.dzenterprise.io/v1/custodians/cus_BNP_001" \
  -H "Authorization: Bearer {access_token}"
```

Python

```python
import requests

BASE_URL     = "https://api.dzenterprise.io/v1"
CUSTODIAN_ID = "cus_BNP_001"

headers = {"Authorization": "Bearer {access_token}"}

response = requests.delete(f"{BASE_URL}/custodians/{CUSTODIAN_ID}", headers=headers)
print(response.status_code)  # 204
```

JavaScript

```javascript
const BASE_URL = 'https://api.dzenterprise.io/v1';
const custodianId = 'cus_BNP_001';

const response = await fetch(`${BASE_URL}/custodians/${custodianId}`, {
  method: 'DELETE',
  headers: { Authorization: `Bearer ${accessToken}` },
});

console.log(response.status); // 204
```

Response: 204 No Content

```
// No body returned
```
