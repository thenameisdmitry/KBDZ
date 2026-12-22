---
title: "Case 3: Getting Started with GL Manager"
description: "A Getting Started guide to the GL Manager screen of the Transaction Manager module, with business use cases for accountants."
source: https://thenameisdmitry.github.io/KBDZ/docs/portfolio/Case-3-GL-Manager
section: "Documentation"
---

# Case 3: Getting Started with GL Manager

- **Format:** Getting Started guide introducing key features of the GL Manager screen, supplemented with real business use cases.
- **Target Readers:** Fund accountants, general ledger accountants, financial controllers, and NAV reporting specialists.
- **Description:** Onboarding article for the GL Manager screen within the Transaction Manager module. Helps new and existing users orient quickly within the interface and understand common practices.
- **Business Impact:** Brings full transparency to ledger records within a unified system and provides a single point of visibility across accounting data. Allows accountants, analysts, and operations staff to immediately identify discrepancies in their own or counterparty records and react in real time.

**My decisions**

**Starting point.** No documentation existed for the GL Manager screen. I wrote this guide from scratch, on my own.

1. **Getting Started format.** The guide covers only the key features of the screen, so that a new user can find their way in the first days.
2. **The order of the data flow.** The sections follow the path of the data: GL entries, GL Allocation Rules, the GL Manager screen, and the delivery of GL entries.
3. **Business use cases.** Two examples show GL entries and an allocation rule on concrete Transactions, in the terms that accountants use.

## Introduction

**GL (General Ledger)** entries are ledger records produced from Transactions and Vouchers for clients’ accounting systems.

---

> **GENERAL LEDGER ENTRIES.**
>
> Accounting systems typically use double-entry bookkeeping, where each Transaction is represented by two cash flow movements, a debit and a credit, that affect different accounting categories. These categories are defined in the Chart of Accounts (CoA), which may include multiple hierarchical levels. The CoA example is presented below.
>
> | **Category** | **Bank Account** | **GL Account** | **Description**       | **Transaction Types** |
> | ------------ | ---------------- | -------------- | --------------------- | --------------------- |
> | Assets       | Account A        | 10556          | _Cash Account A_      | Income                |
> |              |                  |                |                       | Expense               |
> |              | -                | 10557          | _General Investments_ | Buy                   |
> |              |                  |                |                       | Sell                  |
> | Liabilities  | Account B        | 10558          | _Loan Account B_      | Drawdown              |
> |              |                  |                |                       | Paydown               |
> |              | -                | 10559          | _Distributions_       | Loan Allocation       |
> |              |                  |                |                       | Capital Call          |
>
> Any Voucher or Transaction that represents an actual money movement can contain multiple General Ledger entries required for downstream accounting systems.
>
> GL entries are produced according to GL allocation rules: system rules, custom rules, or both. GL Allocation Rules define the General Ledger entry templates applied to the target Transactions.

## General Ledger entries

**GL entries** are created and edited in the Voucher Details screen. For each Voucher or Transaction that must be reported to the accounting system, create or update the GL entries on the General Ledger Entries tab. Once created, they automatically populate the aggregating grid in the _GL Manager_ screen.

![gl-manager-image-003](https://thenameisdmitry.github.io/KBDZ/assets/images/image003-55cf7b5dd380db55bd86a34c85beeedc.png)

1. **General Ledger entries tab**: go to this tab to create and manage GL entries for the transactions.
2. **Operational bar**: contains buttons to create (_Add_), modify (_Edit_), save, cancel, automatically generate GL entries (_Generate Entries_), and preview the GL entry output (_Preview Output_).
3. **Grid**: lists the GL entries created for this voucher.
4. **Details**: GL entry parameters section. You can modify these parameters after switching the entry to Edit mode. It contains the following parameters:

- **Transaction**\*: select the transaction within the voucher for which you want to create the GL entry. This field is mandatory and is automatically populated if the voucher contains only one transaction. If the voucher contains more than one transaction, you must specify it manually.
- **Description**: provide a brief description for the GL entry. By default, this field is populated with the transaction’s External notes (if specified) or Internal notes.
- **Chart of Accounts parameters**\*: select the parameters of the GL hierarchy. All parameters are created, managed, and customized in the Dictionary tool (path: _Reference Data module > Preference folder > Dictionaries screen_).
- **Effective Date**\*: select the date when the GL entry can be included in the ledger books. This field is mandatory. **NOTE:** By default, the Effective Date repeats the Settlement Date of the selected transaction but can be changed manually.
- **Credit/Debit**\*: choose the direction of the asset movement. This field is mandatory. **INFORMATION:** In accounting systems, a Credit GL entry for one account must be paired with a Debit GL entry for another account, and vice versa. When GL entries are generated automatically, these credit/debit entries are created automatically.
- **Currency**\*: select the GL entry currency. By default, the transaction’s currency is filled in automatically. This field is mandatory.
- **Amount**\*: enter the transaction amount related to the GL entry. This field is mandatory.
- **Allocation Rule**: select the allocation rule from the dropdown. This parameter’s values are created and managed in the Dictionary tool.
- **Reference and External Reference**: provide the GL entry with reference numbers. By default, the Reference number is taken from the transaction.

> **INFORMATION.**
>
> The Details section of the GL Allocation Rule may also contain UDFs (User Defined Fields), if they were implemented for the environment.

---

> **CHART OF ACCOUNTS PARAMETERS.**
>
> The Details section of a GL Entry includes Chart of Accounts parameters that define the customizable GL hierarchy. These parameters help categorize General Ledger Entries and add specificity.
>
> ![gl-manager-image-011](data:image/png;base64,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)
>
> You can customize these parameters in the Dictionary tool in the Reference Data module (_Reference Data module > Preference folder > Dictionaries screen_).
>
> ![gl-manager-image-009](https://thenameisdmitry.github.io/KBDZ/assets/images/image009-ba50ed4a7557737f44894464fb455c0f.png)
>
> Chart of Accounts parameters are displayed across three levels (Level 1, Level 2, Level 3), with _GL Type_ and _GL Account Level_ grouped by level. Each GL Type can be linked to a parent parameter. For example, if the General Expenses parameter has a parent Account Level parameter BBHY-1, selecting the GL Transaction Type in the Details section automatically populates the remaining parameters (in this case, _Account_, _Group_, and _Class_).
>
> If you modify captions for Account-level parameters, the corresponding field names in the Details section of the General Ledger Entries tab will also change.
>
> INFORMATION
>
> You can control how many Chart of Accounts parameters are shown in the Details section of the Allocation Rule Editor by using the Company Preference General Ledger Available Account Levels. This preference can be set to 1, 2, or 3, and it defines how many Chart of Accounts parameters are displayed in the _Details_ section:
>
> ![gl-manager-image-007](https://thenameisdmitry.github.io/KBDZ/assets/images/image007-9609938fdb2e34f1c45d6bd471e12220.png)

---

### GL User Defined Fields

**User Defined Fields** for the GL entries are bespoke fields tailored for every individual client during system implementation. UDFs can capture any required additional information.

![gl-manager-image-014](https://thenameisdmitry.github.io/KBDZ/assets/images/image014-5986c35159b133efe484738de1ed3889.png)

### Operational buttons

**The Operational bar** on the General Ledger entries tab lets you add, edit, save, and remove GL entries for the voucher. It also includes two special buttons that enhance the tab’s capabilities:

![gl-manager-image-016](data:image/png;base64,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)

- **Generate Entries**: click to have the system automatically create all GL entries according to the GL Allocation Rule that targets the voucher.
- **Preview Output**: click to generate and download the preview output file based on the GL Message Layout. The file contains all created GL entries and their parameters: a snapshot of the output that will be delivered to the accounting system.

> **INFORMATION.**
>
> The system includes a default system GL Allocation Rule that produces either two or four records (depending on the number of accounts that participate in the transaction). For every account, the system automatically creates Credit and Debit entries and populates Details parameters with the transaction details (_Amount, Currency, Date, Notes_). You can create an unlimited number of custom GL Allocation Rules to produce GL Entries of your own design.

#### GL Message Layout

**GL Message Layout** defines the GL output file that contains all generated GL entries and is delivered from the system to the client’s endpoint. The default GL Message Layout is shipped with the system and includes pre-designed markup.

You can modify the output file markup here: _Reference Data module > Message Layouts folder > Message Layouts screen_. Find the Message Layout with the _GL Output_ Message Type parameter and switch it to Edit mode:

![gl-manager-image-018](https://thenameisdmitry.github.io/KBDZ/assets/images/image018-2d6827e8750e78eb66af7b084bc673e4.png)

> **NOTE.**
>
> You can modify certain parameters (_Output format_, _File Name_, _File Extension_) and redesign the output message markup (click the _Edit in Designer_ button to open the DevExpress designer).

The voucher contains a single transaction with a settlement date of 7/23/2023: a simple cash wire transfer for $555,000:

![gl-manager-image-025](https://thenameisdmitry.github.io/KBDZ/assets/images/image025-18ac12f25c61e43032dc5a3d0ed724db.png)

The user, Author Curry, must create the corresponding GL entries that will be posted and delivered to Aqua Trading’s in-house accounting system when the transaction is settled. They use the _Generate Entries_ button to create all GL entries automatically. The button creates four entries, two for each account involved in the transfer (_Credit_ and _Debit_):

![gl-manager-image-023](https://thenameisdmitry.github.io/KBDZ/assets/images/image023-b8dff7446fa553c1b02496dc25e394e5.png)

To verify the integrity of the GL entry output before it is delivered to the accounting system, Author Curry generates the preview, downloads it, and confirms that the output message follows the Message Layout markup they established.

![gl-manager-image-021](https://thenameisdmitry.github.io/KBDZ/assets/images/image021-cbeb255fc1772c0e62b92179d15c5493.png)

Once the General Ledger entries are created for the Transaction, they automatically populate a special GL Manager grid that is developed specifically for aggregating GL Entries:

![gl-manager-image-027](https://thenameisdmitry.github.io/KBDZ/assets/images/image027-fa8fcecfb7c6ad23d300d0a1a97b7ff6.png)

## GL Allocation Rules

**GL Allocation Rule** is a Reference Data item that defines how to generate GL entries for a selected set of Transactions. The GL Allocation Rules grid is located here: _Reference Data module > Cash/Wires folder > GL Allocation Rules screen_.

The GL Allocation Rules screen displays a grid that contains all existing GL Allocation Rules in the system, both default and custom:

![gl-manager-image-030](https://thenameisdmitry.github.io/KBDZ/assets/images/image030-b6c874f0de3352e852a7da837d94479a.png)

1. **Upper toolbar**: a set of buttons used to create (_Add_), modify (_Edit_), duplicate (_Copy_), and remove (_Delete_) GL Allocation Rules. You can also _Export_ Rules as JSON configuration files and _Import_ them into new environments.
2. **Grid**: a list of all GL Allocation Rule configurations in the system.

> **INFORMATION.**
>
> The system can contain an unlimited number of GL Allocation Rules. Rule priority is determined by the _Order_ parameter you define in the GL Allocation Rule Editor. Note that no user can modify or remove the default system GL Allocation Rule. Its priority is generally the lowest.

### GL Allocation Rule Editor

**GL Allocation Editor** is the tool for building rules. Use the _Add_ or _Edit_ buttons on the upper toolbar to open the editor in a pop-up window.

The GL Allocation Rule Editor includes the following parameters:

![gl-manager-image-032](https://thenameisdmitry.github.io/KBDZ/assets/images/image032-aa492f52312704b82b6d9386a35fd787.png)

1. **Code**\*: specify the code for the GL Allocation Rule. No spaces are allowed. This parameter is mandatory.
2. **Name**\*: specify the name of the GL Allocation Rule. This parameter is mandatory.
3. **Order**\*: enter the priority number that determines when the GL Allocation Rule is applied. The order is ascending: 1 is the highest priority, 2 is lower than 1, 3 is lower than 2, and so on. This parameter is mandatory. **NOTE:** If a Transaction matches the conditions of multiple rules, the rule with the highest priority is applied.
4. **Active**: select this checkbox to activate the rule. Inactive rules are not applied to Transactions.
5. **Description**: provide a brief description of the rule.
6. **Matching Rule**\*: build the matching rule that determines which Transactions the rule targets. In the screenshot above, the clause includes Transactions with amounts between 100 and 150 USD.
7. **Advanced Mapping Mode**: select this checkbox to enable the Mapping Expression field, where you can write the expression manually. Clear it to return to the Mapping Templates grid.
8. **Mapping Templates grid**: lists the rule’s templates and their parameters.
9. **Template parameters**: select a template from the grid and define the parameters and their sources.

#### Mapping Templates

**Mapping Templates** section defines how many GL entries will be generated for the target Transaction, and which parameters will be used. The section also includes UDFs, if they are configured for the environment:

![gl-manager-image-034](https://thenameisdmitry.github.io/KBDZ/assets/images/image034-322aa0b73da4c5015eed6bb7b604c680.png)

> **INFORMATION.**
>
> In custom GL Allocation Rules, you can control the number of GL entries produced and their parameters. For example, the Mapping Template in the screenshot above produces only two GL entries for the _Credit_ and _Debit_ sides.

The Mapping Template parameters can be selected from two sources:

- **From Constant**: system or custom Dictionary parameters.

![gl-manager-image-036](https://thenameisdmitry.github.io/KBDZ/assets/images/image036-2ec91383d129ee3ba348bed13174bd1f.png)

- **From Transaction**: Transaction’s fields.

![gl-manager-image-038](https://thenameisdmitry.github.io/KBDZ/assets/images/image038-43789c7f9dd2f206b17edd457a8ec0ec.png)

- **NOTE:** You can also select a third source (**Not mapped**), which hides the drop-down field and leaves the parameter unspecified:

![gl-manager-image-040](data:image/png;base64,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)

The above GL Allocation Rule includes Transactions with amounts between 100 and 150 USD. The rule’s Mapping Template produces only two GL entries for the _Credit_ and _Debit_ sides. As a result, Generate Entries for the 123 USD Transaction produces the following GL entries:

![gl-manager-image-042](https://thenameisdmitry.github.io/KBDZ/assets/images/image042-a28e5d8f1a1441cbd35ed8104e9f5d73.png)

This simplified example demonstrates the logic behind custom GL Allocation Rules. In practice, you can create numerous Mapping Templates that reflect transaction details in different ways.

## GL Manager

The **GL Manager** screen contains an aggregation grid of all GL Entries generated within Vouchers. It lets you review GL entries and their statuses for specific dates, and it also provides direct access to the General Ledger Entries tab, where you can edit an entry.

The GL Manager screen contains the following tools:

![gl-manager-image-045](https://thenameisdmitry.github.io/KBDZ/assets/images/image045-a8a5377f24747f4e05cf0509d16a1236.png)

1. **Date selector**: specify _From_ and _To_ dates to display GL entries for that period. **NOTE:** The date parameter used by the selector is _Effective Date_. By default, _Effective Date_ matches the transaction’s _Settlement Date_, but it can be changed on the Transaction entry screen.
2. **Filters**: use the Chart of Accounts filters to narrow the entries in the grid. In the screenshot above, the filters are _GL Trans Type, GL Account,_ and _GL entry Status_. Keep in mind that customizing Chart of Accounts captions also changes the filter names.
3. **Edit**: click to open the Voucher Details screen on the General Ledger Entries tab. There, you can manage the voucher’s GL entries.
4. **Grid**: lists GL entries for the selected period.
5. **Context menu**: contains the _Edit_ action.

### GL entries delivery

Created **GL entries** are stored in the GL Manager grid and can be reviewed and amended at any time. Their main purpose is to be delivered to the client’s endpoint (for example, an accounting system where ledger records are kept). GL entries are generated by a dedicated action within the _Voucher Workflow_. Voucher Workflows can be reviewed and configured here: _Reference Data module > Cash/Wires folder > Voucher Workflow screen_.

The screenshot below shows an example of two consecutive workflow steps: one generates GL entries according to the GL Allocation Rule, and the next delivers output messages to the endpoint:

![gl-manager-image-047](https://thenameisdmitry.github.io/KBDZ/assets/images/image047-dd3a917dc742a9603a88e601df4b54e0.png)

> **NOTE.**
>
> When the _Deliver Output_ action runs, GL entries are delivered to the location and through the channel specified in the Communication Profile linked to this Voucher Workflow action. For details on Voucher Workflow configuration, refer to the dedicated Voucher Workflow Guide.
