---
title: "DZ API: Agreements"
description: "CRUD endpoints for managing Credit Agreements."
source: https://thenameisdmitry.github.io/KBDZ/api/agreements
section: "API Reference"
---

# Credit Agreements

Create and manage Credit Agreements linked to your Accounts. Each Agreement captures the legal and financial terms of a credit facility established between your organization and a counterparty.

Credit Agreements are scoped to an [Account](https://thenameisdmitry.github.io/KBDZ/api/accounts) and are independent of Portfolios. A single Account may have multiple Credit Agreements with different counterparties, currencies, and maturity profiles.

`GET /agreements`

### List credit agreements

Returns a paginated list of Credit Agreements. Filter by account, status, or type to narrow results.

Query parameters

| Parameter    | Type    | Required | Description                                                |
| ------------ | ------- | -------- | ---------------------------------------------------------- |
| `limit`      | integer | Optional | Number of results to return. Default: 20, max: 100.        |
| `offset`     | integer | Optional | Number of results to skip. Use for pagination. Default: 0. |
| `account_id` | string  | Optional | Filter agreements by the associated account ID.            |
| `status`     | string  | Optional | Filter by status. One of: pending, active, terminated.     |
| `type`       | string  | Optional | Filter by agreement type. Currently only: credit.          |

Request

cURL

```bash
curl -X GET "https://api.dzenterprise.io/v1/agreements?limit=20&offset=0&status=active" \
  -H "Authorization: Bearer {access_token}" \
  -H "Content-Type: application/json"
```

Python

```python
import requests

BASE_URL = "https://api.dzenterprise.io/v1"

params  = {"limit": 20, "offset": 0, "status": "active"}
headers = {"Authorization": "Bearer {access_token}"}

response = requests.get(f"{BASE_URL}/agreements", params=params, headers=headers)
data = response.json()
print(data["data"])
```

JavaScript

```javascript
const BASE_URL = 'https://api.dzenterprise.io/v1';

const query = new URLSearchParams({ limit: 20, offset: 0, status: 'active' });

const response = await fetch(`${BASE_URL}/agreements?${query}`, {
  headers: { Authorization: `Bearer ${accessToken}` },
});

const { data } = await response.json();
console.log(data);
```

Response fields

| Field    | Type    | Description                                                                   |
| -------- | ------- | ----------------------------------------------------------------------------- |
| `data`   | array   | The page of Credit Agreement objects. Empty when nothing matches, never null. |
| `total`  | integer | Total Agreements matching the filter, across all pages.                       |
| `limit`  | integer | The limit applied to this response, after clamping to 100.                    |
| `offset` | integer | The offset applied to this response.                                          |

Response: 200 OK

```json
{
  "data": [
    {
      "id": "agr_BNP_001",
      "account_id": "acc_007",
      "type": "credit",
      "name": "BHMS / BNP Paribas Credit Agreement",
      "principal_amount": 50000000,
      "currency": "GBP",
      "interest_rate": 4.25,
      "start_date": "2026-01-15",
      "maturity_date": "2031-01-15",
      "status": "active",
      "created_at": "2026-01-10T09:00:00Z",
      "updated_at": "2026-03-20T14:22:00Z"
    },
    {
      "id": "agr_JPM_002",
      "account_id": "acc_006",
      "type": "credit",
      "name": "BHMS / JP Morgan Credit Agreement",
      "principal_amount": 75000000,
      "currency": "GBP",
      "interest_rate": 4.1,
      "start_date": "2025-06-01",
      "maturity_date": "2030-06-01",
      "status": "active",
      "created_at": "2026-01-10T09:00:00Z",
      "updated_at": "2026-03-20T14:22:00Z"
    }
  ],
  "total": 2,
  "limit": 20,
  "offset": 0
}
```

`GET /agreements/{id}`

### Get credit agreement by ID

Retrieves the full details of a single Credit Agreement by its unique identifier.

Path parameters

| Parameter | Type   | Required | Description                                   |
| --------- | ------ | -------- | --------------------------------------------- |
| `id`      | string | Required | The unique agreement ID (e.g. agr\_BNP\_001). |

Request

cURL

```bash
curl -X GET "https://api.dzenterprise.io/v1/agreements/agr_BNP_001" \
  -H "Authorization: Bearer {access_token}"
```

Python

```python
import requests

BASE_URL      = "https://api.dzenterprise.io/v1"
AGREEMENT_ID  = "agr_BNP_001"

headers = {"Authorization": "Bearer {access_token}"}

response = requests.get(f"{BASE_URL}/agreements/{AGREEMENT_ID}", headers=headers)
print(response.json())
```

JavaScript

```javascript
const BASE_URL = 'https://api.dzenterprise.io/v1';
const agreementId = 'agr_BNP_001';

const response = await fetch(`${BASE_URL}/agreements/${agreementId}`, {
  headers: { Authorization: `Bearer ${accessToken}` },
});

console.log(await response.json());
```

Response fields: Credit Agreement object

| Field              | Type   | Description                                                                 |
| ------------------ | ------ | --------------------------------------------------------------------------- |
| `id`               | string | Unique Credit Agreement identifier. Opaque, do not parse it.                |
| `account_id`       | string | Account this Agreement is scoped to. Fixed at creation.                     |
| `type`             | string | Agreement type. One of: credit. Fixed at creation.                          |
| `name`             | string | Descriptive name shown in the UI and on statements.                         |
| `principal_amount` | number | Facility principal in the major unit of currency.                           |
| `currency`         | string | ISO 4217 code. Fixed at creation.                                           |
| `interest_rate`    | number | Annual interest rate as a percentage, for example 4.25.                     |
| `start_date`       | string | ISO 8601 date on which the facility becomes available.                      |
| `maturity_date`    | string | ISO 8601 date on which the facility matures. Always later than start\_date. |
| `status`           | string | One of: pending, active, terminated.                                        |
| `created_at`       | string | RFC 3339 timestamp in UTC.                                                  |
| `updated_at`       | string | RFC 3339 timestamp in UTC of the last change.                               |

Response: 200 OK

```json
{
  "id": "agr_BNP_001",
  "account_id": "acc_007",
  "type": "credit",
  "name": "BHMS / BNP Paribas Credit Agreement",
  "principal_amount": 50000000,
  "currency": "GBP",
  "interest_rate": 4.25,
  "start_date": "2026-01-15",
  "maturity_date": "2031-01-15",
  "status": "active",
  "created_at": "2026-01-10T09:00:00Z",
  "updated_at": "2026-03-20T14:22:00Z"
}
```

`POST /agreements`

### Create credit agreement

Creates a new Credit Agreement for the specified account. Returns the created resource.

Request body

| Parameter          | Type   | Required | Description                                                  |
| ------------------ | ------ | -------- | ------------------------------------------------------------ |
| `account_id`       | string | Required | ID of the Account this agreement is linked to.               |
| `type`             | string | Required | Agreement type. One of: credit. Cannot be changed later.     |
| `name`             | string | Required | Descriptive name identifying the agreement and counterparty. |
| `principal_amount` | number | Required | Total principal amount of the credit facility.               |
| `currency`         | string | Required | ISO 4217 currency code (e.g. GBP, USD, EUR).                 |
| `interest_rate`    | number | Required | Annual interest rate as a percentage (e.g. 4.25 for 4.25%).  |
| `start_date`       | string | Required | Agreement start date. Format: YYYY-MM-DD.                    |
| `maturity_date`    | string | Required | Agreement maturity date. Format: YYYY-MM-DD.                 |

Request

cURL

```bash
curl -X POST "https://api.dzenterprise.io/v1/agreements" \
  -H "Authorization: Bearer {access_token}" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: 3e9a71b2-84cd-4f06-a1b7-92c5d0e3f847" \
  -d '{
    "account_id": "acc_007",
    "type": "credit",
    "name": "BHMS / BNP Paribas Credit Agreement",
    "principal_amount": 50000000.00,
    "currency": "GBP",
    "interest_rate": 4.25,
    "start_date": "2026-01-15",
    "maturity_date": "2031-01-15"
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
    "account_id": "acc_007",
    "type": "credit",
    "name": "BHMS / BNP Paribas Credit Agreement",
    "principal_amount": 50000000.00,
    "currency": "GBP",
    "interest_rate": 4.25,
    "start_date": "2026-01-15",
    "maturity_date": "2031-01-15",
}

response = requests.post(f"{BASE_URL}/agreements", json=payload, headers=headers)
print(response.json())
```

JavaScript

```javascript
const BASE_URL = 'https://api.dzenterprise.io/v1';

const response = await fetch(`${BASE_URL}/agreements`, {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${accessToken}`,
    'Content-Type': 'application/json',
    'Idempotency-Key': crypto.randomUUID(),
  },
  body: JSON.stringify({
    account_id: 'acc_007',
    type: 'credit',
    name: 'BHMS / BNP Paribas Credit Agreement',
    principal_amount: 50000000.0,
    currency: 'GBP',
    interest_rate: 4.25,
    start_date: '2026-01-15',
    maturity_date: '2031-01-15',
  }),
});

console.log(await response.json());
```

Response fields: Credit Agreement object

| Field              | Type   | Description                                                                 |
| ------------------ | ------ | --------------------------------------------------------------------------- |
| `id`               | string | Unique Credit Agreement identifier. Opaque, do not parse it.                |
| `account_id`       | string | Account this Agreement is scoped to. Fixed at creation.                     |
| `type`             | string | Agreement type. One of: credit. Fixed at creation.                          |
| `name`             | string | Descriptive name shown in the UI and on statements.                         |
| `principal_amount` | number | Facility principal in the major unit of currency.                           |
| `currency`         | string | ISO 4217 code. Fixed at creation.                                           |
| `interest_rate`    | number | Annual interest rate as a percentage, for example 4.25.                     |
| `start_date`       | string | ISO 8601 date on which the facility becomes available.                      |
| `maturity_date`    | string | ISO 8601 date on which the facility matures. Always later than start\_date. |
| `status`           | string | One of: pending, active, terminated.                                        |
| `created_at`       | string | RFC 3339 timestamp in UTC.                                                  |
| `updated_at`       | string | RFC 3339 timestamp in UTC of the last change.                               |

Response: 201 Created

```json
{
  "id": "agr_BNP_001",
  "account_id": "acc_007",
  "type": "credit",
  "name": "BHMS / BNP Paribas Credit Agreement",
  "principal_amount": 50000000,
  "currency": "GBP",
  "interest_rate": 4.25,
  "start_date": "2026-01-15",
  "maturity_date": "2031-01-15",
  "status": "active",
  "created_at": "2026-01-10T09:00:00Z",
  "updated_at": "2026-03-20T14:22:00Z"
}
```

`PATCH /agreements/{id}`

### Update credit agreement

Partially updates a Credit Agreement. Only supplied fields are modified. account\_id, currency, and type cannot be changed after creation.

Path parameters

| Parameter | Type   | Required | Description              |
| --------- | ------ | -------- | ------------------------ |
| `id`      | string | Required | The unique agreement ID. |

Request body

| Parameter          | Type   | Required | Description                                          |
| ------------------ | ------ | -------- | ---------------------------------------------------- |
| `name`             | string | Optional | Updated agreement name.                              |
| `principal_amount` | number | Optional | Updated principal amount.                            |
| `interest_rate`    | number | Optional | Updated annual interest rate.                        |
| `maturity_date`    | string | Optional | Updated maturity date. Format: YYYY-MM-DD.           |
| `status`           | string | Optional | Updated status. One of: pending, active, terminated. |

`account_id`, `currency`, and `type` are fixed at creation. Sending any of them returns `422 validation_failed`.

Request

cURL

```bash
curl -X PATCH "https://api.dzenterprise.io/v1/agreements/agr_BNP_001" \
  -H "Authorization: Bearer {access_token}" \
  -H "Content-Type: application/json" \
  -d '{"interest_rate": 4.50, "status": "active"}'
```

Python

```python
import requests

BASE_URL     = "https://api.dzenterprise.io/v1"
AGREEMENT_ID = "agr_BNP_001"

headers = {
    "Authorization": "Bearer {access_token}",
    "Content-Type": "application/json",
}

payload = {"interest_rate": 4.50, "status": "active"}

response = requests.patch(
    f"{BASE_URL}/agreements/{AGREEMENT_ID}", json=payload, headers=headers
)
print(response.json())
```

JavaScript

```javascript
const BASE_URL = 'https://api.dzenterprise.io/v1';
const agreementId = 'agr_BNP_001';

const response = await fetch(`${BASE_URL}/agreements/${agreementId}`, {
  method: 'PATCH',
  headers: {
    Authorization: `Bearer ${accessToken}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ interest_rate: 4.5, status: 'active' }),
});

console.log(await response.json());
```

Response fields: Credit Agreement object

| Field              | Type   | Description                                                                 |
| ------------------ | ------ | --------------------------------------------------------------------------- |
| `id`               | string | Unique Credit Agreement identifier. Opaque, do not parse it.                |
| `account_id`       | string | Account this Agreement is scoped to. Fixed at creation.                     |
| `type`             | string | Agreement type. One of: credit. Fixed at creation.                          |
| `name`             | string | Descriptive name shown in the UI and on statements.                         |
| `principal_amount` | number | Facility principal in the major unit of currency.                           |
| `currency`         | string | ISO 4217 code. Fixed at creation.                                           |
| `interest_rate`    | number | Annual interest rate as a percentage, for example 4.25.                     |
| `start_date`       | string | ISO 8601 date on which the facility becomes available.                      |
| `maturity_date`    | string | ISO 8601 date on which the facility matures. Always later than start\_date. |
| `status`           | string | One of: pending, active, terminated.                                        |
| `created_at`       | string | RFC 3339 timestamp in UTC.                                                  |
| `updated_at`       | string | RFC 3339 timestamp in UTC of the last change.                               |

Response: 200 OK

```json
{
  "id": "agr_BNP_001",
  "account_id": "acc_007",
  "type": "credit",
  "name": "BHMS / BNP Paribas Credit Agreement",
  "principal_amount": 50000000,
  "currency": "GBP",
  "interest_rate": 4.5,
  "start_date": "2026-01-15",
  "maturity_date": "2031-01-15",
  "status": "active",
  "created_at": "2026-01-10T09:00:00Z",
  "updated_at": "2026-04-01T09:00:00Z"
}
```

`DELETE /agreements/{id}`

### Remove credit agreement

Permanently deletes a Credit Agreement. Only agreements with pending or terminated status can be deleted.

Path parameters

| Parameter | Type   | Required | Description                        |
| --------- | ------ | -------- | ---------------------------------- |
| `id`      | string | Required | The unique agreement ID to delete. |

Request

cURL

```bash
curl -X DELETE "https://api.dzenterprise.io/v1/agreements/agr_BNP_001" \
  -H "Authorization: Bearer {access_token}"
```

Python

```python
import requests

BASE_URL     = "https://api.dzenterprise.io/v1"
AGREEMENT_ID = "agr_BNP_001"

headers = {"Authorization": "Bearer {access_token}"}

response = requests.delete(f"{BASE_URL}/agreements/{AGREEMENT_ID}", headers=headers)
print(response.status_code)  # 204
```

JavaScript

```javascript
const BASE_URL = 'https://api.dzenterprise.io/v1';
const agreementId = 'agr_BNP_001';

const response = await fetch(`${BASE_URL}/agreements/${agreementId}`, {
  method: 'DELETE',
  headers: { Authorization: `Bearer ${accessToken}` },
});

console.log(response.status); // 204
```

Response: 204 No Content

```
// No body returned
```
