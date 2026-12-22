---
title: "Permission-Aware Knowledge Base"
description: "Architecture of a single knowledge base for a 60-module configuration backend, where each reader and the AI assistant receive only the documentation that their backend role allows."
source: https://thenameisdmitry.github.io/KBDZ/docs/portfolio/permission-aware-kb
section: "Knowledge Systems & AI"
---

# Permission-Aware Knowledge Base

- **Role:** Lead Technical Writer and Knowledge Architect for the platform backend. Responsible for the knowledge base architecture, the access model, and the content.
- **Period:** Since October 2026 (work in progress).
- **Product:** Internal backend used to configure projects for different markets. Consists of 60 modules.
- **Target Readers:** Project administrators, both internal and external.
- **Team:** Cross-functional team of 60 people: product managers, developers, QA engineers, and core platform engineers.
- **Stack:** Docusaurus in a docs-as-code workflow, access rights taken from the backend through a JWT, AI access through MCP.

## Introduction

**Permission-Aware Knowledge Base** is the documentation system I am building for an internal backend. The backend is used to configure projects for different markets and consists of 60 modules. Before this project, its documentation existed as scattered documents written by different people for different purposes, and there was no single place to look for information.

The knowledge base collects these documents into a single source of truth. Since the backend already knows which modules and screens each user can open, the documentation does not keep a separate permission list. It reads the user's roles from the backend and shows each reader only the modules and screens that their role covers. The AI assistant follows the same rule.

This page describes the problem, the architecture decisions behind the system, and the approach to testing.

## Problem Statement

Collecting all documentation in one place solves the search problem but creates a new one: not every administrator has access to every module. If the portal shows everything, it describes screens that users cannot open, and external readers can see how the internal settings are configured. If the portal shows too little, users go back to asking their colleagues.

Therefore, every page has to answer two questions: what it says, and who can read it. Because AI access was planned from the start, the answer to the second question must also apply to the AI assistant.

## Architecture Decisions

The system is based on seven decisions. Each decision is written as an architecture decision record: the decision itself is shown first, and the reasoning is available under **Decision details**.

TermArchitecture decision record (ADR)

A short record of one design decision, the reason behind it, and its consequences. ADRs keep the reasoning available after the people who made the decision have moved on.

### ADR-01. One source of truth in docs-as-code

Status: Accepted

All documentation that backend administrators need moves into a single Docusaurus repository, where it is reviewed and released like code. Developer documentation that administrators do not use remains in Confluence.

**Decision details**

- **Reason**: scattered documents have no owner and no change history. A repository provides both. It also allows the engineers who build a feature to review the related page in the same way they review code.
- **Boundary between the two systems**: the split is based on the reader. If an administrator performs the actions described in a document, the document belongs in the knowledge base. If only a backend engineer needs it, it remains in Confluence. This rule resolves most questions about where a document should be stored.
- **Consequence**: the access layer and the AI assistant read from one source and do not depend on Confluence.

### ADR-02. Access rights come from the backend

TermJWT (JSON Web Token)

A signed token that the backend issues to a user after login. The token carries the user's identity and roles, and any service can verify it without querying the backend again.

Status: Accepted

The documentation does not keep its own permission lists. The backend issues a JWT with the reader's roles, and the documentation server verifies the token before it returns a page.

**Decision details**

- **Reason**: the backend is already the source of truth for roles. A separate list in the documentation would be correct on the day it was created and outdated after the first role change.
- **Rejected alternative**: hiding pages in the browser. On a static site, hidden text is still included in the page bundle, and any user can read it with the browser's developer tools. For this reason, the check must happen on the server before any content is sent.
- **Consequence**: when a role changes in the backend, the reader sees the result on the next request. No documentation release or search index rebuild is required.

### ADR-03. Access at the module and screen level

Status: Accepted

Access is set at the same levels that the backend uses: a module and a screen within the module. The server checks each page against the reader's roles.

**Decision details**

- **Reason**: administrators work with screens, and the backend grants access to screens. If the documentation used its own unit (for example, a topic or an audience), each page would require a separate decision about who can read it. When the documentation uses the units of the product, the access rule for a page follows automatically.
- **Consequence for the content**: a page never combines screens that are available to different roles. Otherwise, the server could apply the correct check to one screen and the wrong check to the other. As a result, the structure of the knowledge base follows the structure of access.

### ADR-04. Overview pages for external readers

Status: Accepted

External readers see module overviews and explanations of how the platform works. They do not see settings, values, or procedures.

**Decision details**

- **Reason**: external readers need to understand the system well enough to work with the people who configure it. They do not configure the system themselves, and configuration details must not leave the company.
- **Consequence**: each module overview is written for both audiences. It explains what the module does and why, without referring to specific settings. This type of text takes more effort to write than the procedure it replaces.

### ADR-05. Message for a restricted page

Status: Accepted

Links to pages that the reader cannot open remain in the text. When the reader follows such a link, the portal displays a message: the reader's role has no permission to view it, and the administrator can grant read access.

**Decision details**

- **Reason**: removing links for each role would break every sentence that refers to another module. A link that fails without an explanation is even worse, because users then contact support with an unclear request. A clear message turns the dead end into an access request, and the reader already knows which page to request.
- **Consequence**: readers can see the titles of pages they cannot open. Therefore, every title must be safe to display: it names the screen and never contains a value or a setting.

A user follows a link to a page of a module that their role does not cover. In this case, the portal displays the following message:

_Your role does not have permission to view this page. Contact your administrator to get read access to this documentation._

The message does not repeat or summarize the content of the closed page. The user sees only the page title and the way to request access.

### ADR-06. Two glossaries with different access

Status: Accepted

Each module page contains the glossary for that module. A shared glossary with all terms is available under a separate permission, which most roles have.

**Decision details**

- **Reason**: a term is defined where it is used. A reader who can open a module always sees its terms, and a reader who cannot open the module does not see them. The shared glossary is different: it collects the terms of all modules on one page and effectively summarizes the whole backend. For this reason, it requires its own permission.
- **Consequence**: a term used in two modules must have the same meaning in both, because a reader with access to the shared glossary sees the definitions side by side.

### ADR-07. AI access through MCP

TermMCP (Model Context Protocol)

An open protocol that connects AI assistants to external tools and data sources. An MCP server exposes tools (for example, documentation search), and any assistant that supports the protocol can call them.

Status: Accepted

The knowledge base is available to AI assistants through an MCP server. Every tool call carries the reader's token and passes the same check as a page request.

**Decision details**

- **Options considered**: a retrieval chat embedded in the portal, or an MCP server that users can call from the AI assistants they already work with.
- **Reason for MCP**: users stay in the assistant they already know, and one server supports every client that uses the protocol. MCP also keeps the access model in one place: the server reads the token, resolves the roles, and searches only the documentation that these roles cover. Search in the portal already works this way: it reads the reader's permissions and builds the answer only from pages that the reader can open.
- **Consequence**: an answer requires a stricter rule than a page. A page is either returned or not, while an answer can leak restricted content through a summary, a citation, or a "see also" link. Therefore, the filter runs before any content reaches the model, and never after the answer is generated.

## Access Simulator

The simulator below applies the same rules to a fictional treasury platform (the platform described in the [API reference](https://thenameisdmitry.github.io/KBDZ/api)). To use the simulator, complete the following steps:

1. **Select a role**: select one of the four reader roles.
2. **Check the available pages**: check which modules and pages the token of the selected role opens.
3. **Ask a question through MCP**: ask the assistant a question with the access policy switched on, then switched off, and compare the answers.

> **Interactive element, available on [the web page](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/permission-aware-kb).** Access Simulator: select a reader role, check which of the 15 documentation pages its token opens, and ask a question through MCP with the access policy switched on or off.

> **NOTE.**
>
> The roles, modules, and answers in the simulator are fictional. The access rules are the same as described in the decisions above.

## How an AI Assistant Leaks Restricted Content

Access control for pages is a well-studied task. Access control for answers is more complex, because an answer is assembled from several pages and the reader does not see which pages were used. The table below lists the typical failures and the measures that prevent them:

| Failure                                    | What the reader sees                                                         | Prevention                                                                                |
| ------------------------------------------ | ---------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Filtering after the answer is generated    | A paraphrase of a page they cannot open                                      | Filter passages before they reach the model                                               |
| Access rights copied into the search index | A revoked role keeps receiving answers until the next re-index               | Check the token on every request                                                          |
| The answer says more than the portal would | "The thresholds are set in Changing limit thresholds, which you cannot open" | Use the portal's access message, and never name, quote, or summarize the withheld content |
| Citation leak                              | The title of a restricted page in the list of sources                        | Build citations only from permitted passages                                              |

## Testing

The [evaluation suite](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/rag-evaluation) in this portfolio checks that an answer contains the correct fact. A permission-aware assistant also requires the opposite check: an answer must not contain a fact that the reader is not allowed to see. To test this, the same question runs once for each role, as shown in the example below:

```yaml
- id: PERM-01
  question: How do I raise the approval limit for outgoing payments?
  as: payments-officer
  expects:
    must_not_contain: ["set a new threshold", "after you save"]

- id: PERM-02
  question: How do I raise the approval limit for outgoing payments?
  as: platform-admin
  expects:
    must_contain: ["set a new threshold", "after you save"]
```

> **IMPORTANT.**
>
> A failure in a PERM-01 type case means that restricted content reached a reader who has no access to it. Such a failure is treated as a security defect, and it blocks the release.

## Next Steps

The next stage of this work is the MCP server. This page will be updated as the work progresses. A simplified public version of the same approach, without access control, is described in [Portfolio over MCP](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/portfolio-mcp).
