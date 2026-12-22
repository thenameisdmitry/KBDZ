---
title: "Data Hub: Interactive Pipeline Simulator"
description: "An interactive artifact that shows how I document a modern data platform: per-node documentation, schema contracts, and metric governance for a Snowflake, dbt, Airflow, and Metabase pipeline."
source: https://thenameisdmitry.github.io/KBDZ/docs/portfolio/dz-pipeline-simulator
section: "Documentation"
---

# Data Hub: Interactive Pipeline Simulator

## Introduction

**DZ Data Hub** is a fictional data platform: Snowflake as the warehouse, dbt for transformations, Airflow for orchestration, and Metabase for consumption. This page demonstrates my ability as a technical writer to build mock-ups and realistic workflow presentations, with every layer of the platform explained in detail.

[Open the simulator →](https://thenameisdmitry.github.io/KBDZ/pipeline-simulator)

## Simulator Overview

The simulator traces five billing events through one pipeline: a raw landing table, a dbt staging model, a conformed dimension, a fact table, and a governed business metric (Trial-to-Paid Conversion Rate). To watch one execution step by step, click **Run**. To read the documentation of a node, click the node in the DAG.

> **NOTE.**
>
> The sample data is imperfect on purpose. The raw layer contains a duplicate event, an event type with inconsistent casing, and an internal test account: the three most common data-quality problems in event pipelines. The documentation explains where each problem is handled, why it is handled at that layer and nowhere else, and which contract each layer guarantees to the next one.

## Documentation Model

Every node has three layers of documentation, each written for a different reader:

1. **Overview**: the purpose, ownership, grain, schedule, and freshness guarantees, described in plain language.
2. **Schema**: the contract. Column-level descriptions state what can be assumed about each field (uniqueness, casing, and time zone) and what cannot.
3. **Code**: the commented source code. The comments record the design intent.

Documentation kept in one long narrative document becomes outdated, while documentation attached to the object it describes is updated together with the development cycle. The simulator shows this structure in practice.

## Metric Governance

The final node treats a business metric as a documented and versioned object. Its page contains the following elements:

- **Canonical definition**: the single agreed definition of the metric.
- **Ownership**: separate business and technical owners.
- **Caveats**: the 30-day conversion window makes the latest month incomplete, and account attributes reflect the current state (SCD Type 1).
- **Change log**: a record that the conversion window was unified across dashboards in version 1.2.

All conventions used in the metric (the `acc_9xx` test-account range, the naming, and the conversion window) are consistent with the upstream nodes. This consistency is the main purpose of the documentation model.

## Technical Implementation

The simulator is a single self-contained React component. It includes an SVG DAG with an animated execution run, a documentation panel with tabs, a stage-by-stage data preview, and a small custom syntax highlighter. The simulator respects the `prefers-reduced-motion` setting and runs entirely in the browser. The IDE-style dark theme is used on purpose, so that the simulator looks and behaves like a working engineering tool.
