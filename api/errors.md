---
title: "DZ API: Errors"
description: "Error response format, the full error code catalog, and retry guidance for the DZ Enterprise API."
source: https://thenameisdmitry.github.io/KBDZ/api/errors
section: "API Reference"
---

# Errors

This page describes the error response format, the error codes that apply to every endpoint, and the recommended retry pattern. Every failed request returns a standard HTTP status code and a JSON body with the same structure. Client applications must handle errors based on the `error` field, which is stable across releases, and not on the message text, which can change.

## The error object

All errors use the same object, described below. A `422` response also contains a `details` array that lists every field that failed validation. Other errors do not contain this array.

Error object

| Field        | Type    | Description                                                                          |
| ------------ | ------- | ------------------------------------------------------------------------------------ |
| `error`      | string  | Stable, machine-readable error code. Switch on this value, never on the message.     |
| `message`    | string  | Human-readable explanation. Wording may change between releases, so do not parse it. |
| `status`     | integer | HTTP status code, repeated in the body for clients that log bodies only.             |
| `request_id` | string  | Identifier for this call. Quote it in any support request.                           |
| `details`    | array   | Present on 422 only. One entry per rejected field, each with field and issue.        |

Response: 422 Unprocessable Entity

```json
{
  "error": "validation_failed",
  "message": "The request contains one or more invalid fields.",
  "status": 422,
  "request_id": "req_9f3c21a7",
  "details": [
    {
      "field": "currency",
      "issue": "Must be a valid ISO 4217 code."
    },
    {
      "field": "maturity_date",
      "issue": "Must be later than start_date."
    }
  ]
}
```

## Error codes

The codes listed below apply to every endpoint. Each endpoint page lists only the errors that are specific to its resource.

Status codes and how to resolve them

| Status | Error code            | What it means                                                                                                                         | How to fix it                                                                                              |
| ------ | --------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| 400    | `invalid_request`     | The request could not be parsed: malformed JSON, an unknown query parameter, or a missing required field.                             | Validate the request body against the schema and check that Content-Type is application/json.              |
| 401    | `unauthorized`        | The Bearer token is missing, malformed, or has expired.                                                                               | Request a new token from the auth server and retry. Tokens expire after 3600 seconds.                      |
| 403    | `insufficient_scope`  | The token is valid but does not carry the scope this endpoint requires.                                                               | Request a token with the required scope (for example api:write for POST, PATCH, and DELETE).               |
| 404    | `not_found`           | No resource exists with the supplied identifier, or the resource belongs to another environment.                                      | Check the identifier and confirm that the request is sent to the environment that the resource belongs to. |
| 409    | `conflict`            | The request conflicts with the current state of the resource, for example deleting an Account that still holds an open Position.      | Fetch the resource, resolve the conflicting state, then retry.                                             |
| 422    | `validation_failed`   | The request was well formed but a field value is not acceptable, for example an unknown currency code or a maturity date in the past. | Read the details array: it names every field that failed and why.                                          |
| 429    | `rate_limit_exceeded` | The client has sent more requests than its plan allows in the current window.                                                         | Back off and retry after the number of seconds given in the Retry-After header.                            |
| 500    | `internal_error`      | An unexpected error occurred on the server side. The request was not processed.                                                       | Retry with exponential backoff. If the error persists, contact support and include the request\_id.        |
| 503    | `service_unavailable` | The service is temporarily unavailable, usually during a scheduled maintenance window.                                                | Retry after the interval given in the Retry-After header.                                                  |

## Retrying safely

Only `429` and `5xx` errors can be retried. Other 4xx errors indicate a problem with the request itself, and therefore the same request fails on every attempt. When a response contains a `Retry-After` header, the client must wait at least the specified number of seconds before the next attempt. Otherwise, the client increases the interval after each attempt (exponential backoff). See the example below:

### Retry with backoff

Retry handling

cURL

```bash
curl -i -X GET "https://api.dzenterprise.io/v1/accounts/acc_007" \
  -H "Authorization: Bearer {access_token}"

# HTTP/1.1 429 Too Many Requests
# Retry-After: 30
```

Python

```python
import time
import requests

def call_with_retry(session, method, url, max_attempts=5, **kwargs):
    """Retry on 429 and 5xx, honoring Retry-After. Do not retry other 4xx errors."""
    for attempt in range(max_attempts):
        response = session.request(method, url, **kwargs)

        if response.status_code < 400:
            return response

        if response.status_code == 429 or response.status_code >= 500:
            wait = int(response.headers.get("Retry-After", 2 ** attempt))
            time.sleep(wait)
            continue

        # 400, 401, 403, 404, 409, 422 will not succeed on retry.
        response.raise_for_status()

    raise RuntimeError("Exhausted retries")
```

JavaScript

```javascript
async function callWithRetry(url, options = {}, maxAttempts = 5) {
  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    const response = await fetch(url, options);

    if (response.ok) return response;

    if (response.status === 429 || response.status >= 500) {
      const header = response.headers.get('Retry-After');
      const waitSeconds = header ? Number(header) : 2 ** attempt;
      await new Promise((resolve) => setTimeout(resolve, waitSeconds * 1000));
      continue;
    }

    // 400, 401, 403, 404, 409, 422 will not succeed on retry.
    const body = await response.json();
    throw new Error(`${body.error}: ${body.message} (request_id ${body.request_id})`);
  }

  throw new Error('Exhausted retries');
}
```

## Reporting a problem

Every response, successful or not, contains a `request_id`. Include this identifier when you contact support. Based on it, the support team finds the exact call in the logs and can investigate the problem without additional questions.
