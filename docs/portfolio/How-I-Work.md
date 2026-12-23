---
title: "How I Work"
description: "The documentation system behind the samples: process, architecture, and automation."
source: https://thenameisdmitry.github.io/KBDZ/docs/portfolio/How-I-Work
section: "How I Work"
---

# How I Work

## Introduction

**The documentation samples** in this portfolio come from a documentation system that I designed and ran at Hazeltree from 2018 to 2025. I led a team of three technical writers, including myself, and hired the other two writers (see [Rebuilding the Documentation Team](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/team-rebuild)). This page describes that system: its principles, information architecture, publishing pipeline, release workflow, and quality loop. Good documentation is the result of an operating process that the whole team follows.

## Principles

The work is based on three principles:

1. **Documentation starts where users get stuck**: I came to technical writing after five years in support and implementation. For this reason, every guide starts from a real problem: a recurring ticket, a stalled onboarding, or a misused feature.
2. **Documentation is a product**: it has users, a roadmap, a backlog, releases, and success metrics. The work is prioritized by user impact, delivered on schedule, and measured by results.
3. **Repeated work is automated**: if a documentation task is performed twice, it is a candidate for automation.

## Information Architecture

The Hazeltree knowledge base grew to **200+ guides across 18 product modules** and remained easy to navigate, because the architecture was defined before the content. It is based on the following rules:

- **One structure for all modules**: every module follows the same pattern (overview, setup, workflows, reference, and troubleshooting). As a result, users who learn one module can navigate any other.
- **Single source of truth**: shared content (glossary terms, common procedures, and screenshots of shared interface elements) is stored in one place and reused in every guide that needs it. This approach increased content reuse by **about 80%** and turned global updates into a change of one file.
- **Layered depth**: each guide can be read at three levels: the headings, the workflow, or the reference tables. Therefore, the same document serves both a new user and an expert.

## Docs-as-Code Pipeline

The documentation is written in MadCap Flare. The Flare project is stored in TFS (Team Foundation Server) and follows the same process as code:

1. **Drafting**: the writer creates the first draft in Markdown, which is quick to write and easy to edit.
2. **Authoring**: the writer moves the draft into the Flare project, in a separate branch. Shared content is reused through Flare snippets and variables.
3. **Review**: a peer review checks language and standards, and a subject matter expert (SME) review checks technical accuracy. Both reviews take place in the pull request, with tracked comments.
4. **Merge and publishing**: every change goes through the same pipeline, without manual uploads or "final\_v2" files.

This process provides the team with a full change history, simple rollbacks, parallel work on the same set of documents, and a review record for every change.

## Release Workflow

Documentation is released together with the product. Over my time at Hazeltree, the team shipped documentation for **60+ releases**. The workflow includes the following steps:

- **Planning**: documentation work is scoped during feature planning, before the code freeze. I took part in planning sessions with Product and Engineering, which also allowed me to report UX and naming issues before they were released.
- **Release content**: each release includes updated guides, API reference updates, and release notes linked to the relevant documentation (see the [Release Notes sample](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/releasenotes)).
- **Release notes automation**: before AI tools became part of the workflow, I wrote a Python script that collects the structured input for the release notes from the task tracker (see [Code Samples](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/code-samples)). Later, AI assistance was added to the process: the draft is prepared with AI and reviewed by a writer. According to the Jira productivity reports, this approach **roughly doubled delivery efficiency**, because the writers could spend more of their time on the guides.

## Quality Loop

Documentation quality is maintained through two mechanisms:

- **Support tickets as the feedback channel**: recurring questions become documentation tasks, and documentation fixes are tracked against the ticket volume. Over time, self-service documentation reduced the support workload by **about 30%**, according to the Jira support reports.
- **Written standards**: a living style guide covers terminology, screenshot conventions, and structure templates. These standards make reviews fast and keep the knowledge base consistent across writers.
