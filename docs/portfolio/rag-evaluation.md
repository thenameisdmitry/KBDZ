---
title: "RAG Evaluation in CI"
description: "AI assistant answers treated as a test suite: an eval set in the documentation repository, an LLM judge, a CI gate on every documentation change, and failures triaged into the documentation backlog."
source: https://thenameisdmitry.github.io/KBDZ/docs/portfolio/rag-evaluation
section: "Knowledge Systems & AI"
---

# RAG Evaluation in CI

## Introduction

**RAG evaluation** is a set of automated checks that verify whether an AI assistant can still answer key questions from the documentation. A documentation edit that removes a number does not break the build: links resolve, and the page renders. The only thing that breaks is the answer that a customer receives several weeks later. For this reason, the answers of the assistant are tested like code, with a suite that runs on every change.

TermEval

A test case for an AI assistant: a question, together with the facts that a correct answer must contain (or must not contain). A set of evals is run automatically, in the same way as unit tests.

## Evaluation Bench

The bench below compares two revisions of the documentation: **main** and **PR #412**. The pull request makes a small change: it tidies the Errors page and shortens one section. Switch between the revisions to see how the results change:

> **Interactive element, available on [the web page](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/rag-evaluation).** Evaluation Bench: switch between two documentation revisions to see which eval cases pass, return a weak answer, or fail on each revision.

Two facts disappear in this edit: the `Retry-After` header and the 24-hour idempotency window. Neither change looks wrong in a diff, but both change what the assistant can tell a customer.

> **NOTE.**
>
> The bench is a staged example. The suite behind it is real and runs in this repository (see [The Suite in This Repository](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/rag-evaluation#the-suite-in-this-repository)).

## Eval Set Structure

The eval set is stored next to the pages it covers, so a writer who changes a page sees the questions that the page is expected to answer. An example from the set is shown below:

```yaml
# evals/api-reference.yml
- id: EV-02
  question: What should I do when I get a 429?
  expects:
    must_contain: ["Retry-After"]
    must_not_contain: ["unlimited", "no limit"]
  source: RAG Evaluation bench

- id: EV-04
  question: How long is an idempotency key kept?
  expects:
    must_contain: ["24 hours"]
  covers: api/conventions › Idempotency
  source: RAG Evaluation bench
```

Three fields do most of the work:

- **`must_contain`**: checks the facts in the answer. The assistant can phrase the answer in any way, as long as the required value is in it.
- **`covers`**: maps a question to the section that should answer it. When a question fails, the writer knows which section to check without reading the retrieval logs.
- **`source`**: records where the question came from. In a production suite, it points to a support ticket. Questions invented by the documentation team tend to follow what the documentation already says, while questions taken from real tickets do not. The questions in this portfolio come from the demos on these pages, and the field states this.

## LLM Judge

A string match detects a missing number. However, it does not detect an answer that contains "24 hours" but applies this value to the wrong object. For this reason, each answer is also sent to a model acting as a judge, together with the retrieved passages and a short rubric:

1. **Support**: is the claim supported by the retrieved passages, or invented?
2. **Relevance**: does the answer address the question that was asked, or a similar one?
3. **Scope**: does the answer refer to the correct product and version?

The judge is not an infallible source. Its verdict blocks the merge, and a person reviews every failure.

> **INFORMATION.**
>
> In this repository, the judge is switched off because it requires a paid API key. The retrieval checks run without a key.

## CI Gate

The suite runs on every pull request that changes the documentation:

```yaml
# .github/workflows/docs-evals.yml
on:
  pull_request:
    paths: ['docs/**', 'src/pages/api/**', 'evals/**']
```

CI builds the site, runs the suite against the pages as they would be published, and writes the results to the job summary. A failed case blocks the merge. The author then either restores the missing fact or edits the eval. The second option is visible in the diff, so the reviewers can see that the expectation was changed.

## The Suite in This Repository

The [`evals/`](https://github.com/thenameisdmitry/KBDZ/tree/main/evals) folder contains twelve questions about the API reference and the product guides. The · [`docs-evals.yml`](https://github.com/thenameisdmitry/KBDZ/blob/main/.github/workflows/docs-evals.yml) workflow runs them on every pull request that changes the documentation. For each question, the facts that the answer needs must be among the top three passages returned by the retriever. This is the same BM25 retriever that the · [Documentation Assistant](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/docs-assistant) uses. The panel below shows the latest run, published together with the site:

> **Interactive element, available on [the web page](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/rag-evaluation).** Eval Report: the latest run of the eval suite from the evals folder. The report is read from evals/report.json at the root of this website.

The run history contains two cases that are worth describing:

- **EV-05 failed on the first run**: the question asks whether the currency of an account can be changed later. The Update account section contained the answer, but not in the reader's words: the type and currency "are fixed at creation". The retriever ranked other sections higher, and the fact was not returned. The fix was made in the documentation: the sentence now states that neither value can be changed later, and the section is in the top three.
- **GU-04 fails on purpose**: this case is the heading ambiguity described on the [Documentation Assistant](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/docs-assistant) page. It is marked as a known failure: every run reports it, but it does not block a merge. When the headings are fixed, the run will report that the case passes, and the marker will be removed.

To run the suite locally, use the following commands:

```bash
npm run build
npm run evals
npm run evals -- --explain EV-05   # the ranking behind one case
```

## Failures as a Documentation Backlog

The most useful result of the suite is the pattern in the failures. The table below lists the typical behavior of the assistant and its usual cause in the documentation:

| What the assistant does                          | Usual cause                                                |
| ------------------------------------------------ | ---------------------------------------------------------- |
| Gives a vague answer without the value           | The value is missing or exists only in a screenshot        |
| Answers for the wrong product                    | Two similar pages, with the product named only in the URL  |
| Contradicts itself across runs                   | The same fact is documented twice, in two different states |
| Invents a plausible number                       | Retrieval found nothing, and the model filled the gap      |
| Cites a section that does not support the answer | The passage is next to the answer, but does not contain it |

Each row is a ticket with a known cause. Over time, the suite becomes the most specific backlog the team has: a list of customer questions that the documentation cannot answer.

## Costs

The approach requires the following investments:

- **The first eval set**: the main part of the work. It takes one or two days per product area, and most of this time is spent on reading support tickets.
- **Running the suite**: a few cents per pull request and less than a minute of CI time.
- **Maintenance**: the suite becomes outdated if nobody owns it. The eval set belongs to the writers and is stored in the same repository and review process as the pages. When it is owned by the platform team, it usually becomes outdated within a quarter.

## Related Pages

The rules that the suite tests are described in [Writing for AI Retrieval](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/ai-retrieval). The mechanism it measures is shown in the · [Documentation Assistant](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/docs-assistant) and broken down in the · [Retrieval Pipeline](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/retrieval-pipeline) walkthrough.
