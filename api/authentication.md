---
title: "DZ API: Authentication"
description: "Base URLs, OAuth 2.0 setup, and Bearer token usage for the API DZ Enterprise."
source: https://thenameisdmitry.github.io/KBDZ/api/authentication
section: "API Reference"
---

# Base URL & Authentication

The API uses the OAuth 2.0 client credentials flow. Every request must carry a short-lived Bearer token issued by the auth server. Tokens expire after 3600 seconds; when one expires, request a new token with the same client credentials.

## Base URLs

Use the production URL for live integrations and the UAT URL for development and testing. Both environments expose the same API surface and use the same authentication flow.

| Environment | Base URL                             | Status  |
| ----------- | ------------------------------------ | ------- |
| Production  | `https://api.dzenterprise.io/v1`     | Live    |
| UAT         | `https://api.uat.dzenterprise.io/v1` | Sandbox |

## Authentication with OAuth 2.0

The API uses the **client credentials** grant type: your application authenticates with its own `client_id` and `client_secret`, with no user context. Tokens expire afte&#x72;**&#x20;3600 seconds** (1 hour). Cache the token and refresh it before it expires.

Your App ──── POST /oauth/token ──────► Auth Server ◄── access\_token ───────────── auth.api.dzenterprise.io. Your App ──── GET /accounts ─────────► API Server Authorization: Bearer … api.dzenterprise.io

### Step 1: Obtain a token

POST /oauth/token

cURL

```bash
curl -X POST "https://auth.dzenterprise.io/oauth/token" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "grant_type=client_credentials" \
  -d "client_id=YOUR_CLIENT_ID" \
  -d "client_secret=YOUR_CLIENT_SECRET" \
  -d "scope=api:read api:write"
```

Python

```python
import requests

url = "https://auth.dzenterprise.io/oauth/token"

payload = {
    "grant_type": "client_credentials",
    "client_id": "YOUR_CLIENT_ID",
    "client_secret": "YOUR_CLIENT_SECRET",
    "scope": "api:read api:write",
}

response = requests.post(url, data=payload)
token = response.json()["access_token"]
print(token)
```

JavaScript

```javascript
const response = await fetch('https://auth.dzenterprise.io/oauth/token', {
  method: 'POST',
  headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  body: new URLSearchParams({
    grant_type: 'client_credentials',
    client_id: 'YOUR_CLIENT_ID',
    client_secret: 'YOUR_CLIENT_SECRET',
    scope: 'api:read api:write',
  }),
});

const { access_token: accessToken } = await response.json();
console.log(accessToken);
```

Response: 200 OK

```json
{
  "access_token": "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "Bearer",
  "expires_in": 3600,
  "scope": "api:read api:write"
}
```

### Step 2: Authenticate requests

Pass the token in the `Authorization` header on every request. The `X-Request-ID` header is optional but recommended: it correlates your logs with ours when you need to debug a call.

Authenticated request

cURL

```bash
curl -X GET "https://api.dzenterprise.io/v1/accounts" \
  -H "Authorization: Bearer {access_token}" \
  -H "Content-Type: application/json" \
  -H "X-Request-ID: req_abc123"
```

Python

```python
import requests

BASE_URL = "https://api.dzenterprise.io/v1"

headers = {
    "Authorization": f"Bearer {access_token}",
    "Content-Type": "application/json",
    "X-Request-ID": "req_abc123",
}

response = requests.get(f"{BASE_URL}/accounts", headers=headers)
print(response.json())
```

JavaScript

```javascript
const BASE_URL = 'https://api.dzenterprise.io/v1';

const response = await fetch(`${BASE_URL}/accounts`, {
  headers: {
    Authorization: `Bearer ${accessToken}`,
    'Content-Type': 'application/json',
    'X-Request-ID': 'req_abc123',
  },
});

console.log(await response.json());
```

## Required headers

| Header          | Value                  | Notes                                   |
| --------------- | ---------------------- | --------------------------------------- |
| `Authorization` | Bearer {access\_token} | Required on every endpoint              |
| `Content-Type`  | application/json       | Required for POST / PATCH               |
| `X-Request-ID`  | Unique string          | Optional. Correlates logs for debugging |

## Authentication errors

A missing, malformed, or expired token returns `401 unauthorized`. A valid token without the required scope returns `403 insufficient_scope`. Both follow the shared error envelope described in [Errors](https://thenameisdmitry.github.io/KBDZ/api/errors).

Response: 401 Unauthorized

```json
{
  "error": "unauthorized",
  "message": "Bearer token is missing or has expired.",
  "status": 401,
  "request_id": "req_abc123"
}
```
