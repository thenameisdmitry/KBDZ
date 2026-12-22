---
title: "DZ API: Payments"
description: "CRUD endpoints for initiating and settling Payments through your Custodians."
source: https://thenameisdmitry.github.io/KBDZ/api/payments
section: "API Reference"
---

# Payments

Initiate and track Payments across four settlement rails: `swift`, `sepa`, `faster_payments`, and `internal`. The API supports full CRUD operations.

A Payment debits an [Account](https://thenameisdmitry.github.io/KBDZ/api/accounts) and settles through the · [Custodian](https://thenameisdmitry.github.io/KBDZ/api/custodians) that holds it. Where a · [Transaction](https://thenameisdmitry.github.io/KBDZ/api/transactions) records the intent to move value, a Payment is the instruction that actually moves the cash. Pagination, idempotency, and error handling follow the shared · [Conventions](https://thenameisdmitry.github.io/KBDZ/api/conventions).

`GET /payments`

### List payments

Returns a paginated list of Payments. Filter by account, custodian, method, or status.

Query parameters

| Parameter      | Type    | Required | Description                                                                        |
| -------------- | ------- | -------- | ---------------------------------------------------------------------------------- |
| `account_id`   | string  | Optional | Filter by the debited Account ID.                                                  |
| `custodian_id` | string  | Optional | Filter by the settling Custodian ID.                                               |
| `method`       | string  | Optional | Settlement rail. One of: swift, sepa, faster\_payments, internal.                  |
| `status`       | string  | Optional | Payment status. One of: pending, processing, settled, failed, returned, cancelled. |
| `currency`     | string  | Optional | Filter by ISO 4217 currency code.                                                  |
| `limit`        | integer | Optional | Results per page. Default: 20. Maximum: 100.                                       |
| `offset`       | integer | Optional | Results to skip before the page starts. Default: 0.                                |

Request

cURL

```bash
curl -X GET "https://api.dzenterprise.io/v1/payments?account_id=acc_007&status=settled&limit=20" \
  -H "Authorization: Bearer {access_token}" \
  -H "Content-Type: application/json"
```

Python

```python
import requests

BASE_URL = "https://api.dzenterprise.io/v1"

params = {
    "account_id": "acc_007",
    "status":     "settled",
    "limit":      20,
    "offset":     0,
}
headers = {"Authorization": "Bearer {access_token}"}

response = requests.get(f"{BASE_URL}/payments", params=params, headers=headers)
print(response.json()["data"])
```

JavaScript

```javascript
const BASE_URL = 'https://api.dzenterprise.io/v1';

const query = new URLSearchParams({
  account_id: 'acc_007',
  status: 'settled',
  limit: 20,
  offset: 0,
});

const response = await fetch(`${BASE_URL}/payments?${query}`, {
  headers: { Authorization: `Bearer ${accessToken}` },
});

const { data } = await response.json();
console.log(data);
```

Response fields

| Field    | Type    | Description                                                          |
| -------- | ------- | -------------------------------------------------------------------- |
| `data`   | array   | The page of Payment objects. Empty when nothing matches, never null. |
| `total`  | integer | Total Payments matching the filter, across all pages.                |
| `limit`  | integer | The limit applied to this response, after clamping to 100.           |
| `offset` | integer | The offset applied to this response.                                 |

Response: 200 OK

```json
{
  "data": [
    {
      "id": "pay_10062026_441",
      "account_id": "acc_007",
      "custodian_id": "cus_BNP_001",
      "method": "swift",
      "payer_name": "BHMS Master Fund Ltd",
      "payer_account": "GB29NWBK60161331926819",
      "beneficiary_name": "Northgate Capital Partners",
      "beneficiary_account": "FR7630006000011234567890189",
      "amount": 2400000,
      "currency": "EUR",
      "fee_amount": 45,
      "fee_bearer": "shared",
      "value_date": "2026-06-12",
      "reference": "INV-2026-0441 capital call",
      "status": "settled",
      "created_at": "2026-06-10T08:20:00Z",
      "updated_at": "2026-06-12T06:05:00Z"
    },
    {
      "id": "pay_10062026_442",
      "account_id": "acc_007",
      "custodian_id": "cus_BNP_001",
      "method": "faster_payments",
      "payer_name": "BHMS Master Fund Ltd",
      "payer_account": "GB29NWBK60161331926819",
      "beneficiary_name": "Halloway Services Ltd",
      "beneficiary_account": "GB94BARC10201530093459",
      "amount": 18750,
      "currency": "GBP",
      "fee_amount": 0,
      "fee_bearer": "payer",
      "value_date": "2026-06-12",
      "reference": "INV-2026-0442 custody fees",
      "status": "pending",
      "created_at": "2026-06-10T08:20:00Z",
      "updated_at": "2026-06-10T08:20:00Z"
    }
  ],
  "total": 2,
  "limit": 20,
  "offset": 0
}
```

`GET /payments/{id}`

### Get payment by ID

Fetches the full record for a single Payment, including fees and settlement status.

Path parameters

| Parameter | Type   | Required | Description                                            |
| --------- | ------ | -------- | ------------------------------------------------------ |
| `id`      | string | Required | The unique Payment ID, for example pay\_10062026\_441. |

Request

cURL

```bash
curl -X GET "https://api.dzenterprise.io/v1/payments/pay_10062026_441" \
  -H "Authorization: Bearer {access_token}"
```

Python

```python
import requests

BASE_URL   = "https://api.dzenterprise.io/v1"
PAYMENT_ID = "pay_10062026_441"

headers = {"Authorization": "Bearer {access_token}"}

response = requests.get(f"{BASE_URL}/payments/{PAYMENT_ID}", headers=headers)
print(response.json())
```

JavaScript

```javascript
const BASE_URL = 'https://api.dzenterprise.io/v1';
const paymentId = 'pay_10062026_441';

const response = await fetch(`${BASE_URL}/payments/${paymentId}`, {
  headers: { Authorization: `Bearer ${accessToken}` },
});

console.log(await response.json());
```

Response fields: Payment object

| Field                 | Type   | Description                                                                                              |
| --------------------- | ------ | -------------------------------------------------------------------------------------------------------- |
| `id`                  | string | Unique Payment identifier. Opaque, do not parse it.                                                      |
| `account_id`          | string | Account the Payment is debited from.                                                                     |
| `custodian_id`        | string | Custodian that settles the Payment.                                                                      |
| `method`              | string | Settlement rail. One of: swift, sepa, faster\_payments, internal.                                        |
| `payer_name`          | string | Legal name of the paying party.                                                                          |
| `payer_account`       | string | IBAN or local account number the funds leave from.                                                       |
| `beneficiary_name`    | string | Legal name of the receiving party.                                                                       |
| `beneficiary_account` | string | IBAN or local account number the funds arrive at.                                                        |
| `amount`              | number | Payment amount in the major unit of currency, excluding fees.                                            |
| `currency`            | string | ISO 4217 code for both amount and fee\_amount.                                                           |
| `fee_amount`          | number | Settlement fee charged by the Custodian. Zero when the rail is free.                                     |
| `fee_bearer`          | string | Who carries the fee. One of: payer, beneficiary, shared.                                                 |
| `value_date`          | string | ISO 8601 date on which the funds are due to clear.                                                       |
| `reference`           | string | Remittance information shown on the beneficiary statement.                                               |
| `status`              | string | Position in the settlement lifecycle. One of: pending, processing, settled, failed, returned, cancelled. |
| `created_at`          | string | RFC 3339 timestamp in UTC of initiation.                                                                 |
| `updated_at`          | string | RFC 3339 timestamp in UTC of the last status change.                                                     |

Response: 200 OK

```json
{
  "id": "pay_10062026_441",
  "account_id": "acc_007",
  "custodian_id": "cus_BNP_001",
  "method": "swift",
  "payer_name": "BHMS Master Fund Ltd",
  "payer_account": "GB29NWBK60161331926819",
  "beneficiary_name": "Northgate Capital Partners",
  "beneficiary_account": "FR7630006000011234567890189",
  "amount": 2400000,
  "currency": "EUR",
  "fee_amount": 45,
  "fee_bearer": "shared",
  "value_date": "2026-06-12",
  "reference": "INV-2026-0441 capital call",
  "status": "settled",
  "created_at": "2026-06-10T08:20:00Z",
  "updated_at": "2026-06-12T06:05:00Z"
}
```

`POST /payments`

### Create payment

Initiates a Payment. It starts in pending status and settles asynchronously.

Request body

| Parameter             | Type   | Required | Description                                                                          |
| --------------------- | ------ | -------- | ------------------------------------------------------------------------------------ |
| `account_id`          | string | Required | Account to debit. Must be active and hold sufficient balance.                        |
| `custodian_id`        | string | Required | Custodian that settles the Payment. Must be active.                                  |
| `method`              | string | Required | Settlement rail. One of: swift, sepa, faster\_payments, internal.                    |
| `beneficiary_name`    | string | Required | Legal name of the receiving party.                                                   |
| `beneficiary_account` | string | Required | IBAN or local account number of the beneficiary.                                     |
| `amount`              | number | Required | Positive decimal in the major unit of currency, excluding fees.                      |
| `currency`            | string | Required | ISO 4217 currency code. Must be supported by the chosen method.                      |
| `fee_bearer`          | string | Optional | Who carries the settlement fee. One of: payer, beneficiary, shared. Default: shared. |
| `value_date`          | string | Optional | ISO 8601 date the funds should clear. Defaults to the next business day.             |
| `reference`           | string | Optional | Remittance information shown on the beneficiary statement.                           |

**Always send an** `Idempotency-Key`. This endpoint moves money: without a key, a network timeout leaves you unable to tell whether the Payment was created, and a blind retry can pay the beneficiary twice. Generate one key per payment and reuse it on every attempt.

`payer_name` and `payer_account` are derived from the debited Account and must not be sent. `fee_amount` is quoted by the Custodian once the Payment is accepted, so it is null until the Payment reaches `processing`.

Request

cURL

```bash
curl -X POST "https://api.dzenterprise.io/v1/payments" \
  -H "Authorization: Bearer {access_token}" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: e47ac10b-58cc-4372-a567-0e02b2c3d479" \
  -d '{
    "account_id":          "acc_007",
    "custodian_id":        "cus_BNP_001",
    "method":              "swift",
    "beneficiary_name":    "Northgate Capital Partners",
    "beneficiary_account": "FR7630006000011234567890189",
    "amount":              2400000.00,
    "currency":            "EUR",
    "fee_bearer":          "shared",
    "value_date":          "2026-06-12",
    "reference":           "INV-2026-0441 capital call"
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
    "account_id":          "acc_007",
    "custodian_id":        "cus_BNP_001",
    "method":              "swift",
    "beneficiary_name":    "Northgate Capital Partners",
    "beneficiary_account": "FR7630006000011234567890189",
    "amount":              2400000.00,
    "currency":            "EUR",
    "fee_bearer":          "shared",
    "value_date":          "2026-06-12",
    "reference":           "INV-2026-0441 capital call",
}

response = requests.post(f"{BASE_URL}/payments", json=payload, headers=headers)
print(response.json())
```

JavaScript

```javascript
const BASE_URL = 'https://api.dzenterprise.io/v1';

const response = await fetch(`${BASE_URL}/payments`, {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${accessToken}`,
    'Content-Type': 'application/json',
    // Generate once per payment, reuse on every retry.
    'Idempotency-Key': crypto.randomUUID(),
  },
  body: JSON.stringify({
    account_id: 'acc_007',
    custodian_id: 'cus_BNP_001',
    method: 'swift',
    beneficiary_name: 'Northgate Capital Partners',
    beneficiary_account: 'FR7630006000011234567890189',
    amount: 2400000.0,
    currency: 'EUR',
    fee_bearer: 'shared',
    value_date: '2026-06-12',
    reference: 'INV-2026-0441 capital call',
  }),
});

console.log(await response.json());
```

Response fields: Payment object

| Field                 | Type   | Description                                                                                              |
| --------------------- | ------ | -------------------------------------------------------------------------------------------------------- |
| `id`                  | string | Unique Payment identifier. Opaque, do not parse it.                                                      |
| `account_id`          | string | Account the Payment is debited from.                                                                     |
| `custodian_id`        | string | Custodian that settles the Payment.                                                                      |
| `method`              | string | Settlement rail. One of: swift, sepa, faster\_payments, internal.                                        |
| `payer_name`          | string | Legal name of the paying party.                                                                          |
| `payer_account`       | string | IBAN or local account number the funds leave from.                                                       |
| `beneficiary_name`    | string | Legal name of the receiving party.                                                                       |
| `beneficiary_account` | string | IBAN or local account number the funds arrive at.                                                        |
| `amount`              | number | Payment amount in the major unit of currency, excluding fees.                                            |
| `currency`            | string | ISO 4217 code for both amount and fee\_amount.                                                           |
| `fee_amount`          | number | Settlement fee charged by the Custodian. Zero when the rail is free.                                     |
| `fee_bearer`          | string | Who carries the fee. One of: payer, beneficiary, shared.                                                 |
| `value_date`          | string | ISO 8601 date on which the funds are due to clear.                                                       |
| `reference`           | string | Remittance information shown on the beneficiary statement.                                               |
| `status`              | string | Position in the settlement lifecycle. One of: pending, processing, settled, failed, returned, cancelled. |
| `created_at`          | string | RFC 3339 timestamp in UTC of initiation.                                                                 |
| `updated_at`          | string | RFC 3339 timestamp in UTC of the last status change.                                                     |

Response: 201 Created

```json
{
  "id": "pay_10062026_441",
  "account_id": "acc_007",
  "custodian_id": "cus_BNP_001",
  "method": "swift",
  "payer_name": "BHMS Master Fund Ltd",
  "payer_account": "GB29NWBK60161331926819",
  "beneficiary_name": "Northgate Capital Partners",
  "beneficiary_account": "FR7630006000011234567890189",
  "amount": 2400000,
  "currency": "EUR",
  "fee_amount": null,
  "fee_bearer": "shared",
  "value_date": "2026-06-12",
  "reference": "INV-2026-0441 capital call",
  "status": "pending",
  "created_at": "2026-06-10T08:20:00Z",
  "updated_at": "2026-06-10T08:20:00Z"
}
```

`PATCH /payments/{id}`

### Update payment

Updates the mutable fields of a Payment. Only a pending Payment can be changed.

Path parameters

| Parameter | Type   | Required | Description            |
| --------- | ------ | -------- | ---------------------- |
| `id`      | string | Required | The unique Payment ID. |

Request body

| Parameter    | Type   | Required | Description                                                                      |
| ------------ | ------ | -------- | -------------------------------------------------------------------------------- |
| `value_date` | string | Optional | New ISO 8601 clearing date. Must be today or later.                              |
| `reference`  | string | Optional | Updated remittance information.                                                  |
| `fee_bearer` | string | Optional | Updated fee arrangement. One of: payer, beneficiary, shared.                     |
| `status`     | string | Optional | Set to cancelled to withdraw the instruction before it is sent to the Custodian. |

Amount, currency, beneficiary, and method are fixed once the Payment is initiated: changing them would make it a different instruction. Submit a new Payment instead. Updating a Payment that has left `pending` returns `409 conflict`.

Request

cURL

```bash
curl -X PATCH "https://api.dzenterprise.io/v1/payments/pay_10062026_442" \
  -H "Authorization: Bearer {access_token}" \
  -H "Content-Type: application/json" \
  -d '{"value_date": "2026-06-15", "reference": "INV-2026-0442 custody fees Q2"}'
```

Python

```python
import requests

BASE_URL   = "https://api.dzenterprise.io/v1"
PAYMENT_ID = "pay_10062026_442"

headers = {
    "Authorization": "Bearer {access_token}",
    "Content-Type": "application/json",
}

payload = {
    "value_date": "2026-06-15",
    "reference":  "INV-2026-0442 custody fees Q2",
}

response = requests.patch(
    f"{BASE_URL}/payments/{PAYMENT_ID}", json=payload, headers=headers
)
print(response.json())
```

JavaScript

```javascript
const BASE_URL = 'https://api.dzenterprise.io/v1';
const paymentId = 'pay_10062026_442';

const response = await fetch(`${BASE_URL}/payments/${paymentId}`, {
  method: 'PATCH',
  headers: {
    Authorization: `Bearer ${accessToken}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    value_date: '2026-06-15',
    reference: 'INV-2026-0442 custody fees Q2',
  }),
});

console.log(await response.json());
```

Response fields: Payment object

| Field                 | Type   | Description                                                                                              |
| --------------------- | ------ | -------------------------------------------------------------------------------------------------------- |
| `id`                  | string | Unique Payment identifier. Opaque, do not parse it.                                                      |
| `account_id`          | string | Account the Payment is debited from.                                                                     |
| `custodian_id`        | string | Custodian that settles the Payment.                                                                      |
| `method`              | string | Settlement rail. One of: swift, sepa, faster\_payments, internal.                                        |
| `payer_name`          | string | Legal name of the paying party.                                                                          |
| `payer_account`       | string | IBAN or local account number the funds leave from.                                                       |
| `beneficiary_name`    | string | Legal name of the receiving party.                                                                       |
| `beneficiary_account` | string | IBAN or local account number the funds arrive at.                                                        |
| `amount`              | number | Payment amount in the major unit of currency, excluding fees.                                            |
| `currency`            | string | ISO 4217 code for both amount and fee\_amount.                                                           |
| `fee_amount`          | number | Settlement fee charged by the Custodian. Zero when the rail is free.                                     |
| `fee_bearer`          | string | Who carries the fee. One of: payer, beneficiary, shared.                                                 |
| `value_date`          | string | ISO 8601 date on which the funds are due to clear.                                                       |
| `reference`           | string | Remittance information shown on the beneficiary statement.                                               |
| `status`              | string | Position in the settlement lifecycle. One of: pending, processing, settled, failed, returned, cancelled. |
| `created_at`          | string | RFC 3339 timestamp in UTC of initiation.                                                                 |
| `updated_at`          | string | RFC 3339 timestamp in UTC of the last status change.                                                     |

Response: 200 OK

```json
{
  "id": "pay_10062026_442",
  "account_id": "acc_007",
  "custodian_id": "cus_BNP_001",
  "method": "faster_payments",
  "payer_name": "BHMS Master Fund Ltd",
  "payer_account": "GB29NWBK60161331926819",
  "beneficiary_name": "Halloway Services Ltd",
  "beneficiary_account": "GB94BARC10201530093459",
  "amount": 18750,
  "currency": "GBP",
  "fee_amount": 0,
  "fee_bearer": "payer",
  "value_date": "2026-06-15",
  "reference": "INV-2026-0442 custody fees Q2",
  "status": "pending",
  "created_at": "2026-06-10T08:20:00Z",
  "updated_at": "2026-06-11T09:30:00Z"
}
```

`DELETE /payments/{id}`

### Remove payment

Deletes a Payment record. Only Payments with pending or failed status can be deleted.

Path parameters

| Parameter | Type   | Required | Description                      |
| --------- | ------ | -------- | -------------------------------- |
| `id`      | string | Required | The unique Payment ID to delete. |

A settled or returned Payment cannot be deleted and returns `409 conflict`: cleared cash movements are part of the audit trail. Reverse one with a compensating Payment instead.

Request

cURL

```bash
curl -X DELETE "https://api.dzenterprise.io/v1/payments/pay_10062026_442" \
  -H "Authorization: Bearer {access_token}"
```

Python

```python
import requests

BASE_URL   = "https://api.dzenterprise.io/v1"
PAYMENT_ID = "pay_10062026_442"

headers = {"Authorization": "Bearer {access_token}"}

response = requests.delete(f"{BASE_URL}/payments/{PAYMENT_ID}", headers=headers)
print(response.status_code)  # 204
```

JavaScript

```javascript
const BASE_URL = 'https://api.dzenterprise.io/v1';
const paymentId = 'pay_10062026_442';

const response = await fetch(`${BASE_URL}/payments/${paymentId}`, {
  method: 'DELETE',
  headers: { Authorization: `Bearer ${accessToken}` },
});

console.log(response.status); // 204
```

Response: 204 No Content

```
// No body returned
```
