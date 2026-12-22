---
title: "DZ API: Transactions"
description: "CRUD endpoints for submitting and processing DZ Transactions."
source: https://thenameisdmitry.github.io/KBDZ/api/transactions
section: "API Reference"
---

# Transactions

Submit, process, approve, and reject Transactions of six types: `wire`, `money_market`, `security`, `fx_trade`, `cashflow`, and `loan_tranche`.

In the DZ Enterprise environment, a Transaction is an order submitted and processed within the Transactions module. Once approved, the order is issued and sent to the named institution (bank, hedge fund, or counterparty broker) for execution. For Transaction workflows, see the [Transactions Guide](https://thenameisdmitry.github.io/KBDZ/docs/stub).

`GET /transactions`

### List transactions

Returns a paginated list of Transactions. Filter by account, portfolio, type, or status.

Query parameters

| Parameter      | Type    | Required | Description                                                                                  |
| -------------- | ------- | -------- | -------------------------------------------------------------------------------------------- |
| `account_id`   | string  | Optional | Filter by Account ID.                                                                        |
| `portfolio_id` | string  | Optional | Filter by Portfolio ID.                                                                      |
| `type`         | string  | Optional | Transaction type. One of: wire, money\_market, security, fx\_trade, cashflow, loan\_tranche. |
| `status`       | string  | Optional | Transaction status. One of: pending, processing, completed, failed, cancelled.               |
| `limit`        | integer | Optional | Results per page. Default: 20. Maximum: 100.                                                 |
| `offset`       | integer | Optional | Results to skip before the page starts. Default: 0.                                          |

Request

cURL

```bash
curl -X GET "https://api.dzenterprise.io/v1/transactions?account_id=acc_007&type=wire&limit=20" \
  -H "Authorization: Bearer {access_token}" \
  -H "Content-Type: application/json"
```

Python

```python
import requests

BASE_URL = "https://api.dzenterprise.io/v1"

params = {
    "account_id": "acc_007",
    "type":       "wire",
    "limit":      20,
    "offset":     0,
}
headers = {"Authorization": "Bearer {access_token}"}

response = requests.get(f"{BASE_URL}/transactions", params=params, headers=headers)
print(response.json())
```

JavaScript

```javascript
const BASE_URL = 'https://api.dzenterprise.io/v1';

const query = new URLSearchParams({
  account_id: 'acc_007',
  type: 'wire',
  limit: 20,
  offset: 0,
});

const response = await fetch(`${BASE_URL}/transactions?${query}`, {
  headers: { Authorization: `Bearer ${accessToken}` },
});

const { data } = await response.json();
console.log(data);
```

Response fields

| Field    | Type    | Description                                                              |
| -------- | ------- | ------------------------------------------------------------------------ |
| `data`   | array   | The page of Transaction objects. Empty when nothing matches, never null. |
| `total`  | integer | Total Transactions matching the filter, across all pages.                |
| `limit`  | integer | The limit applied to this response, after clamping to 100.               |
| `offset` | integer | The offset applied to this response.                                     |

Response: 200 OK

```json
{
  "data": [
    {
      "id": "TN_WIRE_10062026_78",
      "account_id": "acc_007",
      "portfolio_id": "prt_BNPParibas_001",
      "type": "wire",
      "amount": 5000000,
      "currency": "USD",
      "status": "completed",
      "reference": "TN_MM_10062026_89",
      "notes": "Initial position entry",
      "created_at": "2026-03-15T09:45:00Z",
      "updated_at": "2026-03-15T09:45:12Z"
    },
    {
      "id": "TN_CF_10062026_34",
      "account_id": "acc_007",
      "portfolio_id": "prt_BNPParibas_001",
      "type": "cashflow",
      "amount": 1200,
      "currency": "USD",
      "status": "completed",
      "reference": "TN_CF_10062026_34",
      "notes": null,
      "created_at": "2026-03-15T09:45:00Z",
      "updated_at": "2026-03-15T09:45:12Z"
    },
    {
      "id": "TN_SEC_10062026_55",
      "account_id": "acc_007",
      "portfolio_id": "prt_BNPParibas_001",
      "type": "security",
      "amount": 750000,
      "currency": "GBP",
      "status": "pending",
      "reference": "TN_SEC_10062026_55",
      "notes": "Gilt purchase, settlement T+1",
      "created_at": "2026-03-15T09:45:00Z",
      "updated_at": "2026-03-15T09:45:12Z"
    }
  ],
  "total": 3,
  "limit": 20,
  "offset": 0
}
```

`GET /transactions/{id}`

### Get transaction by ID

Fetches the full record for a single Transaction, including metadata and status.

Path parameters

| Parameter | Type   | Required | Description                                                |
| --------- | ------ | -------- | ---------------------------------------------------------- |
| `id`      | string | Required | Unique Transaction ID, for example TN\_WIRE\_10062026\_78. |

Request

cURL

```bash
curl -X GET "https://api.dzenterprise.io/v1/transactions/TN_WIRE_10062026_78" \
  -H "Authorization: Bearer {access_token}"
```

Python

```python
import requests

BASE_URL       = "https://api.dzenterprise.io/v1"
TRANSACTION_ID = "TN_WIRE_10062026_78"

headers = {"Authorization": "Bearer {access_token}"}

response = requests.get(
    f"{BASE_URL}/transactions/{TRANSACTION_ID}", headers=headers
)
print(response.json())
```

JavaScript

```javascript
const BASE_URL = 'https://api.dzenterprise.io/v1';
const transactionId = 'TN_WIRE_10062026_78';

const response = await fetch(`${BASE_URL}/transactions/${transactionId}`, {
  headers: { Authorization: `Bearer ${accessToken}` },
});

console.log(await response.json());
```

Response fields: Transaction object

| Field          | Type   | Description                                                                                        |
| -------------- | ------ | -------------------------------------------------------------------------------------------------- |
| `id`           | string | Unique Transaction identifier. Opaque, do not parse it.                                            |
| `account_id`   | string | Account the Transaction settles against.                                                           |
| `portfolio_id` | string | Portfolio the Transaction belongs to.                                                              |
| `type`         | string | Nature of the movement. One of: wire, money\_market, security, fx\_trade, cashflow, loan\_tranche. |
| `amount`       | number | Movement amount in the major unit of currency. Always positive; direction follows type.            |
| `currency`     | string | ISO 4217 code for this Transaction.                                                                |
| `status`       | string | Current position in the lifecycle. One of: pending, processing, completed, failed, cancelled.      |
| `reference`    | string | Reference carried through to the counterparty and used for reconciliation.                         |
| `notes`        | string | Free-text note, or null when none was supplied.                                                    |
| `created_at`   | string | RFC 3339 timestamp in UTC of submission.                                                           |
| `updated_at`   | string | RFC 3339 timestamp in UTC of the last status change.                                               |

Response: 200 OK

```json
{
  "id": "TN_WIRE_10062026_78",
  "account_id": "acc_007",
  "portfolio_id": "prt_BNPParibas_001",
  "type": "wire",
  "amount": 5000000,
  "currency": "USD",
  "status": "completed",
  "reference": "TN_MM_10062026_89",
  "notes": "Initial position entry",
  "created_at": "2026-03-15T09:45:00Z",
  "updated_at": "2026-03-15T09:45:12Z"
}
```

`POST /transactions`

### Create transaction

Records a Transaction. It starts in pending status and is processed asynchronously.

Request body

| Parameter      | Type   | Required | Description                                                                                  |
| -------------- | ------ | -------- | -------------------------------------------------------------------------------------------- |
| `account_id`   | string | Required | Account the Transaction settles against.                                                     |
| `portfolio_id` | string | Required | Portfolio the Transaction belongs to.                                                        |
| `type`         | string | Required | Transaction type. One of: wire, money\_market, security, fx\_trade, cashflow, loan\_tranche. |
| `amount`       | number | Required | Positive decimal in the major unit of currency. Direction follows type.                      |
| `currency`     | string | Required | ISO 4217 currency code for this Transaction.                                                 |
| `reference`    | string | Optional | Reference carried through to the counterparty for reconciliation.                            |
| `notes`        | string | Optional | Free-text note attached to this Transaction.                                                 |

**Always send an** `Idempotency-Key`. This endpoint moves money: without a key, a network timeout leaves you unable to tell whether the Transaction was created, and a blind retry can issue the order twice. Generate one key per payment and reuse it on every attempt.

Request

cURL

```bash
curl -X POST "https://api.dzenterprise.io/v1/transactions" \
  -H "Authorization: Bearer {access_token}" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: 5f2b8c14-9d7a-4e31-b6c0-1a2f3e4d5c6b" \
  -d '{
    "account_id":   "acc_007",
    "portfolio_id": "prt_BNPParibas_001",
    "type":         "wire",
    "amount":       5000000.00,
    "currency":     "USD",
    "reference":    "TN_MM_10062026_89",
    "notes":        "Initial position entry"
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
    # Generate once per payment, reuse on every retry.
    "Idempotency-Key": str(uuid.uuid4()),
}

payload = {
    "account_id":   "acc_007",
    "portfolio_id": "prt_BNPParibas_001",
    "type":         "wire",
    "amount":       5000000.00,
    "currency":     "USD",
    "reference":    "TN_MM_10062026_89",
    "notes":        "Initial position entry",
}

response = requests.post(f"{BASE_URL}/transactions", json=payload, headers=headers)
print(response.json())
```

JavaScript

```javascript
const BASE_URL = 'https://api.dzenterprise.io/v1';

const response = await fetch(`${BASE_URL}/transactions`, {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${accessToken}`,
    'Content-Type': 'application/json',
    // Generate once per payment, reuse on every retry.
    'Idempotency-Key': crypto.randomUUID(),
  },
  body: JSON.stringify({
    account_id: 'acc_007',
    portfolio_id: 'prt_BNPParibas_001',
    type: 'wire',
    amount: 5000000.0,
    currency: 'USD',
    reference: 'TN_MM_10062026_89',
    notes: 'Initial position entry',
  }),
});

console.log(await response.json());
```

Response fields: Transaction object

| Field          | Type   | Description                                                                                        |
| -------------- | ------ | -------------------------------------------------------------------------------------------------- |
| `id`           | string | Unique Transaction identifier. Opaque, do not parse it.                                            |
| `account_id`   | string | Account the Transaction settles against.                                                           |
| `portfolio_id` | string | Portfolio the Transaction belongs to.                                                              |
| `type`         | string | Nature of the movement. One of: wire, money\_market, security, fx\_trade, cashflow, loan\_tranche. |
| `amount`       | number | Movement amount in the major unit of currency. Always positive; direction follows type.            |
| `currency`     | string | ISO 4217 code for this Transaction.                                                                |
| `status`       | string | Current position in the lifecycle. One of: pending, processing, completed, failed, cancelled.      |
| `reference`    | string | Reference carried through to the counterparty and used for reconciliation.                         |
| `notes`        | string | Free-text note, or null when none was supplied.                                                    |
| `created_at`   | string | RFC 3339 timestamp in UTC of submission.                                                           |
| `updated_at`   | string | RFC 3339 timestamp in UTC of the last status change.                                               |

Response: 201 Created

```json
{
  "id": "TN_WIRE_10062026_78",
  "account_id": "acc_007",
  "portfolio_id": "prt_BNPParibas_001",
  "type": "wire",
  "amount": 5000000,
  "currency": "USD",
  "status": "pending",
  "reference": "TN_MM_10062026_89",
  "notes": "Initial position entry",
  "created_at": "2026-03-15T09:45:00Z",
  "updated_at": "2026-03-15T09:45:00Z"
}
```

`PATCH /transactions/{id}`

### Update transaction

Updates the mutable fields of a Transaction. Only a pending Transaction can have its status changed.

Path parameters

| Parameter | Type   | Required | Description            |
| --------- | ------ | -------- | ---------------------- |
| `id`      | string | Required | Unique Transaction ID. |

Request body

| Parameter   | Type   | Required | Description                                                                |
| ----------- | ------ | -------- | -------------------------------------------------------------------------- |
| `status`    | string | Optional | New status. One of: completed, failed, cancelled. Valid only from pending. |
| `reference` | string | Optional | Updated reference string.                                                  |
| `notes`     | string | Optional | Updated note. Send null to clear it.                                       |

Changing the status of a Transaction that has left `pending` returns `409 conflict`. Settled money movements are part of the audit trail and cannot be rewritten.

Request

cURL

```bash
curl -X PATCH "https://api.dzenterprise.io/v1/transactions/TN_WIRE_10062026_78" \
  -H "Authorization: Bearer {access_token}" \
  -H "Content-Type: application/json" \
  -d '{"status": "completed", "reference": "TN_MM_10062026_89"}'
```

Python

```python
import requests

BASE_URL       = "https://api.dzenterprise.io/v1"
TRANSACTION_ID = "TN_WIRE_10062026_78"

headers = {
    "Authorization": "Bearer {access_token}",
    "Content-Type": "application/json",
}

payload = {
    "status":    "completed",
    "reference": "TN_MM_10062026_89",
}

response = requests.patch(
    f"{BASE_URL}/transactions/{TRANSACTION_ID}", json=payload, headers=headers
)
print(response.json())
```

JavaScript

```javascript
const BASE_URL = 'https://api.dzenterprise.io/v1';
const transactionId = 'TN_WIRE_10062026_78';

const response = await fetch(`${BASE_URL}/transactions/${transactionId}`, {
  method: 'PATCH',
  headers: {
    Authorization: `Bearer ${accessToken}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ status: 'completed', reference: 'TN_MM_10062026_89' }),
});

console.log(await response.json());
```

Response fields: Transaction object

| Field          | Type   | Description                                                                                        |
| -------------- | ------ | -------------------------------------------------------------------------------------------------- |
| `id`           | string | Unique Transaction identifier. Opaque, do not parse it.                                            |
| `account_id`   | string | Account the Transaction settles against.                                                           |
| `portfolio_id` | string | Portfolio the Transaction belongs to.                                                              |
| `type`         | string | Nature of the movement. One of: wire, money\_market, security, fx\_trade, cashflow, loan\_tranche. |
| `amount`       | number | Movement amount in the major unit of currency. Always positive; direction follows type.            |
| `currency`     | string | ISO 4217 code for this Transaction.                                                                |
| `status`       | string | Current position in the lifecycle. One of: pending, processing, completed, failed, cancelled.      |
| `reference`    | string | Reference carried through to the counterparty and used for reconciliation.                         |
| `notes`        | string | Free-text note, or null when none was supplied.                                                    |
| `created_at`   | string | RFC 3339 timestamp in UTC of submission.                                                           |
| `updated_at`   | string | RFC 3339 timestamp in UTC of the last status change.                                               |

Response: 200 OK

```json
{
  "id": "TN_WIRE_10062026_78",
  "account_id": "acc_007",
  "portfolio_id": "prt_BNPParibas_001",
  "type": "wire",
  "amount": 5000000,
  "currency": "USD",
  "status": "completed",
  "reference": "TN_MM_10062026_89",
  "notes": "Initial position entry",
  "created_at": "2026-03-15T09:45:00Z",
  "updated_at": "2026-03-15T10:00:00Z"
}
```

`DELETE /transactions/{id}`

### Remove transaction

Deletes a Transaction record. Only Transactions with pending or failed status can be deleted.

Path parameters

| Parameter | Type   | Required | Description                      |
| --------- | ------ | -------- | -------------------------------- |
| `id`      | string | Required | Unique Transaction ID to delete. |

A completed Transaction cannot be deleted and returns `409 conflict`. Reverse it with a compensating Transaction instead.

Request

cURL

```bash
curl -X DELETE "https://api.dzenterprise.io/v1/transactions/TN_WIRE_10062026_78" \
  -H "Authorization: Bearer {access_token}"
```

Python

```python
import requests

BASE_URL       = "https://api.dzenterprise.io/v1"
TRANSACTION_ID = "TN_WIRE_10062026_78"

headers = {"Authorization": "Bearer {access_token}"}

response = requests.delete(
    f"{BASE_URL}/transactions/{TRANSACTION_ID}", headers=headers
)
print(response.status_code)  # 204
```

JavaScript

```javascript
const BASE_URL = 'https://api.dzenterprise.io/v1';
const transactionId = 'TN_WIRE_10062026_78';

const response = await fetch(`${BASE_URL}/transactions/${transactionId}`, {
  method: 'DELETE',
  headers: { Authorization: `Bearer ${accessToken}` },
});

console.log(response.status); // 204
```

Response: 204 No Content

```
// No body returned
```
