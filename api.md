---
title: "DZ API Reference"
description: "Complete API reference for the DZ Portfolio."
source: https://thenameisdmitry.github.io/KBDZ/api
section: "Documentation"
---

# API Reference Portfolio

This portal is a working mockup of a developer-facing API reference. It shows how I design, build, and maintain documentation that a third-party developer can integrate against without a support ticket.

The content mirrors the API documentation I wrote and maintained in a fintech environment with Swagger/OpenAPI. The examples cover the usual business domains: reference data (**Accounts**, **Portfolios**) and asset management (**Transactions**, **Payments**).

All examples use the demonstration base URL **https\://api.dzenterprise.io/v1**. The API is not live.

## Getting Started

[🔐](https://thenameisdmitry.github.io/KBDZ/api/authentication)

[Authentication](https://thenameisdmitry.github.io/KBDZ/api/authentication)

[OAuth 2.0 Bearer tokens for the production and UAT environments.](https://thenameisdmitry.github.io/KBDZ/api/authentication)

·

[📐](https://thenameisdmitry.github.io/KBDZ/api/conventions)

[Conventions](https://thenameisdmitry.github.io/KBDZ/api/conventions)

[Pagination, filtering, rate limits, idempotency, versioning, and data formats.](https://thenameisdmitry.github.io/KBDZ/api/conventions)

·

[⚠️](https://thenameisdmitry.github.io/KBDZ/api/errors)

[Errors](https://thenameisdmitry.github.io/KBDZ/api/errors)

[Error envelope, the full status code catalog, and safe retry patterns.](https://thenameisdmitry.github.io/KBDZ/api/errors)

·

[📄](https://thenameisdmitry.github.io/KBDZ/api/specification)

[OpenAPI Specification](https://thenameisdmitry.github.io/KBDZ/api/specification)

[The machine-readable contract, and the reference generated from it.](https://thenameisdmitry.github.io/KBDZ/api/specification)

## Reference Data

[👤](https://thenameisdmitry.github.io/KBDZ/api/accounts)

[Accounts](https://thenameisdmitry.github.io/KBDZ/api/accounts)

[Create, read, update, and delete Custodian Accounts.](https://thenameisdmitry.github.io/KBDZ/api/accounts)

·

[📊](https://thenameisdmitry.github.io/KBDZ/api/portfolios)

[Portfolios](https://thenameisdmitry.github.io/KBDZ/api/portfolios)

[Manage Portfolios across all Custodians.](https://thenameisdmitry.github.io/KBDZ/api/portfolios)

·

[🏛️](https://thenameisdmitry.github.io/KBDZ/api/custodians)

[Custodians](https://thenameisdmitry.github.io/KBDZ/api/custodians)

[Banks, prime brokers, and clearing houses that hold your assets.](https://thenameisdmitry.github.io/KBDZ/api/custodians)

## Financial Operations

[💳](https://thenameisdmitry.github.io/KBDZ/api/transactions)

[Transactions](https://thenameisdmitry.github.io/KBDZ/api/transactions)

[Submit and process Transactions: wires, money market, securities, FX, cashflows, loan tranches.](https://thenameisdmitry.github.io/KBDZ/api/transactions)

·

[🏦](https://thenameisdmitry.github.io/KBDZ/api/payments)

[Payments](https://thenameisdmitry.github.io/KBDZ/api/payments)

[Initiate and settle Payments over SWIFT, SEPA, Faster Payments, and internal rails.](https://thenameisdmitry.github.io/KBDZ/api/payments)

## Legal & Compliance

[📋](https://thenameisdmitry.github.io/KBDZ/api/agreements)

[Credit Agreements](https://thenameisdmitry.github.io/KBDZ/api/agreements)

[Manage Credit Agreements linked to your Accounts.](https://thenameisdmitry.github.io/KBDZ/api/agreements)

## What this section covers

- ✓RESTful design with consistent patterns
- ✓OAuth 2.0 Bearer token authentication on production and UAT
- ✓Full CRUD coverage for reference data and asset management
- ✓Structured JSON request and response schemas with runnable examples
- ✓Standard HTTP status codes and error response conventions
- ✓A machine-readable OpenAPI 3.0 specification the reference is generated from

[Get started →](https://thenameisdmitry.github.io/KBDZ/api/authentication) · [Browse endpoints](https://thenameisdmitry.github.io/KBDZ/api/accounts) · [OpenAPI 3.0 spec (YAML)](https://thenameisdmitry.github.io/KBDZ/openapi/dz-api.yaml)

The reference under [Specification](https://thenameisdmitry.github.io/KBDZ/api/specification) is generated from that file with `docusaurus-plugin-openapi-docs`, so the contract and the documentation cannot drift apart.
