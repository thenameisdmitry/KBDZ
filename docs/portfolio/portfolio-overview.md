---
title: "How to Read This Portfolio"
description: "Contents of this portfolio, how it is organized, and which pages to read first."
source: https://thenameisdmitry.github.io/KBDZ/docs/portfolio/portfolio-overview
section: "Start here"
---

# How to Read This Portfolio

**This portfolio** contains documentation projects, knowledge base architecture, and tools for AI-assisted documentation. The material is organized into three sections. Each section answers a different question and can be read independently:

| Section                                                                                                                 | Question it answers                                                                         |
| ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| [Knowledge Systems & AI](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/portfolio-overview#knowledge-systems-ai) | How to build documentation that an AI assistant answers from correctly, and how to prove it |
| [Documentation](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/portfolio-overview#documentation)                 | How to write for real products and real readers                                             |
| [How I Work](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/portfolio-overview#how-i-work)                       | How documentation work is planned, reviewed, released, and measured                         |

> **SOURCES.**
>
> The Permission-Aware Knowledge Base describes my current work, and the company name is not disclosed. The product guides and the automation scripts come from my work at **Hazeltree**, a fintech SaaS platform for treasury management. The Release Notes page is a reconstructed sample: it is based on the Hazeltree modules, and its version numbers and dates are given as an example. The other AI projects, the data platform documentation, and the API reference were created for this portfolio and are based on fictional products.

> **WHERE TO START.**
>
> If your time is limited, start with the following three pages:
>
> 1. [Permission-Aware Knowledge Base](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/permission-aware-kb): my current work. A knowledge base in which every reader, including the AI assistant, receives only the documentation that their role allows.
> 2. [Transaction Matching](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/Case-5-Transaction-Matching): a guide that explains a matching algorithm to the users who rely on its results.
> 3. [Documentation Assistant](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/docs-assistant): an assistant that answers questions from the product guides and shows which passage each answer is based on.

## Knowledge Systems & AI

Documentation now has two types of readers: the user at the screen and the retrieval system behind an AI assistant. The retrieval system does not see a page. It sees a fragment of the page and builds an answer from that fragment alone. The projects in this section show how to write and structure knowledge so that the fragment contains everything the answer needs.

- **[Permission-Aware Knowledge Base](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/permission-aware-kb)**: my current work. A single knowledge base built from scattered documents for a 60-module backend, with access rights taken from the backend roles and AI access through MCP. Includes an access simulator.
- **[Writing for AI Retrieval](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/ai-retrieval)**: seven writing rules that determine whether a fact survives chunking, and the failure that each rule prevents.
- **[Documentation Assistant](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/docs-assistant)**: a retrieval assistant that answers real questions from the product guides, including a retrieval defect found in them.
- **[Retrieval Pipeline](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/retrieval-pipeline)**: one question traced through seven pipeline stages, with the failures owned by the writer separated from the failures owned by the platform.
- **[RAG Evaluation in CI](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/rag-evaluation)**: AI assistant answers treated as a test suite that checks every documentation change.
- **[Portfolio over MCP](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/portfolio-mcp)**: this website made available to AI assistants. Every page is published as Markdown, and a read-only MCP server searches the pages with the same retriever that the evals test.

## Documentation

This section contains documentation written for three types of readers: business users, data teams, and developers.

- **[Product Guides](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/)**: five guides from the Hazeltree knowledge base, which I built and led. Each guide opens with the context it was written in: the target readers, the objective, and the business and compliance constraints.
- **[Release Notes](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/releasenotes)**: release communication structured so that each reader can find the changes that affect them and act on them.
- **[Data Platform Docs](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/dz-pipeline-simulator)**: an interactive simulator that documents a Snowflake, dbt, Airflow, and Metabase pipeline, including per-node documentation, schema contracts, and metric governance.
- **[API Reference](https://thenameisdmitry.github.io/KBDZ/api)**: a hand-written REST reference for a fictional treasury API, and a second reference generated from its [OpenAPI specification](https://thenameisdmitry.github.io/KBDZ/api/specification).

> **CONFIDENTIALITY.**
>
> Company-specific information and sensitive implementation details in the Hazeltree guides have been removed, blurred, anonymized, or generalized. The guides keep their original structure, writing style, and technical depth.

## How I Work

- **[Operating Model](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/How-I-Work)**: information architecture, the docs-as-code pipeline, the release workflow, and the quality loop that turned support tickets into documentation tasks.
- **[Rebuilding the Team](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/team-rebuild)**: how I rebuilt the technical writing team after the office relocation: hiring, the distribution of work, onboarding, and measurement.
- **[Automation Scripts](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/code-samples)**: a production Python tool that collects release information from TFS into one structured file and replaces hours of manual work in every release cycle.
