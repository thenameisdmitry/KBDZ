---
title: "Writing for AI Retrieval"
description: "How technical writing changes when a retrieval system reads the documentation: seven rules, each with the failure it prevents."
source: https://thenameisdmitry.github.io/KBDZ/docs/portfolio/ai-retrieval
section: "Knowledge Systems & AI"
---

# Writing for AI Retrieval

## Introduction

**AI retrieval** is the process in which an AI assistant (for example, a support agent or an IDE assistant) finds several fragments of the documentation and composes an answer from them. As a result, documentation now has a second reader. This reader does not see the page as a whole: it sees only a chunk that the retrieval system has cut out of the page.

TermChunk

A fragment of a document that the retrieval system stores and returns as a single unit. A chunk usually contains one section or a part of a section, without the rest of the page.

This page describes what a chunk loses compared with the full page, and seven writing rules that help a fact survive chunking.

## What the Retrieval System Sees

A human reader understands a lot from the position of the text on the page. A retrieved chunk does not keep this context. The table below compares the two readers:

| A human reader has           | A retrieved chunk has                                  |
| ---------------------------- | ------------------------------------------------------ |
| The page title and URL       | Nothing, unless the chunk repeats them                 |
| Breadcrumbs and the sidebar  | Nothing                                                |
| The sections above and below | Nothing                                                |
| A red warning box            | Plain text with the same weight as any other paragraph |

Therefore, everything that a reader infers from the position of the text is either lost by the model or invented by it. The main task of writing for retrieval is to state explicitly what the page layout used to imply.

## Seven Rules

### Rule 1: Make every section self-contained

A cross-reference instructs the reader to go to another place, and the AI assistant cannot follow it. For this reason, each section must contain all the values it refers to. The example below shows the difference:

| Avoid                                                          | Prefer                                                                       |
| -------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| "Set up the Counterparty side the same way as the House side." | "Set the Counterparty matching window to 3 days. The House side uses 1 day." |

### Rule 2: Name the subject in the text

When two guides describe the same engine for different objects, the retrieval system confuses them if the object is named only in the URL or the page title. Each section must name its subject in its own text. This portfolio contains a real example of this defect: see [Documentation Assistant](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/docs-assistant).

### Rule 3: Present facts in tables

Values written in prose are easy to lose. A table row survives chunking intact, while a figure in the middle of a long paragraph often does not.

### Rule 4: State consequences in words

For a retrieval system, a warning box is a regular paragraph with an unusual CSS class. The text must therefore state what happens if the reader ignores the warning, as shown in the example below.

Do not change an Allocation Rule while a GL batch is posting. Entries already in the queue keep the old rule, and the batch will not reconcile.

### Rule 5: Write headings as user questions

The heading is the line with the strongest signal in a chunk. A heading such as "Voucher stuck in Approve Required" is retrieved for the matching question, while a heading such as "Troubleshooting" is not.

### Rule 6: Keep each fact in one place

A value duplicated on two pages becomes two chunks. Once one of them is updated, the chunks disagree, and the retrieval system cannot determine which one is current.

### Rule 7: Add metadata for filtering

Product, version, and audience fields in the front matter allow the retrieval system to narrow the candidates before scoring. This filter removes a whole class of answers about the wrong product.

---

> **WHAT WRITING FOR RETRIEVAL DOES NOT MEAN.**
>
> The rules above do not change the purpose of the documentation:
>
> - **No writing for the bot**: no FAQ pages filled with question variants, and no keyword repetition.
> - **No shortening below usefulness**: a self-contained chunk is not the same as a short chunk. Each chunk keeps the context it needs.
> - **The AI assistant is a delivery channel**: the goal is a correct answer for the user.

---

## Related Pages

The rules can be tested. [Documentation Assistant](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/docs-assistant) applies them to the guides in this portfolio, · [Retrieval Pipeline](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/retrieval-pipeline) shows the stages where they fail, and · [RAG Evaluation in CI](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/rag-evaluation) shows how to detect a regression before it reaches a customer.
