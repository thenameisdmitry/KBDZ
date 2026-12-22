---
title: "Case 1: Algorithmic Reconciliation Guide"
description: "A knowledge base article about the self-learning engine of Reconciliation Manager that reconciles Security entities across data sources with Fuzzy logic."
source: https://thenameisdmitry.github.io/KBDZ/docs/portfolio/Case-1-Algo-Recon
section: "Documentation"
---

# Case 1: Algorithmic Reconciliation Guide

- **Format:** Knowledge base article examining the Algorithmic Reconciliation process at the core of the Reconciliation Manager module.
- **Target Readers:** Quantitative analysts, financial data engineers, portfolio risk managers, and fund accountants.
- **Description:** Original internal research and analysis of a company-developed self-learning engine algorithm, demonstrating how it reconciles Security entities across multiple data sources using Fuzzy logic.
- **Business Impact:** Used by hedge funds and banking accounting systems for daily reference data accuracy. Critical for collateral management, loan positions, cashflows, and projected portfolios. Contributed to a **70% increase in module sales**.

**My decisions**

**Starting point.** No documentation existed for the Algorithmic Recon engine. I researched the engine and wrote this guide from scratch, on my own.

1. **Principle before screens.** The guide explains the engine in five steps before it describes the screens. Users accept the mappings of an automated engine only when they understand how the engine found them.
2. **Terms where they appear.** Seven terms are defined in the place where the reader first meets them, because quantitative analysts and fund accountants come to the guide with different backgrounds.
3. **A worked example with real values.** The Pair Similarity step is calculated for real candidates, such as GLTUK2022, so the reader can check the logic of the engine on their own.

## Introduction

**Reconciliation Manager** is an administrative dashboard that helps confirm portfolio elements against counterparties and accounting systems. It enables clients to manage portfolio figures and ensure accurate reconciliation to mitigate operational risks and errors.

Reconciliation Manager offers two data reconciliation solutions: _Classic_ and _Algorithmic_. This Guide provides user instructions and explains the working principles of **Algorithmic Recon**.

TermAlgorithmic Recon

A data reconciliation engine based on **Fuzzy logic**. The Algorithmic Recon engine is a machine-learning background process that uses a special algorithm to calculate certainty and identify the best entity match based on reconciliation history.

TermFuzzy logic

A form of many-valued logic in which the truth value of a statement is a number between 0 (completely false) and 1 (completely true). Fuzzy logic extends Boolean logic, which has only these two values, to partial truth: a statement can be, for example, 0.8 true. Fuzzy logic is used in many fields, such as control systems and artificial intelligence. In the Algorithmic Recon, it is used to evaluate how closely the records from different sources match.

Security Recon runs in two phases: _ID-Based Recon_ and _Algorithmic Recon_. ID-Based Recon runs first and processes only _Listed Securities_ and _Equity Swaps_. Algorithmic Recon runs second and covers all Securities, including those not matched during the first phase. This document describes the second phase: Algorithmic Recon.

![Algo screenshot 1](data:image/png;base64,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)

- [Security Analysis](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/Case-1-Algo-Recon#algorithmic-security-analysis): retains Securities with Strong, Weak, Potential, and Ambiguous map types assigned as a result of Security Algorithmic Recon.
- [Not Mapped Securities](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/Case-1-Algo-Recon#not-mapped-securities): contains Securities not included in any Positions’ search spaces for the Algorithmic reconciliation process.
- [Reinforcement Learning](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/Case-1-Algo-Recon#reinforcement-learning): contains and analyzes Algorithmic Recon data in a matrix table.
- [Rejected Mappings](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/Case-1-Algo-Recon#rejected-mappings): contains Security mappings from the Weak certainty group that users rejected on the Security Analysis screen.

> **INFORMATION.**
>
> The _Security Mappings_ screen in the ID-Based Security Recon toolbox is also considered part of Algorithmic Recon because it aggregates all extracted Securities mapped to system Securities (using both _ID-Based_ and _Algorithmic_ methods).

### Security Algorithmic Recon: Principle of Work

**Security Algorithmic Recon**, built on _Fuzzy logic_, follows a working principle different from Classic Security Recon. Security entities are extracted from the _HUB\_POSN_ and _HUB\_MRGD_ files (which contain Position records). The matching algorithm consists of the following steps:

![Algorithmic Recon - 5 steps](https://thenameisdmitry.github.io/KBDZ/img/case-1-algo-recon/graph.png) · · · ·

#### Step 1: Search space formation

The search space is formed for Positions on the left side (House-side entities) and on the right side (Counterparty feed files).

When Positions are extracted from the **HUB\_POSN** and **HUB\_MRGD** feed files, a search space is created for each right-side Position (Counterparty feed file). The search space is a pool of possible matches selected by the parameters _Account_, _Direction_, and _Settlement Date_. A Cartesian join method is used for this step. Click on the image below to expand it:

![Algo screenshot 3](https://thenameisdmitry.github.io/KBDZ/img/case-1-algo-recon/image006.png)

Positions A, B, and C are candidates for collation on the House side because their basic parameters match. This forms the search space for Fuzzy logic reconciliation. The Algorithmic Recon Fuzzy engine then determines which candidate is the correct match.

Positions with expired Securities (past their Maturity or Expiry date) do not participate in reconciliation and are excluded from the search space in the first step of the algorithm.

> **INFORMATION.**
>
> It is common for a House Position to be split into several Positions for business or planning purposes (for example, by Position strategy). In that case, multiple House Positions may be matched to a single Counterparty Position (for example, in bank reports). The matching routine proceeds in the same way as regular one-to-one matching.

#### Step 2: Pair Similarity calculation

Pair Similarity calculation is performed for Positions within the search space, using three Predicates for a specific group of fields and the selected Strategy.

To determine the correct candidate, the Algorithmic Recon engine calculates the _Pair Similarity_ value. This value is assembled from three _Predicates_ computed for each candidate.

TermPredicate

A calculated variable that represents the matching strength of Position and Security entities and is used to compute the _Pair Similarity_ value. Predicates are based on the matching fields of reconciled right-side and left-side Position items. Algorithmic Recon uses three Predicates: Position required fields (_Quantity_ and _Market Value Local_), Security description fields (_ISIN, CUSIP, Underlying Security, Issuer, Description, etc._), and Position additional fields (_Market Value Book, Price Local, FX Rate, Daily Accrual Basis, etc._).

Position required fields have the highest weight at 0.4, Security description fields have a weight of 0.35, and Position additional fields have the lowest weight at 0.25. Together, the three Predicates sum to a total weight of 1.

Therefore, the algorithm scans the fields of the Counterparty Position and House Position candidates, starting with the most important fields: _Quantity_ and _Market Value Local_, which form the first Predicate target group (Position required fields).

Values may be missing on one side of the comparison. For example, the House Position may have the ISIN field populated while the Counterparty file does not (or vice versa). In these cases, the Fuzzy engine applies the **Recon Missing Values Strategy**.

TermRecon Missing Values Strategy

A two-way method used during field collation when compared Positions lack a value on one side but have it on the other. When the Recon Strategy is set to _Optimistic_, the system assumes the missing value matches the value on the opposite side, which adds points to the computed Predicate. When the Recon Strategy is set to _Pessimistic_, the system assumes the missing value does not match the value on the opposite side, which subtracts points from the Predicate.

> **INFORMATION.**
>
> When both sides lack data in the compared field, the Recon Strategy is not applied and does not affect the Predicate result.

Click the image below to see the complete Algorithmic reconciliation workflow schema:

![Algorithmic Recon Schema](https://thenameisdmitry.github.io/KBDZ/img/case-1-algo-recon/image009.png)

---

> **CRITICAL FAILURE IN FIELDS COMPARISON.**
>
> The second Predicate, Security description fields, includes fields that compare the Securities attributes of Positions on opposite sides. These fields are grouped into two sets: _Required_ and _Sufficient_.
>
> - **Required** is a group of highly critical values (_Security Type, Currency Code, Effective Date, Strike Price, Underlying SEDOL, Underlying CUSIP, Underlying ISIN_). If values in these fields do not match, the Predicate’s weight decreases sharply, which reduces the chance of a match. If they do match, the weight increases slightly.
> - **Sufficient** is a group of values with lower criticality (_SEDOL, CUSIP, ISIN, Ticket, RIC,_ and _Security Code_). These fields may legitimately differ for the same Security. For Sufficient fields, a match drives a sharp increase in weight, while a discrepancy causes a sharp decrease.

---

When all three Predicates are calculated, the Pair Similarity value is assembled for each candidate. Pair Similarity ranges from zero to one hundred, where zero indicates a complete mismatch across all Position and Security fields and one hundred indicates a perfect match across all fields.

In general, each mismatch subtracts points from the Predicate. It is unlikely that all Predicates will achieve the full combined weight of 1. As a result, Pair Similarity works like a competition: the highest-scoring candidate is selected to match with the House Security.

See the example below.

The incoming Broker Report from the HUB\_POSN file contains thousands of records, and each one undergoes the Algorithmic Recon procedure. Here is an example of a single record retrieved from HUB\_POSN to find its match among the entities on the company side:

![Algo screenshot 4](https://thenameisdmitry.github.io/KBDZ/assets/images/image008-481769e1af726fb0a5b3f7600f1e9ad1.png)

Based on the search space formed using the Position parameters (Account, Direction, and Settlement Date), there are four candidates for the right-side Security with the appropriate Security Map Type. Pair Similarity is then calculated for each candidate:

1. **GLTUK2022**: has only one matching _Security Description field_. Pair Similarity is computed as 13% probability.
2. **GLTUK-RA**: has three matching fields, one of which adds points to the _Position required fields_ Predicate. In addition, the critical values in the second _Security description field_ Predicate match. Pair Similarity is computed at 76% probability.
3. **GL-T-UK22**: also has three matching fields, but none align with the highest-weighted Predicate. Pair Similarity is computed at 59% probability.
4. **GTU**: this candidate has the lowest Pair Similarity at 0 percent probability, since no fields match on the right side.

In this reconciliation round, **GLTUK-RA** scores the highest Pair Similarity and is therefore mapped to the right-side Security. However, whether the mapping is automatically approved, requires user approval, or is classified as a potential map is determined in the third step of the reconciliation process.

#### Step 3: Best Pair selection

Based on the calculated Pair Similarity value, the system selects the best Securities for mapping.

Position matching based on the highest Pair Similarity leads to a key step in Security Recon: matching Securities within Positions. Securities inherit the Pair Similarity score of their Positions. This Security Pair Similarity determines the mapping strength applied in step 4.

The Pair Similarity for Positions (and for Position Securities) is calculated using the engine logic described in Step 2.

#### Step 4: Mapping Strength

The system determines the mapping strength for the best Pair Similarity scorer, based on the Confidence Level and Distance.

After the engine identifies the winner of the matching contest, it determines the mapping strength. There are four possible mapping strengths:

- **Strong**: high accuracy, mapping is created automatically.
- **Weak**: decent accuracy, mapping is created but requires the user’s approval.
- **Potential**: low accuracy, mapping is automatically added to the Candidates list and can be reviewed; mappings can then be created manually.
- **Ambiguous**: undecided mapping, since the Pair Similarity of matching candidates is identical; in this case, the mapping conflict must be resolved manually by a user.

The engine determines the mapping strength based on two parameters (_Confidence Level_ and _Distance_) and their ratio within the _Reinforcement Learning_ matrix.

TermConfidence Level

Mapping certainty value. This value is taken directly from the calculated Pair Similarity of the reconciliation winner. The higher the Confidence Level, the stronger the mapping.

TermDistance

Difference between the Pair Similarities of the reconciliation winner and the second-place candidate. The greater the difference between the winner and the closest competitor, the higher the certainty of the mapping.

If there is only one candidate in the search space, the Distance equals the Confidence Level.

**Confidence Level** and **Distance** form the axes of the Reinforcement Learning matrix table. The matrix table is available on the [Reinforcement Learning screen](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/Case-1-Algo-Recon#reinforcement-learning).

TermReinforcement Learning matrix table

A dynamic, self-modifying table. Columns represent Confidence Level ranges and rows represent Distance ranges. The system calculates these ranges from the full set of Algorithmic mappings: the more mappings that exist across different Confidence Levels and Distances, the narrower each range becomes.

> **IMPORTANT.**
>
> The position of a new mapping on the matrix table determines its strength: landing in a green cell defines a _Strong_ mapping, landing in a yellow cell defines a _Weak_ mapping, and landing in a white cell grants a _Potential_ status.

Ambiguous mappings are not considered in the matrix table unless the mapping conflict is resolved manually by a user.

The Reinforcement matrix table is shown in the screenshot below. Click to expand:

![Image 10](https://thenameisdmitry.github.io/KBDZ/img/case-1-algo-recon/image010.png)

---

> **SELF-LEARNING MECHANISM OF THE ALGORITHMIC RECON ENGINE.**
>
> In an ideal situation, with equal proportions of reconciled data and no discrepancies or user corrections, the ratio of the Strong/Weak/Potential zones in the Reinforcement Learning matrix table would be approximately as follows:
>
> ![Image 11](https://thenameisdmitry.github.io/KBDZ/img/case-1-algo-recon/image011.png)
>
> Indeed, the smaller the difference in Pair Similarity between a low-Confidence Level winner and the second-place candidate, the higher the odds of an erroneous mapping. By contrast, the higher the Confidence Level and the larger the gap between Pair Similarities, the smaller the margin for error.
>
> In practice, mismappings occur across different Confidence Levels and Distances, so the strength ratio within the Reinforcement Learning matrix is constantly changing. For example, when a user finds an error in a Strong mapping and corrects it, the green Strong cell where the mapping landed is downgraded to Weak or Potential.
>
> As a result, the final decision on mapping strength depends on a self-learning mechanism that adapts dynamically to mapping history and user corrections. The more entities are mapped, the more mappings are confirmed, and the more errors are corrected manually, the smarter the Fuzzy engine becomes.

---

The Reinforcement Learning screen allows users to dive deep into mapping statistics, review mapping Pair Similarities and Predicates at different levels, and analyze mappings alongside the Fuzzy engine.

#### Step 5: Reconciliation results

The system populates the **Security Mappings**, **Security Analysis**, and **Not Mapped Securities** screens with the Algorithmic Recon results for every reconciled Security entity.

In the Algorithmic Recon final phase, the system populates the screen grids with reconciliation results. There are three resultant screens of Security Algorithmic Recon:

![algo-recon-image-12](data:image/png;base64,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)

- [**Security Mappings**](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/Case-1-Algo-Recon#security-mappings): an aggregation screen that shows all mappings and mapping suggestions in the system for a designated period.
- [**Security Analysis**](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/Case-1-Algo-Recon#algorithmic-security-analysis): an operational analysis screen that contains mapped and not-mapped Securities, and allows users to create, approve, reject, and break mappings.
- [**Not Mapped Securities**](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/Case-1-Algo-Recon#not-mapped-securities): an aggregation screen that contains only not-mapped Securities, allowing users to review and manually map entities that have no mappings.

Once the results are written to the system, users can begin reviewing Security mappings, approving Weak mappings, creating Potential mappings, and correcting errors.

---

> **ROLL-UP ACCOUNT IN SECURITY POSITIONS.**
>
> You can configure the system to check whether Security Positions have Accounts with assigned Roll-up Accounts. To activate this check during Algorithmic Recon, set the Company Preference **HubRecon - Aggregate Positions On Rollup Account** to _True_:
>
> ![algo-recon-image-13](https://thenameisdmitry.github.io/KBDZ/assets/images/image013-c2189ddfd53f434c016d0374e469ca8e.png)
>
> If activated, reconciled Security Positions will show Roll-up Accounts instead of the main Account on the resultant Security Analysis screen.
>
> **NOTE**: Activating this Company Preference also impacts the Classic Position Recon process in the same way.

---

## Algorithmic Security Analysis

**Algorithmic Security Analysis** is an operational screen that contains Securities with _Strong_, _Weak_, _Potential_, and _Ambiguous_ map types assigned by the Security Algorithmic Recon process.

The Algorithmic Security Analysis screen lets users manage Security mappings, approve or reject Weak mappings, edit Securities, and rerun an Algorithmic Recon reprocess. It also maintains a backlog and technical data for each Algorithmic Recon process.

![algo-recon-image-14](https://thenameisdmitry.github.io/KBDZ/assets/images/image014-e777a913abc06c43b5c2abf2c0d01ae0.png)

1. **Date selector**: specifies the date range for displaying Securities.
2. **Filter set**: filters Securities using two filter types (_Security Type_ and _Security Code_).
3. **Operation buttons**: the tools for managing Security mappings (_Reprocess, Details, Edit Security, Unmap Security, Create Mapping, Approve Mapping,_ and _Reject Mapping_).
4. **Context menu**: options for operating with an individual selected Security.
5. **Grid**: list of Securities within the time frame specified by the _Date selector_ (1).

### Operational buttons

The upper toolbar contains the buttons for managing Security mappings. A dimmed button means the action is unavailable for the selected Security. The available actions are described below.

#### Reprocess button

The **Reprocess** button opens the Run Algorithmic Reconciliation dialog, where you run the Security Algorithmic Recon. The Run Algorithmic Reconciliation screen is divided into three sections: _General, Tune Algorithm,_ and _Detail Settings_.

---

The **General** section sets the primary Security Algorithmic Recon parameters.

![algo-recon-image-15](https://thenameisdmitry.github.io/KBDZ/assets/images/image015-d2719f8fce1aef44fb3e5b59e5fe3722.png)

1. **Model Type**\*: type of Algorithmic Recon to reprocess (_Security_). This option is unavailable and is provided strictly for reference.
2. **Definition**: dropdown containing _Security Reconciliation_. Further Algorithmic Recon options will be added as the capability expands.
3. **Date**: select the date to re-run the Algorithmic Recon for.
4. **Override Company**: select the Company from the dropdown list to re-run the Algorithmic Recon for.
5. **Detail Mode**: check the box to enable the Detail Settings section at the bottom of the screen.
6. **Owner Definition**: check the box to re-run the Algorithmic Recon for all subsidiary Companies and the Owner company afterward. **NOTE:** If this checkbox is not selected, the Algorithmic Recon will be re-run only for the company selected in the _Override Company_ dropdown (4).
7. **Description**: brief information about the Algorithmic Recon.

---

The **Tune Algorithm** section defines the scope of the Security Algorithmic Recon.

![algo-recon-image-16](data:image/png;base64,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)

1. **Matching Strategy Type**: select the Recon Strategy for the re-run (Pessimistic or Optimistic). See [Principle of Work](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/Case-1-Algo-Recon#security-algorithmic-recon-principle-of-work) for details on the Recon Missing Values Strategy.
2. **Confidence Level**: set the Confidence Level lower threshold. When the Algorithmic Recon is launched in work mode, it rewrites Security entities above the threshold.

> **INFORMATION.**
>
> Algorithmic Recon reprocess can be launched in _working_ or _debug_ mode. Working mode creates mappings, just like the regularly scheduled Algorithmic Recon. Debug mode does not create mappings; instead, it retains the full set of extracted Security entities for Fuzzy learning purposes. The debug mode results are allocated in the Reinforcement Learning matrix.

The switch between working mode and debug mode is located in the Detail Settings section.

---

The **Detail Settings** section specifies the parameters for Detail Mode.

> **NOTE.**
>
> This section becomes available only when the _Detail Mode_ checkbox (5) in the _General_ section is selected.

![algo-recon-image-17](https://thenameisdmitry.github.io/KBDZ/assets/images/image017-2bff48a8f7654a3292dde961b21bbdc5.png)

1. **Detail Output Columns After Matching**\*: the set of columns saved for every compared pair in the reconciliation search space. This field is read-only. It is provided for reference and debugging, so that you can review Pair Similarity and Predicate values during manual analysis.
2. **Reinforcement Learning Enabled**: switch between working mode and debug mode. Check the box to launch Algorithmic Recon re-run in debug mode.

> **INFORMATION.**
>
> Each Algorithmic Recon run evaluates all possible Security pairs considered by the Algorithmic Security Recon Fuzzy engine. As a result, the best pairs are used to create Security mappings. The remaining candidates in the search space can be reviewed and analyzed on three levels. To review the search space with the calculated Predicates and Pair Similarities, use the Upper toolbar button _Details_.

---

#### Details button

The **Details** button opens a Mapping Details pop-up screen that shows the right-side Security (_Counterparty_), the mapped left-side Security (_House_) and the remaining candidates from the search space that were not mapped.

The Mapping Details screen allows users to review Security mappings across three levels and manually change the mapping if the Algorithmic choice was inaccurate.

The mapping and candidates are distributed across the following levels:

- **Level 3**: all possible mapping variations (in other words, the reconciliation search space).
- **Level 2**: best variations selected in all three Predicate groups.
- **Level 1**: the actual winner and the mapped Security.

![algo-recon-image-18](https://thenameisdmitry.github.io/KBDZ/assets/images/image018-f3dd582c3a7b64f8ce68fad2625ac30b.png)

1. **Their Security**: the right-side Counterparty Security and its basic parameters (_Security Code, Security Description, Security Type,_ and _Map Type_).
2. **Level section**: contains mapping candidates grouped into three levels. The number of candidates varies by Security (a Security can have multiple candidates in the Level 3 group or just one, depending on how the Algorithmic mapping performed in that case).
3. **Level Up/Level Down**: buttons that move you up or down through the levels to review the candidates.
4. **Grid**: contains the list of mapping candidates and shows their technical reconciliation background data (calculated _Similarities_ and _Predicates_ values).
5. **Context menu**: the actions you can run against the selected mapping.

---

> **CONTEXT MENU.**
>
> **Context menu** of the Mapping Details screen contains various options that depend on the mapping itself and its strength. Possible options are reviewed below.
>
> - **Unmap**: available for established _Strong_ mappings. Use it to break the Security mapping. When the mapping is broken, the Security is added to the _Not Mapped Securities_ grid.
>
> ![algo-recon-image-19](https://thenameisdmitry.github.io/KBDZ/assets/images/image019-f241b2ce557304fb85ba2f8cd04e0850.png)
>
> - **Change Mapping to this Security**: available for _Potential_ candidates that were not mapped to the Security. Use it to manually establish the mapping. The previous mapping is automatically broken.
>
> ![algo-recon-image-20](https://thenameisdmitry.github.io/KBDZ/assets/images/image020-4078c26f0e47ebabc952a288661c9deb.png)
>
> - **Approve or Reject Mapping**: available for established Weak mappings. Use it to approve or decline the mapping. Rejected mappings are added to _Rejected Mappings_.
>
> ![algo-recon-image-21](https://thenameisdmitry.github.io/KBDZ/assets/images/image021-ec878df64b37b359bc7a6e35320e1aee.png)

---

> **INFORMATION.**
>
> Using the _Level Up_ and _Level Down_ buttons, users can jump between groups to review the Similarity parameters and each Predicate that constitute the Pair Similarity value. The Level grid provides full technical details for every mapping candidate in the search space. You can select the required columns in the Column Chooser:
>
> ![algo-recon-image-22](https://thenameisdmitry.github.io/KBDZ/assets/images/image022-b745b18803f2a718414f0bfdc569ec48.png)

By default, only the most important Predicates are stored in the database and are visible on the Mapping Details screen. However, if the Algorithmic Recon is re-run in debug mode, additional values will populate the Level grid.

> **Important.**
>
> The search group candidates are not stored in the database permanently because this would add load to the servers and slow down the application. The entities are cleaned up one month after the reconciliation process. When the entities are purged, the Level grid displays the message:
>
> ![algo-recon-image-23](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAa4AAAAbCAIAAACr5/y/AAAAAXNSR0IArs4c6QAADFtJREFUeF7t3FmvFcUWB/CLoCiDjA4IKoIogiOKEsQQUcEQIDE8cAkvfBG/y40S1BcjJESMqEQxggOgooA4IQrihAOCIsr9eddNp9PT7nPYZ7uN1U/7VFet4b/GqmoY9uuvv/4rPQmBhEBC4J+NwAX/bPWT9gmBhEBC4E8EUipMfpAQSAgkBFIqTD6QEEgIJARSV5h8ICGQEEgIpA1y8oGEQEIgITDAs8IPPvhg06ZNXblx7iKpPjHjX6jRrl27nn/++SHFoQcs2sj/448/Pv3001988UWbyV2fM1AQfv/99x07djz22GOPP/74Z599VifPX+g5LSH68MMPv/vuu5aTh24a6x88eBCq7VkMCNvitQl+Tz311H9KDz9oL0FXZnIjmnSFVCLSJwgMwqb79u3rve91Ba7Dhw9//fXXjzzyyLp166655przoTkI3MrsBkfkzJkz+/fvP3LkyPnI35W1x48f5wy//PJLV6iViRRT4aWXXrpmzZr169evXbt2woQJCxcu9Ntzzz33DJEElWT1nidOnOglx8RrqBEYhE3/+OMPATDUgg0RfXlwzJgxY8eOveCC8/pOYxC4lTUaNJGLLrpo5cqVt9122xCh1J7srFmzVq9ePXr06PZLBjRzWN2G1/jWrVtvuummG264ISjq0d5///0pU6YcOnTo7NmzzHzvvff60yuTd+7cqQzy3SuvvFIClVILclj+5ptvKjLjxo1TJI8ePbp06dKRI0fa77z++us//PCD+bF2+PDhL774olQ4YsQIbnTjjTfecccdmO7du/fnn382cu211y5YsMDajIVygTuCF1544U8//fTcc88htWjRIhPsTfCNV2UhSf7CCy/Mnj3bLoBI9JX0P/30U0tOnjzJD26//fY5c+YUdNE7v/baa6KUvgrGQw899PnnnyueDz/8MKnq0ChrCiWkXnrpJQK8++67OBISO/oGR4DTGmjQvuuuu6ZPn24QU4NesQI1EQELGfJCQjuTxzjWeqsHH3yQePS97rrrTIBwnYJ1LEi7bds2EE2dOjXsnneSSmlDKhKWbZqHsew2tH7llVcYZdiwYTyBp4EFdyB8/PHHZaw6Wq3SLg34t8GZahlfQvLVefPmWUhyLuGHCbAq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)

---

#### Edit Security button

**Edit Security** button opens the Security Editor (_Reference Data Security Master tool_). It is used to edit Security instruments and manage their mapping lists:

![algo-recon-image-24](https://thenameisdmitry.github.io/KBDZ/assets/images/image024-675133360218ee4c6924f5930e9bb546.png)

1. **Basic Security information**: displays the _Security Code, Security Description,_ and _Type_.
2. **Tab bar**: an operational ribbon with Security tabs. The tabs may vary depending on the Security type.
3. **General section**: contains the primary Security parameters.
4. **Identifiers**: contains Security identifier parameters.
5. **Issuer**: contains Security issuer parameters.
6. **Save and Close/Save/Cancel**: use these buttons to save your changes or discard them.

---

> **SECURITY MAPPINGS.**
>
> **Mappings tab** displays all mappings assigned to the Security, including those created by Classic and Algorithmic Recons, the Reference Data Job, and manual mapping.
>
> ![algo-recon-image-25](https://thenameisdmitry.github.io/KBDZ/assets/images/image025-5951589766a1d341119f8d2acfda3c28.png)
>
> Each accounting and banking system may label the same Security differently. For example, the client’s accounting system may store it as _MSFT_, while a bank system stores it as _MSFT US_ (based on BBG ID). Another bank may report it as _MSFT.O_, and another counterparty may label it as _MSFT SHS_. As a result, House Securities typically have multiple mappings.
>
> You can create manual mappings directly in the Mappings grid:
>
> ![algo-recon-image-26](https://thenameisdmitry.github.io/KBDZ/assets/images/image026-c33742cb8388034b639a247926a293bd.png)

---

#### Unmap Security button

**Unmap Security** button breaks an existing active mapping. When an Algorithmic active mapping is broken (it can be _Strong, Weak_ or _Potential_), the mapping is considered erroneous. When this happens, the mapping’s initial parameters (_Security Id Left + Security Code Right + Security Map Type Right_) are added to the blacklist and will no longer appear in the Algorithmic Recon search space. Unmapping also adjusts the matrix table on the Reinforcement Learning screen. Before breaking a mapping, users must confirm the action in the pop-up window:

![algo-recon-image-27](data:image/png;base64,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)

> **NOTE.**
>
> If a mapping is broken by mistake and later restored, the statistics revert as if the break never happened, returning to the status quo.

---

#### Create Mapping button

**Create Mapping** allows you to create a mapping manually. It opens the _Mapping Details_ screen with the candidates selected for the Security’s mapping search space.

When you create a manual mapping, the system updates mapping statistics and adjusts the Reinforcement Learning matrix table accordingly. If you try to create a mapping for a Security that is already mapped, the following warning appears:

![algo-recon-image-28](data:image/png;base64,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)

---

#### Approve Mapping/Reject Mapping buttons

**Approve Mapping** and **Reject Mapping** buttons are used for Securities with a _Weak_ or _Potential_ Algorithmic Map Type. A Weak mapping has a decent Confidence Level, but it is not high enough to qualify as _Strong_; therefore, it requires approval from an authorized user.

> **NOTE.**
>
> When a mapping is rejected, it is automatically added to the Rejected Mappings list (available on the screen of the same name). A rejected mapping severely impacts the algorithmic reconciliation routine.

---

### Grid

The **Algorithmic Security Analysis grid** contains Algorithmic Security mappings’ parameters. The primary columns of the grid are:

![algo-recon-image-29](https://thenameisdmitry.github.io/KBDZ/assets/images/image029-8b139e4b0eaf60866722ae002ffa9a27.png)

- **Algorithmic Map Type**: indicates mapping certainty (_Strong, Weak, Potential, Ambiguous_).
- **Is Active**: indicates whether the mapping is active (applies to the Security).
- **Is Approve Required**: indicates whether the mapping requires approval.
- **Has Ambiguity Mappings**: indicates whether the Security has ambiguous mappings.

You can filter entities in the grid by selecting a Strength value in the _Algorithmic Map Type_ column.

![algo-recon-image-30](https://thenameisdmitry.github.io/KBDZ/assets/images/image030-642d485742a61bea1d3308a6cdaf7b3c.png)

> **NOTE.**
>
> Securities in the grid are color-coded so users can quickly review their status. The color codes are:
>
> ![algo-recon-image-31](data:image/png;base64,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)
>
> 1. **Not mapped Security**: the available action is _Create mapping_.
> 2. **Mapped Security**: the available action is _Unmap Security_.
> 3. **Security needs approval**: the available actions are _Approve mapping_ and _Reject mapping_.

---

## Security Mappings

**Security Mappings** is the primary Security Recon screen. It aggregates all Security mappings and mapping suggestions that persist in the system (created by both _Classic_ and _Algorithmic_ recon, Reference Data Job, Hub Client, or established manually by users).

![algo-recon-image-32](https://thenameisdmitry.github.io/KBDZ/assets/images/image032-cc934a8619862395e74405fec32eda11.png)

1. **Date selector**: specifies the time range for displaying Security mappings.
2. **Show Mappings**: selects the mapping status used to filter Security mappings in the grid (_All, Active, Approve Required, Ambiguous, Potential_).
3. **Operational buttons**: actions that can be executed against mappings in the grid.
4. **Grid**: lists all Security mappings for the selected time period.
5. **Context menu**: actions available for the selected item in the grid.

> **INFORMATION.**
>
> The _Approve Required, Ambiguous,_ and _Potential_ statuses refer to mappings established via Algorithmic Recon. Each status implies a possible action against the Security. As a result, the Mapping Details screen and its available tools vary by status. See the examples below.

#### Mapping statuses (Approve Required, Ambiguous, Potential)

**Approve Required** mapping status implies the following Mapping Details screen and available options:

![algo-recon-image-33](https://thenameisdmitry.github.io/KBDZ/assets/images/image033-e11549c020f1bf093cff687a3b56032c.png)

1. **Their Security**: the right-side Security (delivered from the Counterparty source) with basic parameters.
2. **Candidates**: list of House Securities that make up the candidate list.
3. **Context menu for the main candidate**: allows users to _Approve_ or _Reject_ the mapping. The main candidate is highlighted in yellow.
4. **Context menu for other candidates**: allows users to map the right-side Security to a different candidate. If this happens, the main candidate is automatically rejected, and the suggested mapping moves to the _Rejected Mappings._
5. **Search Notes**: text block containing brief logs about the suggested mapping search and results. If Search Notes are blank, it means the system purged the logs after one month.
6. **Advanced View**: select to switch to the Levels grid and review the mapping’s technical details.

> **INFORMATION.**
>
> The _Advanced View_ button takes users to the Level grid with the full candidate list and technical reconciliation parameters (Predicate variables and Pair Similarities). The Levels grid supports the same actions (_Approve, Reject,_ and _Map to this Security_).

---

**Ambiguous** mapping status implies the following Mapping Details screen and available options:

![algo-recon-image-34](https://thenameisdmitry.github.io/KBDZ/assets/images/image034-580305edb77a66396b36ed67e4ba6851.png)

1. **Their Security**: the right-side Security (delivered from the Counterparty source), with basic parameters.
2. **Levels**: list of candidates grouped by algorithmic mapping level.
3. **Context menu for all candidates**: allows you to create a mapping to the selected Security. Other mapping candidates remain on lower levels and are not rejected.
4. **Pair Similarity of the candidates**: calculated Pair Similarities for the candidates.

> **INFORMATION.**
>
> Ambiguous status is assigned when the Confidence Level is identical for two or more candidates. In this case, the algorithm cannot determine the correct mapping and delegates the decision to the user. Once the correct candidate is identified, it can be mapped manually.

---

**Potential** mapping status implies the following Mapping Details screen and available options:

![algo-recon-image-35](https://thenameisdmitry.github.io/KBDZ/assets/images/image035-8f8c25188159b4085d05dd1b4c8affe9.png)

1. **Their Security**: right-side Security (delivered from the Counterparty source) with basic parameters.
2. **Levels**: list of candidates grouped by algorithmic mapping level.
3. **Context menu for all candidates:** allows you to create a mapping to the selected Security. Other candidates remain on the lower levels but are not rejected.

> **INFORMATION.**
>
> Potential mapping status is assigned to a Security when the combination of Confidence Level and Distance places the mapping in the gray zone of the Reinforcement Learning matrix table. This means the candidate list is formed, but the top-scoring candidate is not strong enough to be mapped automatically.

Potential mappings can be rejected (unmapped). In this case, the mapping is considered erroneous. When this happens, the mapping’s initial parameters _Security Id Left + Security Code Right + Security Map Type Right_ are added to the blacklist and will never enter the Algorithmic Recon search space.

![algo-recon-image-36](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAxcAAACHCAYAAABkrqTiAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAABtISURBVHhe7d3bryTFfcBxnvwH5CF35fKchzysFClSpCgvkfIQRVGUByuyEikKD4ssJJxYwYkUOXEu4whHhJgEDIZF2MGBnDgOiRViAwtewDHHxiDDehccA+YsmMULC8teWOj0r7qr61dVv6qZnulzm/Md6aOd6Ut11a+reup3pmf2ivdddWUDAAAAAKsiuQAAAAAwCZILAAAAAJMguQAAAAAwCZILAAAAAJMguQAAAAAwCZILAAAAAJMguQAAAAAwCZILAAAAAJMguQAAAAAwCZILAAAAAJMoJhff2nqpOfn9V5qf++ifRsu/fPyZ5tLly83H7/titPz9t9zUvPbWW80XnnwiWr5dpF4PnTzR/MvjXzPXAwAAANhZxeRCJu1vnH+7+f07bhuW/eLsL5v/O326kYckGXr7j/3Xvc25ixebT3zpvmj5dvmVT3zc1eXoiW+b6wEAAADsrGJyYSULV3/us80Pzp1rnn31+25iL8mGXyefWMgnF/IJhl8GAAAA4OAoJhe/+Y//0Lxy9mxz39PfGpbd9shXXAJxx2OPNK+//bZLNmT5D13zwew2qiOPHnPbvvfee448//N7vzCUJcnLq2++2Xzons81X3/hebeNT1ie3tpqHvj28ebzT3zDJTjykH8/+7+PuWPJ/r96/XXN986cGT5B8a9lm4dPnmguvvOO20+Soevv/9JwXNn/1mMPN29euODW+4ccX5Imvx0AAACAcapf6H7qpe9FCYMkAZJE/M6nb3bJwl1f+6pb7hMR/X2LW77yUHP7I8fcpP+3b76xeeblU83LZ99ofv2T17v1klxIgvLimR80j33nueaqf76z+Y0bb3DrJLl4593L7lhX3nnE7SNln790afiuRym5kG2OPXfS1fH9t97knp89f7754F2fGY4rr29++KhLNKR8qZckJLIeAAAAwHKqyYV878Lf6uQTCFkmk/Jv9ImGPP/ovf/uJux/9cX/NMsRsk62kW3ltUzy5dOFx5//7vBphCfJhXzi8IHbbhmW/doNf9dsvf56lkykr7/72unml/72r4f9/uDO292nFJ8+9rB7LZ/EyHayvd9GykiXAQAAABinmlxIIvDWxQvuexeSDJx5+1xz7b/d49b5W6Qk8dBJSFqG5z8xkH/969IXwCW5kE86dNJRSibS13I7ld9H/N6RW91xfXJhJRKyTD5BkS+J+2UAAAAAxqkmF/p2J6En5fJ9C7mtSZIDuX1KJwM/+ycfdt9rkE8aLvTffZCHfFKhkwudbGiSXAi9bNHkwr/20uRCbquShOm6//lv9/q3/umTzUuvn2n+48lvRvsBAAAAGKeaXAhJHGSiL9+9eOS5Z4fl/mdpZZkkEfr7FnLrkdyKdNNDDzY//xd/5palycRuJReSAN3z9ceby+++OyQ8Ul9fTwAAAADLmZtcyC1PcjuUfAfixqMPROtkIi+/+CTrfJIgtxbJLUZpciCJxtuXLu56ciHbSVIkvyqltwMAAACwmrnJhXzHQpKC9D/UE3KLkfxv3en3LeRXpSQh+cjn/7X55etmLrGQ/eUWqd1OLuS1JEM3PPDlaDsAAAAAq5mbXPjvXeifpE3X+V+N8st/9/ZbmxOvvDL8HxfynQb5joPcPrXbycUv/M3H3C9U6YfU8TunX3W/LKX3BQAAALC4ucnFOpEE5PjLp5onXnzB/b8akngI+XRGEiD5fom1HwAAAID5DlRyIZ+SyC1R/n8W1+QnbOW7GOlyAAAAAIs5UMmF/C/d8vO59z71TfdrV7JM/v3MVx9z/+cGP0cLAAAALO9AJRdCvvtx6o3X3fcs5CE/SSvfBbn54aPZ/xQOAAAAYHEHLrkAAAAAsD1ILgAAAABMguQCAAAAwCRILgAAAABMguQCAAAAwCRILgAAAABMguQCAAAAwCRILgAAAABMguQCAAAAwCRILgAAAABM4oqLFy82AAAAALAqkgsAAAAAkyC5AAAAADAJkgsAAAAAkyC5AAAAADAJkgsAAAAAkyC5AAAAADAJkgsAAAAAkyC5AAAAADAJkgsAAAAAkyC5AAAAADAJkgsAAAAAkyC5AAAAADCJenKxOWsOHToUHN5otqzt1tTm7FAz27TXpbY2Dsexmm2a2+0tW83GYVXnZest/WSB/bIYHZo1m8Z2NWPOyVK2NprDQz/fbGZRfVt6DGTt7uPplnX7Ht7YUutbUn4aK1mWHseMp5SZx0ziGo6Tn1MXr6hdZfuqH6fXp8H4fjXfFGPFPn+TUn0yH2/bPHYqFhu36Xg73GxsWdvtFX19rX7Qj+ls/I+SxiPYrfMYkzHhz1E/PsxrTB6n0nVmquu7vibG10dlwWsiOtv+3ou1Uk4u3MVxm98IK6Qjr3ZhXoRc9MpvYAsPJnlD37WLVL0NZXoibK0fYURyEZ1THbcF+9u2X+CiNxyJbVynqF8m7Y77bLtv+8abtUnK17GSMhY+f3l9hI5rcdws8ka6L/txZ9v7RTSR6uhYF+Mesc/fpFSfLE6qVrHk+8L889Ndj3Zr8iKxGn8tLIzxlou9rJsq/sm1Zm9Ik4uuzdkYbusuy4f6V64zq4xjfQ513y+Og0WuiRhs/zUW66ScXOzqRCPR1mUnOvXmLH6TWHQwLffGtE0WjNWkdZa+skBZ+UV+/GSrfk7aN7jZqn22rdPQFqN+uq3qudQra1s7fjbTOEfJRT5hrbPjFeJam6Dpdtn2Uj9Ox+I82//GZ5yrBft9YJ+/wYJjt6rtX7N5k6rJLD7etjZmc/q5xGbMWNhGKoZ13fncaOMcn7ewfLL4j+5rOyOM0358tOc5bnNY7utfu87M7yeL0X2/OA5ILkYhucAYldui5AJZ/mucdLT0I81ON8GJ1+VvqrqjyuCfbfr9ujeYYb1cVH1Zrdnd7evkgpB3+v6C5i9SchHRb1zDRSXUK2qPWjZrL55huSpDc+WndQiisufFKrvgxW3ZnMnz7tx09VSxHRGrPGaJvk2+rLgf+OP3x5EYqXaV2pte5KM3majdSVycLgblc5Lsk7Q7jU2ncD4H9X7r3/Cjdgz8vl29hn2knWabF5HXR+i4uroY2yykP+ej+3HSV9z+WdsW78fRcdpl92fxjcvqytP1lrKSc+snZy7+G1Ffift23I/CuvSY8XmNjp/Ew3Gx6No40+3zMUrHbnIOuvOq9nPq51n3i0x0vHiCHMey3zbrs3GcDh2+o7lD9/NoW7Wswp330vZJfdMxGerR7V9rg8Qlfb8ZYpWcu8Mb95f7ku+zaTv79Wn8o3qqNrixIJNvY91An4Ok7zmqDvPKi+oxlKn5cRkr9iXHj48wjt1yXy9d/z7GUf1rorb39U9eS1k63qXnEVe3djyqfhxt19ezW5f0gUHS3pbue/m5UOVI+W079PmQ/fRrXR+9XJ9Tad9so1BXd4xlrnctiXu/XI4n162FzxkOvLlf6B46tBrM6WDVr2X7uPOK+gCU/dPBm64PndpfxPzrvGyR7d9OSId6tYOme673lXLzOuo3O1dPFYdYGKSl2KSvzVi5C556o0ra6+oUtTdu/2Kx6uoatkvJdul+Yfu03q5OfVxq7ZXn4WIV9nF0u7M3k6T9xXPS1jOK3aq6dus6R+dLX3yzfuFj3T53b1Lqud9W9o/qq45ntkOVqaQx744n5ehzuKix/VjqZBxnpX4s25bWtbKyu/J0f07rO6x3san3bV1OeB3i4tnbpWW05Q917Y4V6hWPQ6mzLnNVUp6ub4i31GPxGETjMYq9bluyXSs9BwsZxlTlfKvXro3Z2Ku3oYtL3Gejurbb6nqn7QhlS9yknmnf7p7X2q/XSXlp3LLxn8S2FutaeWmd0tfLCzHQsZfy3fO0/mo8zT1+1uckIfD9Q8rpnuu2lJ5HsmuBHo/+3Pp16evyct1+dy7UuZS6DHFwx1f91HxtHTNvX9RfJNZ+v6yNUt+4fsPxoteyXXk/YJ65yYUXOnC4KETcgFluAFqDP12vO3U6sMwLx3Ax8xeftg79AIwHkK9XuEj5MtKB5wZqdIG0yX7h2Emc5sVKjqEvFK6MMMizOiXlLBqrvBwleyPQ+xr1jmJdam9el+gYut3J8XVd6+cknONhvecuuGnd9MXTkrc1qnfS7tp5kXq7tuv6Zue6V1puxb6l4xqT7SvneQ6ps25fFj9ZZ/QVJ2vDmH4s28btrPYBa5k+ful5L+7beTu7dbr++fku10+3Kz9/cmy/rX6ecv0uq1veF7RivzDOWTW+evsofm17oljW2zqKHKcfn+W2x31Kq7XBiku0rN02Wl/sP6GNYf8Qk/Q4UifdBr8uq6sVu+yclWNdLq/rt7oOTjZ+Zft8uygmGXUuhrrKsr5eWf0DF5fCuk5cttRDYuvaqM6HjnfpeSQ6l51hW6lvFgOrr+XnSsc/OxdyTN/W7PhpWfl51fUpt0/Fq9bG2nk2zlfer4CyhZOL0NFVxy1uM3+57qjW4E/Xx516RF3UYO7+oqTrop+rC2GvemGoGQb0ErHKLgZxGfkAj8tZNFayXfGCblxY4gtSUu9h+1p70/OcbBu1W9apC56qS/2ctHVLLqSrMdoqx/PLdJzcct32dF953a7fTOprvWFlfcAz6tOSmKTjx4tjPtJQj8p5NfqKk7UhLqPej2VbI+6uvHIM4vLCsigGRmyrfXtQ66/J8WWderMO9crLl2P79fr5FIrnfs7EIYtl2s+HdrftKcWy1C9GMM9fpNwva22wyouWtdum6+26qPPp46L21dvKcx0PvS6rq9UPjXgOZSTryuVVxvHKdNn98SQmvl5G/QfJWLL4tg6fYvdlpzGe9zxiHHfYtlbfSH6udPyzc6Fjkh0/LSu8lnqV+k/ePnUuam006j4w2p/3K6Bs8eRCOlvfSV1HL1wMpAPmA1k6sb6oyevQUfPBEXdka70sc/cZFuoh5EI0E35AtG04LLdHDYNGD678wlu9MFS4+PTbjY6VHEMPePc61Csf4PEFYvFYdecgP1d+Xfl8pfWW14u0N6ub6lPxRbA9XiVm5XMSx2J1eXlR+9ILsG6PVRdZLxNOtY8rL00woljEdKydpH/EpE+n/WVxrm5zz6u00zi+q9ey/dieBLmJhfpiaLzOaKfrG3K/sSrL1UNvK8cNr7P4Duzrg+/P0fHlOlMcV3l/8vvJc3u/5ZTLS89ZHgO9XxQTiV+tj8uydv2GjsdSVB2TvqPpPqrV2mDFJVqWjmth9aWk/e4Yqp66zLg+3bjU6/TYcm1Kx5pVp0Ksa+WZZU8iHh/uOHqcmfXvuG0L6wYu/nI7lK+7HE++B2DHu/Q8Ur0W6Oc1qp8Or8N+ci6iMlw7+rbK8+hcyL56PIXXtf7TxVrt595n+tfVNvZ9xYz9/HaZMQV65eTCdVC5WHq60/edUq0Pnbfr+MO6vuN2A8Avj79AaA3+aFD2AyQ6TjZoctmgSwaIHrxh+65+siyqg9AXBiVuWyu5eI+NVbR9W9aGuoBmdUraMC5WXTyGYxn7+OXx+Yn3c4mLikupvfl57trv1svxVNzSMvx+WfuTczLsl5yD5eTxifqT8Ybpju+WJeclW6+WZ2OtVax/0meiN4B0XeENQI5nlL90P076il8ebd+WNaYfp2PRbePipNsb5OWJPh463q6fVb7EWYyvLE+O7drd1S8+ftpv/H55n5B2WnHM2zJedj51uVGfS76smZ5PPb5d/Ixxmi4z+leni2/evnysRdukY0Sd06EOwh+30ob8OpQuC3UJy4y+lJ7PZFyVynT9oU2S/TrXd6IfqYj7iCNlR8fuWLGeV14Ur9YUfS0bH2psuNeq/lm/LPYVrYufPm+unEK8S88jUsfal52TPlSqZ9yeOT+O4I7Zn0d5HpWZ9Kfodbn/uPbJH031en0elrretZJrRNouM6ZAb8RtUXtNOhBRtp9iZU0+ONdTKr7Z7nXZm/F85pv7yDJGkfLTvlqYGO4lWZxWUO9f+3csTxkjbZVyrVhvVz2xN1XH23Zf74CCfZtcyIDa62/Ye8X+ilXyFzDBBXJSw33Lxrq9TCZNo5Iia6K/E8lFUn59sr03TDchleSh0r8kPvvxum31pYksH3s71iQXBwvJBfai/Zdc+I/qGDDz7ddYRR/Hdh/J8qnFweWSY+kHC09KZdIl/caY5O7Am61M7qL+uw8m06tPSMPtFes1sa30pYmMj3091iQXBwvJBfaifXxbFAAAAIC9hOQCAAAAwCRILgAAAABMguQCAAAAwCQqyUX6+8eCL9ZOafii6h6O7374pZtt434hRp0ffp0MAACgak5ykfxChvsVn+371YyDJpu4S3wX+GUH+TWQnZrw7+/kYs7PYo7Er7AAAADUjUsuWu6v7QftL7jtpL84qdzaaGZLTr7zibtMhrf704v2vM4qCUzS1nX65GJztlpsSS4AAADqRicX3a0iapKW/J8E+eSru70qWh799nK3fihD/eU+m9gWfrM5nvR1v0sev+7rm9zmEsput2nL3WjLyepRa1+pvLkx6aTtyxK3qJwQ83SSK6+H7aLEL4nt7P5irB2j3q6O7aRctzNqT6GOse6cDNup4xbrnsTWHTM7/3Ef7f5zOH8sqUs499Fx2mX3p7Eu9XdP2nnQkmoAAICRxicX2WRdTSjda2OfZGKmJ9Uy6dMTbDcJ7LddNLmItmuP5SbD/niyjzkpVO3oJ7/hWN2k3E+ipfxoQq3J8dI6LhKTlpQbJryh3U7aVvVaYqTrpo+vX6ex7bRtNWLopW3t6qjaI+fS71+po9/fl2HFr1x3OR9GzLLy0+SiSxyGukbnWLYtrWsV6i5cDMw+BAAAAG2lTy7SyaHQE99AT+RKz3tqkpeVX5oAquXdX6/DRDIqw9VdTeYr9ZD99ATemhw7SXKxeEzibeV5moBFiYeqbyivS4Ky7Vw5RmyddnlhEi3StubtCfvX6hi2b/m4R8et1D1JRqNysjLi5CKOs45B6BN+vd6+dI6s/QAAAGBb6TsX+cRzgYl0NHE0JsBqApmVn00uPV/XeOI729RtkGPp9uhj5/Xo9s+fZyZKLtJ4W+V4oTz7HHWM2PrlZgw7aVvzeoT9a3U0RUlGpe47lFyE8kqxAgAAwBijkguZTEa/FuUmi2pS5l5XJrvtRE6+16AngDIh1BNUea2TFz3JdK+jyWUg62ZyO5QvS+rSvh4m0mldZQI7vM4nl668vp7yvDiJTifCI2KSlStlRfW199OT6FpM0th26hPptE5527vzOK+OZWGSX6671NEod05s5ycXeZnuk66NQjLjSBlpuQAAALDMSS7U7SqOMSl1k/SwTW0S5hKHbDKZHCda303s/LrDGxvlv7q7eujJY1duOlEejjNrE53hL9l6Ehq2HdriJrHdfnn7Qh2HYy0Yk3zi3tV52D4px0+A00m0i6vaLqxLYqv2d6+tWCZtrSYXolBHLYp7S5dXrLuqh14ebd/WY8PdBhfW6bik5zXUQ53rrN+kuvMblwsAAABLJbmYXj5RxTLySTSWJklMKWEFAADAKDuYXMhfgGt/IcaiSC6mI7Ek4QUAAJjGDiQX4dYcJsQrGm5BMm5PwyjDLVLF71oAAABgrB29LQoAAADA+iK5AAAAADAJkgsAAAAAkyC5AAAAADAJkgsAAAAAkyC5AAAAADAJkgsAAAAAkyC5AAAAADAJkgsAAAAAkyC5AAAAADCJK06cONEAAAAAwKr45AIAAADAJEguAAAAAEyC5AIAAADAJEguAAAAAEyC5AIAAADAJEguAAAAAEyC5AIAAADAJEguAAAAAEyC5AIAAADAJEguAAAAAEyC5AIAAACm86efbc7e+hPN2b+/Alobk/OnT5oxe/blU83PfOTDzfuuunLtSLtOnjplttsjuQAAAIDp7C0/bk+u4WJjxeynr/0jc2K+LqR9Vrs9kgsAAACYzEk1BlbMrAn5urHa7ZFcAAAAwGRNqBFYMbMm4+vGardHcgEAAACTNaFGYMXMmoyvG6vdHskFAAAATNaEGoEVM2syvm6sdnskFwAAADBZE2oEVsysyfi6sdrtkVwAAADAZE2oEVgxsybj68Zqt0dyAQAAAJM1oUZgxcyajK8bq90eyQUAAABM1oQagRUzazK+bqx2eyQXAAAAMFkT6uVd3bxzoYkfr91mbLd/WDGzJuNVj57qg+Ef55oH7za22zbHmuPNqeaIuc5mtdsjuQAAAIDJmlAvT5KLM807R8OyS681zXsvXq22sS263U6zYmZNxotcYrHTyUSK5AIAAAA7wJpQLy9PLs4+/cwOfHrRHve1B5rz5rrVWDGzJuM2mdTvdmIhSC4AAACwA6wJ9fLS5KK7Tery02Eb+YRieKikQ5aH7br9/CP6ROPoA817/XJ5XH463ra5MG2SYcXMmoyb7j7enDl3vLnGWufIpF89Th0b1h051SYlJ/TtVHGSciRa5Y9xV/PguX5Z+zhz4q5+e5ILAAAA7ABrQr28ZKLfPnRicf7FM1GioF/r5CJONPTr25rLTfLJiNMunzip8KyYWZNxk9wSVU0uNEkMQgLhkge17zUn2qyhTz70c032Of6o9ZrkAgAAADvAmlAvT39ykX5qkSce7tF/ehEnEPnDJSHFW6z2aHIx9pML9elEmii4slxCESchQVpW9+g+vSC5AAAAwA6wJtTL08lFS25hGib9ybpEnFw801wyttl3yYWb1FuJgOhuYQoJRP7JxfjkopRAkFwAAABgB1gT6uXlCYQkDf7WJ7kNqvSdCH0rlDwvJhGl26JKCcmKrJhZk/ESdwuTObFPEg9JHhb65KJ+W5S1nOQCAAAAO8KaUC/P+HTCfQE7TPxd4qAeOqEo30KVfBrSL5VHlJDIY+JPMKyYWZPxmi7BUA9/q5T+/y/aZQ/Kl7gXSC78+uEx3HrVfRoSHr48kgsAAADsAGtCvRvi5GLvsGJmTcbXjdVuj+QCAAAAJmtCvRtILvYWq90eyQUAAABM1oR6R8mXtN1je74zsSorZtZkfN1Y7fZILgAAAGCyJtQIrJhZk/F1Y7XbI7kAAACAyZpQI7BiZk3G143Vbo/kAgAAACZrQo3Aipk1GV83Vrs9kgsAAACYrAk1Aitm1mR83Vjt9kguAAAAYLIm1AismFmT8XVjtdsjuQAAAIDJmlAjsGJmTcbXjdVuj+QCAAAAprO3/Jg5qUbrUz9qxuynrv1Dc0K+LqR9Vrs9kgsAAACYzr/8ZDuJ/mF7cn2QfepHXGysmD31wgvNT/7xh8yJ+X4n7XryhefNdnskFwAAAAAmQXIBAAAAYBIkFwAAAAAmQXIBAAAAYBIkFwAAAAAmQXIBAAAAYAIXm/8HRNRMWBmAoGIAAAAASUVORK5CYII=)

---

### Operational buttons

**Operational buttons** are used to manage Security mappings and handle mapping requests originating from the Security screen.

![algo-recon-image-37](data:image/png;base64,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)

- **Request Data**: press to load entities into the grid when filters are set (_Date range_ and _Mapping status_). Automatic loading is turned off by default.
- **Details**: opens the _Mapping Details_ screen. The user interface depends on the Security’s mapping status.
- **Edit Security**: opens the _Edit Security_ screen, which mirrors the Security Master Editor. It allows you to modify all Security parameters, including mappings.
- **Create Mapping**: press to create a Security mapping with the top Confidence Level-scoring candidate. This option is available only for mappings in _Potential_.
- **Approve Mapping**: press to approve a Security mapping in _Approve Required_ status.
- **Reject Mapping**: press to decline a Security mapping in _Approve Required_ status.
- **Unmap Security**: press to break an existing Security mapping.

---

## Reinforcement Learning

**Reinforcement Learning** is an operational analytics screen that consolidates and analyzes Algorithmic Recon data in a specialized matrix table.

It recalculates the accuracy of previously created mappings and generates a heatmap of accuracy zones for Algorithmic Recon mappings. For details, refer to the Principle of Work section.

![algo-recon-image-38](https://thenameisdmitry.github.io/KBDZ/assets/images/image038-7e3a6d5a2c26cb46df48fdd346253777.png)

1. **Date selector**: selects the time range for Reinforcement Learning statistics.
2. **Distance rows**: Distance value ranges.
3. **Quality parameters**: sub-rows showing quality parameters (_Total verified, Verified as correct, Unverified_).
4. **Confidence Level columns**: Confidence Level value ranges.
5. **Totals**: totals per Quality Parameter group for each Distance row.
6. **Summary**: averages for _Strong, Weak,_ and _Unused_ mappings, including _Accuracy_ and _Coverage_ for each group.

> **INFORMATION.**
>
> The Reinforcement Learning screen is scheduled to run once per day at the end of the day for the previous business day. During the run, Reinforcement Learning recalculates _Confidence Levels_ and _Distances_ for all mappings (including approved and rejected mappings), gathers statistics, and regenerates the accuracy zones in the matrix table. To do this, Algorithmic Recon runs for the past date using real historical input and produces new outputs for mappings and mapping suggestions. These outputs are then compared with existing real mappings (Etalon mappings): verified, approved, rejected, corrected, or manually created.

---

> **FUZZY ENGINE SELF-LEARNING PROCESS.**
>
> By comparing the calculated outputs of an Algorithmic Recon run with Etalon mappings, the Fuzzy engine can self-learn and evolve. This learning process enables the engine to calculate actual accuracy for each Confidence Level/Distance segment and apply a similar expected accuracy rate to future mappings within the same segment. Segments are divided into three groups:
>
> - **Strong (matrix green cells)**: accuracy is higher than 99.5%.
> - **Weak (matrix yellow cells)**: accuracy is between 98% and 99.5% (that is, at most one error per hundred mappings).
> - **Potential (matrix white cells)**: accuracy is less than 98%.
>
> As a result, the Reinforcement Learning matrix table dynamically adjusts the heatmap accuracy zones based on automatic Strong mappings, approvals and rejections of Weak mappings, and manual mappings created by users.

---

> **NOTE.**
>
> Due to the dynamic nature of the Reinforcement Learning matrix table, the number of columns and rows (and the chunk ranges) change automatically and are not controlled by the user. The matrix table skeleton is calculated based on the average distribution of mapping volume (each row and column includes the nearest number of mappings).

> **Important.**
>
> The Reinforcement Learning matrix begins to work only after the system accumulates a significant number of verified matching instances. This threshold is set individually for each client during implementation (the default value is 10,000 matching instances).

Additionally, the accuracy zones shift in response to users breaking mappings. For example, the Strong cell for a Confidence Level of 89–93 with a Distance of 1–30 can be downgraded to Weak or Potential if a user manually breaks a Strong mapping they deem incorrect within this cell.

### Matrix table

**Matrix table** shows the accuracy zones of _Strong_, _Weak_, and _Potential_ Map Types for Security mappings. Rows represent Distance ranges, and columns represent Confidence Level ranges. Each cell contains three quality parameters:

![algo-recon-image-39](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAG0AAAA1CAIAAADER/KbAAAAAXNSR0IArs4c6QAABRlJREFUeF7tWy1zMjEQvr7z/gNU1SkcroJO9TkGe66KGUQV1VT2xKtAdwaFO1HD4E4zPVF3DoVpFT+g7t3Ndy73CYG2TGJ6F5LN3pPdbPJke/X19eW5cjQCf46W4AQgAg5HO3bgcHQ42kHAjhTNHvfrx7tceVzvDxoom9/Ns4N6lnYCkVhaaXQCNYr103DsDGYbLKtpvz9dkcfZoGMXjXbSAAeG23692BGdZoNPUdlO2ClbH7o+ZnPb5lb4lb0Jn8nPber7dE5l5SmRaSe7AY6KtzPbACsZx/EYvYygyTxOvBeooDuYeJM9+bRkcxiEVkMVbYgajGOPjEhfxSRK5aS/K0KTdmgc0Rr24Ub5eH14eP2g1e//btTnm3/vWAst6INeZEfopjdQZPJHdRjxDB1vZFcpRhEoB1dH4c/FChd9ps26OnvMkjgc8TWydz/t73Zm4BEGMIzSsint3AZe8oZ992+JF9x28G+aRkMa2KBnuv2kncOXSa+RZYBy1EixgMGibrrCQdhI0PGN6nCsHwE8a+y9kKCEAaq0Q2cw8hFIgM/nM8OjGe3dED1thJCN/N1BsQ7HXhDGC773yZaRWOzJ5GOBANDvXpNHtLAK4HuBHy3ny8gPiLmhhUbPB+6raMAB5ca5eKcrDAZ7nlKHIwTHVZAw5xvDzoMaDcEAa+dZb/LiM+989qr9CL8xjkMKIwgZzERXHrLafTUoN91xx2Y7JEWfu6Rb4SDthqppfeX4Hit41tqjlVEuX4jD0c4cOxwdjnYQsCPF2aPD0Q4CdqTk+Ued3UMWoDWvw6mDNh2hTyte0c7HW5Si84/iDExHwPOJ2DVXDqoADocenxzWJteHzILFbzunKH19lGRCOxjxaMKOx/vdjh8TZeU5v+jUY+3X84KzbC7OqECq1mjSfDpPyPwSiB8kbvCYiG5K2jDTFlcW0n8Vocut+fkm76kSneYyIGlHSZPyWxK+xhDqkgqGRvobOmCllrDEQYNhFJNjcE6BUgoRWD7OA5bQfApPKKlEnbtk1GWRAEU+0pmS5TRpQda9hPQk7VVpRoUUj09yJP0NqVbBmRaxmZyQFXysoqmx7+EWiSzh9J4wCkU0H9YfxRMq8gntYRJu0jiAWsQCrZCUKApImjS2JnH1kRAZhYLd7E+flDsn5a2WzaxaMf4aPyKQz2+ZB2Trk7jjApovxw4yzrXpamQIqLuGzObDJFhtZqgCeCy5IMAFd0CdLwXq0v4dnKFl4yvPgn04scgF5axJKaL5muJXKoAwb0ump0lcQrjy+L0WGopSEM3V1OPsOTdVKY3ZriJ+vYh58CtXvJbN5F2FaSuyis4z+ImphBEv6Eyarx2QBQI6gyfBHZrEpforZxGVwAO2StccXpDL9DgTiZ6vVgxhJ9bAeIvZTEm/0q00gduIM45/bGUQpY3d+drhaAcBO1KcPToc7SBgR4qzx9PgaBBYp858+9HZeM0x/hZ7/DXZeD8cx1+TjXcKHJEEW9OUWLGbv/hsvMZAtvHrNEq6NEsXjrfkbAwJaDue/UMSZuGwBivsgjXbrLoLzs4AKZkEWjYUnpNfQmCN8ilSQFFsRzR1ajPaDlmKJSbF0LrAO1fWTmMY2/3fh8jgEzzXhWfj2cMReZeqctnZeIfjmEumw0y9mpuuS87GOxzHXDIdZojWpXdecDZecxwdb9Ycq6qWbeK1nREvU4rD0c68OhwdjnYQsCPF2aPD0Q4CdqQ4e7SD43/0k50crgfoYwAAAABJRU5ErkJggg==)

- **Total verified**: number of legitimate mappings (constituted from correct and rejected mappings).
- **Verified as correct**: number of mappings that were verified (constituted from approved mappings, manually created mappings, or mappings created by Classic Recon).
- **Unverified**: number of mappings that are not currently verified (constituted from mappings that require approval and have not yet been approved).

Each value lets users drill down to the list of mappings within that Distance and Confidence Level segment. When a value is clicked, the user is directed to the _Learning Details_ grid.

#### Summary

**Summary** is an overview at the bottom of the Reinforcement Learning matrix table. It shows the totals for **Total verified**, **Verified as correct**, and **Unverified** mappings across all three groups (_Strong, Weak,_ and _Unused_). It also displays each group’s _Accuracy_ and _Coverage_:

![algo-recon-image-40](https://thenameisdmitry.github.io/KBDZ/assets/images/image040-bfc1230fbe5faf457545175789dafcf9.png)

- **Accuracy**: calculated as _the total number of suggested mappings verified as correct divided by the total number of suggested verified mappings._
- **Coverage**: calculated as _the total number of suggested Broker Security-to-House Security mappings divided by the total number of not-mapped Broker Securities._

### Learning Details

**Learning Details** is an overlay screen that displays all mappings within the selected matrix-table cell and quality parameter. To open the Learning Details grid, click a value in the matrix table on the Reinforcement Learning screen:

![algo-recon-image-41](https://thenameisdmitry.github.io/KBDZ/assets/images/image041-b20ff74fa2f290de3e2ea5f3e26c4a34.png)

1. **Model Id**: _currently not used filter_.
2. **Confidence From/To**: specify the Confidence Level range to filter Securities in the grid. Default values are taken from the selected cell on the matrix table.
3. **Distance From/To**: specify the Distance range to filter Securities in the grid. Default values are taken from the cell of selected value on the matrix table.
4. **Grid**: Security mappings displayed based on the selected filters.
5. **Context menu**: selective options that can be performed against the Security mapping.

### Context menu

**Context menu** adapts to the parameters of the Security mapping. The available options and the conditions for using them are listed below.

**Unmap Security**

The option is available for Security mapping where the mapping is _Fuzzy Mapped_ and is not rejected.

![algo-recon-image-42](https://thenameisdmitry.github.io/KBDZ/assets/images/image042-bdba5642d556ee5d6a8d20a277bbf85a.png)

When applied to the mapping, it switches to the _Is Rejected_ status:

![algo-recon-image-43](https://thenameisdmitry.github.io/KBDZ/assets/images/image043-1add4d61437a6f3512e1c10ea13f38b0.png)

---

**Restore Mapping**

The option is available for Security mappings in the Rejected state. When applied, it restores the mapping to its previous status:

![algo-recon-image-44](https://thenameisdmitry.github.io/KBDZ/assets/images/image044-538e6ce820bdee79f50142669003509d.png)

---

**Reject**

The option is available for Security mappings where the mapping is _Fuzzy Mapped_ and is not rejected. When applied, the mapping switches to the Rejected state, and the combination of Security Id Left + Security Code Right + Security Map Type Right will not enter the Algorithmic Recon search space going forward:

![algo-recon-image-45](https://thenameisdmitry.github.io/KBDZ/assets/images/image045-f878c07b1c4b61a6b3db3c0aa73c256d.png)

---

**Create**

The option is available for Security mappings where Etalon Security Id is not specified and the mapping is not rejected. When applied, a new mapping is created with the combination Security Id Left + Security Code Right + Security Map Type Right:

![algo-recon-image-46](https://thenameisdmitry.github.io/KBDZ/assets/images/image046-d586e5a3e6f0c3e5b2e8a1974f267df3.png)

---

**Change Mapping to Security Id Left**

The option is available for Security mappings where the mapping is not Fuzzy-correct, Etalon Security Id does not match Security Id Left, and the mapping is not rejected. When applied, the mapping is changed to the Security Id from the left side:

![algo-recon-image-47](https://thenameisdmitry.github.io/KBDZ/assets/images/image047-c87bb381b7625d253dbe527b3dc0dfd6.png)

---

> **INFORMATION.**
>
> Two options are always available: Details (opens the Mapping Details screen with the mapping candidates grouped by level) and Edit Security (opens the Security Master Editor to adjust Security parameters and mappings).

## Not Mapped Securities & Rejected Mappings

The **Not Mapped Securities** and **Rejected Mappings** screens are aggregation grids for, respectively, Securities that did not find a match and Security mappings that were rejected by users.

### Not Mapped Securities

The **Not Mapped Securities** grid contains Securities extracted from incoming feed files that were not included in any Positions’ search spaces for the Algorithmic reconciliation process. As a result, reconciliation was not performed because there were zero mapping candidates.

![algo-recon-image-48](https://thenameisdmitry.github.io/KBDZ/assets/images/image048-7643b1f68ede8137ca336592ae8ce444.png)

1. **Date To**: select the date for which to display not mapped Securities.
2. **Reprocess**: press the button to open the Algorithmic Recon Reprocess screen and initiate the reprocess procedure.
3. **Grid**: list of not mapped Securities for the selected day.
4. **Context menu**: contains the _Details_ option that opens the Mapping Details pop-up screen.

### Rejected Mappings

The **Rejected Mappings** grid contains Security mappings from the Weak certainty group that users rejected on the Security Analysis screen.

![algo-recon-image-49](https://thenameisdmitry.github.io/KBDZ/assets/images/image049-55e51180902cdea0ddb18846dc6fd63d.png)

1. **Grid**: list of mappings in the Rejected state.
2. **Context menu**: contains the _Restore Mapping_ option, which returns the mapping to its previous state.

> **Important.**
>
> Rejected mappings directly impact the Algorithmic reconciliation processes. Before starting, the Fuzzy algorithm checks the pool of rejected mappings; if it finds a mapping flagged as _Rejected_, it excludes entities with the same _Security Code_, _Map Type_, and _Company ID_ from the search space.
