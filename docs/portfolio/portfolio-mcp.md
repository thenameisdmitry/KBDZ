---
title: "Portfolio over MCP"
description: "Every page of this website as Markdown, the whole website in one file, and a read-only MCP server that searches the pages with the same retriever that the evals test."
source: https://thenameisdmitry.github.io/KBDZ/docs/portfolio/portfolio-mcp
section: "Knowledge Systems & AI"
---

# Portfolio over MCP

## Introduction

**Portfolio over MCP** is the set of formats in which this website is available to AI assistants. Some readers first meet a website through an AI assistant and only later open it in a browser. A portfolio about writing for AI readers must work for these readers as well, so the website publishes itself in three formats. All three are produced by the site build, so none of them can fall behind the pages:

| Reader                             | Format                                                                       | Location                                                                                                                                               |
| ---------------------------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| An assistant that browses the web  | A Markdown copy of each page                                                 | The page URL with `.md` at the end, or the **View as Markdown** link at the bottom of any portfolio page                                               |
| A model with a long context window | All pages in one file, in reading order                                      | [llms-full.txt](https://thenameisdmitry.github.io/KBDZ/llms-full.txt), with · [llms.txt](https://thenameisdmitry.github.io/KBDZ/llms.txt) as its index |
| An assistant that uses tools       | A read-only MCP server with three tools: list pages, search, and read a page | The [`mcp/`](https://github.com/thenameisdmitry/KBDZ/tree/main/mcp) folder in the repository                                                           |

## Architecture Decisions

### Copies are made from the rendered page

Status: Accepted

Each Markdown copy is converted after the build from the HTML that the reader receives.

**Decision details**

- **Reason**: readers see the rendered page, which differs from the source. MDX files contain imports and component tags that mean nothing outside the website, and the API reference is written as React pages without any Markdown source. The rendered page is the reviewed version, so a copy made from it cannot contain anything that the page does not.
- **Consequence**: elements that work only on screen must be described in the copy. Each simulator is replaced with one line that explains what it does and links to the page where it runs. Code examples work the other way: on the website, the API reference shows one language tab at a time, while the copy contains cURL, Python, and JavaScript examples for every endpoint.

### One retriever for the assistant, the evals, and the server

Status: Accepted

The server ranks passages with the BM25 retriever of the Documentation Assistant, which is the same code that the eval suite runs in CI.

**Decision details**

- **Reason**: three different rankers would give three different answers to the same question, and the evals would prove something about only one of them.
- **Consequence**: the server inherits the limitation of the retriever, which compares words and does not interpret their meaning. This limitation is exactly what [the evals](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/rag-evaluation) measure, so a wording fix confirmed in CI also works for the server.

### The server reads the published website

Status: Accepted

The server loads the page index that the site build publishes. It reads the index from the live website and uses a local build only when the website is unavailable.

**Decision details**

- **Reason**: the published website is the reviewed version. A server that read the repository could return a draft that nobody approved.
- **Consequence**: each website release also updates the content of the server. The server does not store any state, does not send data anywhere, and does not require an API key.

## Findings

Building the server revealed three problems in the existing content:

1. **A page about the answer ranked above the answer**: for the question "How long is an idempotency key kept?", the server ranked the eval file on [RAG Evaluation in CI](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/rag-evaluation) first, because it quotes the question word for word. The API page that contains the answer was second. CI does not show this problem, because each eval suite searches only the corpus it tests. Across the whole website, however, text about the documentation competes with the documentation itself. To solve this, the search tool accepts a website section: the same question limited to the API Reference returns Conventions › Idempotency first.
2. **Three API pages had no anchors**: the Conventions, Errors, and Authentication pages rendered their headings without IDs. As a result, it was not possible to link to a section such as Conventions › Idempotency, either from another page or from a search result. All headings on these pages now have anchors.
3. **A link was broken since it was written**: in the [Algorithmic Reconciliation](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/Case-1-Algo-Recon) guide, a line break between the link text and its target turned the link into plain text, and the target referred to a heading that did not exist. On the page, it looked like a pair of stray brackets in a long paragraph. A search for stray brackets in the Markdown copies found it immediately.

## Connecting the Server

To connect the server, you need Node.js 20 or later and an MCP client. For Claude Code, run the following commands:

```bash
git clone https://github.com/thenameisdmitry/KBDZ.git
cd KBDZ/mcp && npm install
claude mcp add dz-portfolio -- node "$PWD/server.mjs"
```

After that, ask the assistant about the work in this portfolio. A search returns the section, a link to its heading, and the passage that matched. See the example below.

```text
search_portfolio
  query:   "How long is an idempotency key kept?"
  section: "API Reference"

1. DZ API: Conventions › Idempotency
   https://thenameisdmitry.github.io/KBDZ/api/conventions#idempotency
   score 10.40, matches 2 of 4 query terms (partial)
   To make a POST request safe to repeat, send an Idempotency-Key header
   with it. Generate one UUID for each logical operation and reuse it on
   every retry of that operation. [...] Keys are retained for 24 hours.
```

The match is marked as partial: the reader asks how long a key is kept, while the page says that keys are retained. The answer is found, but the wording gap is of the same type that caused the failure of EV-05 on [the first eval run](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/rag-evaluation#the-suite-in-this-repository).

The [README](https://github.com/thenameisdmitry/KBDZ/tree/main/mcp#readme) describes the setup for other clients and how to run the server against a local build.

> **LIMITATIONS.**
>
> - **Lexical search**: a question in words that the website does not use can miss the page that answers it.
> - **Snapshot**: the server answers from the last published build.
> - **No access control**: all pages of this website are public. Access control is required in the [Permission-Aware Knowledge Base](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/permission-aware-kb), where passages are filtered by the reader's role before any of them reach the model.
