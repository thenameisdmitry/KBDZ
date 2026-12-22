---
title: "Retrieval Pipeline, Stage by Stage"
description: "One customer question that passes through a production RAG pipeline, the failures possible at each stage, and the role that fixes each failure."
source: https://thenameisdmitry.github.io/KBDZ/docs/portfolio/retrieval-pipeline
section: "Knowledge Systems & AI"
---

# Retrieval Pipeline, Stage by Stage

## Introduction

**Retrieval pipeline** is the sequence of stages that turns a user's question into an answer of an AI assistant. The [Documentation Assistant](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/docs-assistant) shows what retrieval does. This page shows where the pipeline breaks and who is responsible for fixing each break.

TermRAG (retrieval-augmented generation)

A method in which the system first retrieves passages from a document collection and then passes them to a language model, which writes the answer based on these passages.

The walkthrough below follows one question through the seven stages of the pipeline. Click a stage to see what it receives, what it passes to the next stage, and who owns its failures:

> **Interactive element, available on [the web page](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/retrieval-pipeline).** Pipeline Walkthrough: one question passes through seven retrieval stages. Each stage shows its input, its output, a typical failure, and the role that fixes the failure.

## Failure Ownership

When an AI assistant gives a wrong answer, the usual reaction is to treat it as a model problem: replace the embedding model, increase the number of retrieved passages (top-k), or widen the context window. In practice, five of the seven stages fail for reasons that come from the documentation itself:

| Stage    | Failure caused by the documentation                                     |
| -------- | ----------------------------------------------------------------------- |
| Query    | Headings use internal terms that customers do not use                   |
| Chunk    | A fact depends on the paragraph above it and does not survive the split |
| Retrieve | The answer exists but shares no wording with the question               |
| Generate | The passages do not contain the answer, so the model composes one       |
| Cite     | The cited section does not support the claim                            |

Only embedding and reranking are infrastructure stages. No tuning of these stages can recover a fact that was never written in a place where it can be found.

---

> **IMPORTANT.**
>
> The Generate stage requires the most attention. When a model receives three passages that do not answer the question, it almost never reports this and writes a fluent paragraph in the style and terminology of the documentation, and the customer cannot distinguish it from a correct answer. For this reason, a confident wrong answer is more dangerous than an empty one, and [RAG Evaluation in CI](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/rag-evaluation) checks the facts in every answer.

---
