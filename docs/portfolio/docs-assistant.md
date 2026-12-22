---
title: "Documentation Assistant"
description: "A retrieval assistant that answers real questions from the five knowledge base guides in this portfolio, including a retrieval defect found in them."
source: https://thenameisdmitry.github.io/KBDZ/docs/portfolio/docs-assistant
section: "Knowledge Systems & AI"
---

# Documentation Assistant

## Introduction

**Documentation Assistant** is a retrieval assistant that answers questions from the five knowledge base guides in this portfolio. Its index is built directly from the source files of the guides. To use the assistant, select one of the prepared situations or type your own question.

> **Interactive element, available on [the web page](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/docs-assistant).** Documentation Assistant: ask a question about the five product guides. The assistant ranks their passages with BM25, quotes the best passage with its source, and shows whether the passage answers the question.

## Prepared Situations

The assistant includes three prepared situations. Each situation tests a different type of question:

1. **Incomplete data**: an analyst does not accept a match based on a field that is populated on one side only. The guides answer with a named concept, the Recon Missing Values Strategy, and the rule it applies. This situation tests the glossary: a definition is useful only if a user who does not know the term can still find it.
2. **One Transaction in two groups**: an analyst finds the same Transaction in two matched groups and must decide whether this is a defect. The guides answer with the mechanism: cross-group links are built on the Reference Number ID, and a Transaction that carries several Reference Number IDs can legitimately belong to more than one subgroup. A one-line answer does not resolve this question, so the assistant returns the passage that does.
3. **Device policy**: a question with one acceptable answer, quoted word for word. This simple case is included on purpose, because an assistant that fails on simple questions cannot be trusted with complex ones.

## Retrieval Defect: Ambiguous Headings

The assistant also shows a real defect in the guides. To reproduce it, enter the question **"How does Algorithmic Recon decide which Security is the correct match?"** and run the search. The answer is in _Case 1: Algorithmic Reconciliation_, in the section **"Step 2: Pair Similarity calculation"**, but this section is only fourth. The first passage is the definition of Fuzzy logic from the same guide, which shares several words with the question. The second passage comes from _Case 5: Transaction Matching_.

The cause is in the text. Both guides describe a Fuzzy matching engine, both contain a section titled **"Step 2: Pair Similarity calculation"**, and neither section names the engine it describes. One engine matches Securities, and the other matches Transactions. A human reader knows the context from the page, but the retrieval system does not have the page.

The passage from Case 5 scores 9.52, and the passage that answers the question scores 8.29. The two sections share the same title and similar wording, so the retriever cannot tell which engine each one describes. This is the failure described in Rule 2 of [Writing for AI Retrieval](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/ai-retrieval).

> **HOW TO FIX THE DEFECT.**
>
> Rename the headings to _Pair Similarity for Securities_ and _Pair Similarity for Transactions_, and make the first sentence of each section name the matched entity.

The defect is left in place on purpose. It shows a retrieval failure on real content, and the eval suite tracks it as a known failure (case GU-04 in [RAG Evaluation in CI](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/rag-evaluation)).

## Corpus Generation

A script reads the source files of the five guides, removes the MDX markup, and splits the remaining text at heading boundaries:

```bash
npm run gen-rag-corpus
# 163 passages from 5 guides
```

The script contains three content decisions:

- **Glossary definitions are kept**: the guides define terms in a custom `Term` component. A simple removal of JSX would discard the sentences that are most likely to answer a question, so the script converts each definition to the `Term: definition` format.
- **Long sections are split at sentence boundaries**: a passage cut in the middle of a sentence can still be retrieved, but it makes no sense to the reader.
- **Portfolio blocks are excluded**: the case header and the _My decisions_ block describe the guide for the readers of this portfolio. A product assistant must answer with product content, so the script removes both blocks.

The index is generated from the published source, in the same way as the [API reference is generated from its specification](https://thenameisdmitry.github.io/KBDZ/api/specification). As a result, the index cannot drift from the documentation.

> **LIMITATIONS.**
>
> The assistant retrieves passages and quotes them. It does not use embeddings, reranking, or answer generation. Everything that a production stack adds works on top of retrieval and inherits its failures: if a fact is not in a passage that can be found, no model downstream can recover it.
