---
title: "Case 4: Optimizer Guide"
description: "A guide to the Optimizer module: its architecture, workflow, and algorithms library, and how users write and deploy C# scripts."
source: https://thenameisdmitry.github.io/KBDZ/docs/portfolio/Case-4-Optimizer
section: "Documentation"
---

# Case 4: Optimizer Guide

- **Format:** Knowledge base guide combining a functional overview of the Optimizer tool with its algorithms library.
- **Target Readers:** Quantitative analysts, portfolio strategists, and risk and optimization specialists.
- **Description:** Technical reference and onboarding guide for a company-developed scripting environment. Introduces the Optimizer module, explains its architecture and workflow, and guides users through writing and deploying C# scripts against portfolios, positions, and agreements.
- **Business Impact:** Automated analysis helps analysts streamline work at scale. Each Optimizer iteration is complemented with logs and scripts explaining suggested actions from a financial perspective, such as a better benchmark rate or a closer re-rate date.

**My decisions**

**Starting point.** No documentation existed for the Optimizer module. I wrote this guide from scratch, on my own.

1. **Concept of Operation first.** One diagram shows how the parts of the Optimizer work together, before the guide describes any screen. Users write and deploy their own C# scripts, so they need to see the whole system first.
2. **Screens in the order of work.** The screens follow the path of an Algo: from writing and testing it to running a Solution and posting the results.
3. **The Algos Registry as a reference.** The library of default Algos is placed at the end, so an analyst can look up an algorithm without reading the whole guide.

> **NOTE.**
>
> This is a shortened version of the guide: the Algo source code is covered by a confidentiality agreement and cannot be published. To keep the guide useful, the final section presents a library of default Algos with detailed code comments.

---

## Introduction

**Optimizer** is a module that generates data-driven recommendations to help optimize client portfolios for improved profitability and risk management. The Optimizer engine consists of specialized algorithms (_Algos_), each developed to address a specific functional objective. These Algos analyze client data within the platform and generate recommended actions (_Suggested Actions_).

The Optimizer module contains the following screens:

![optimizer-003](data:image/png;base64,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)

- [**Portal**](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/Case-4-Optimizer#portal-screen): the module landing page, containing a set of Optimizer widgets and summary views.
- [**Algos**](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/Case-4-Optimizer#algos-screen): a centralized grid containing all available Algos. Includes tools for creating, editing, and testing Algos.
- [**Solutions**](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/Case-4-Optimizer#solutions-screen): a repository of configured Solutions (ordered combinations of Algos with defined parameters). Includes configuration and testing capabilities.
- [**Blotter**](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/Case-4-Optimizer#blotter-screen): displays generated Suggested Actions for a selected date and enables users to review and post actions.
- [**Filters**](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/Case-4-Optimizer#filters-screen): contains configurable filters that can be applied to Solutions to refine results.
- [**Sessions**](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/Case-4-Optimizer#sessions-screen): displays historical runs of Solutions and Algos, including generated Suggested Actions and system logs.

> **INFORMATION.**
>
> The Optimizer module is shipped with a default library of Optimizer Algos and Solutions.

### Optimizer’s Concept of Operation

The Optimizer engine processes client data (including rates, balances, currencies, interest rates, and maturity dates) and generates Suggested Actions based on predefined algorithmic logic:

![optimizer-004](https://thenameisdmitry.github.io/KBDZ/assets/images/image004-f6dfb6068a0c8ad059bb91749d820764.png)

1. **Standard Data Source**: provides the Optimizer engine with the system data used by the triggered Solution. Optimizer pulls data from the sources designated in the Algos that make up the Solution.
2. **Solution**: processes the source data and runs Algos one by one, in the order specified in the Solution setup.
3. **Generation of Suggested Actions**: each Algo generates Suggested Actions based on its analysis of the source data. As a result, the Solution outputs a set of Suggested Actions produced by the Algos it contains.
4. **Blotter**: generated Suggested Actions populate the Suggested Actions Blotter, where users can review the recommendations and post them.
5. **Suggested Actions Posting**: users can post selected Suggested Actions as Transactions (_Vouchers_), Payments (_Cashflows_), Overrides (_Security Finance_), Book Movements (_Collateral Management_), or bulk-post all generated Suggested Actions.

> **INFORMATION.**
>
> Each Algo has an individual objective, which is described in the Algo’s description. For example, an Algo can suggest closing negative balances with high interest rates by moving funds to the account with the lowest rate within a portfolio. Below is an example of this Algo:

```csharp
foreach (var portfolioId in OptimizerCustodianAccountBalances.Select(a => a.PortfolioId)
        .Distinct().ToList())
{
    var accounts = OptimizerCustodianAccountBalances
        .Where(a => a.RequiredDebit < 0 && a.IsCurrencyBalance &&
            a.CurrencyId == a.PortfolioCurrencyId && a.PortfolioId == portfolioId);

    var bestDebitRateCustodianAccount = accounts.OrderBy(a => a.DebitRate).FirstOrDefault();

    if (bestDebitRateCustodianAccount == null)
    
    continue;

    foreach (var debitAccount in accounts.Where(a => 
        a.DebitRate > bestDebitRateCustodianAccount.DebitRate && 
        Math.Abs(a.RequiredDebit) >= bestDebitRateCustodianAccount.WireThreshold))
    {
        await Transfer(bestDebitRateCustodianAccount, debitAccount, 
            Math.Abs(debitAccount.RequiredDebit));
    }
}
```

## Algos screen

**Algos** screen provides a centralized grid of all available Algos, along with tools to create, edit, and test them.

TermAlgo

A coded expression that processes selected system data and generates Suggested Actions based on programmed logic.

The Algos screen is shown below:

![optimizer-006](https://thenameisdmitry.github.io/KBDZ/assets/images/image006-3a979560eb896331fee295e6d3c58e6f.png)

1. **Upper toolbar**: set of action buttons.
2. **Grid**: all Algos available in the system.
3. **Is Public column**: indicates whether this Algo is visible to all users with access to the screen (_checked_) or only to the Algo’s creator (_idle_).
4. **Used In Solutions column**: indicates whether the Algo is part of a Solution.

#### Upper toolbar

**Upper toolbar** allows users to perform the following operations on Algos:

![optimizer-007](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAbUAAAAmCAIAAADMTZLTAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAAB3RJTUUH5wkLEQYcQjtWZAAAAAd0RVh0QXV0aG9yAKmuzEgAAAAMdEVYdERlc2NyaXB0aW9uABMJISMAAAAKdEVYdENvcHlyaWdodACsD8w6AAAADnRFWHRDcmVhdGlvbiB0aW1lADX3DwkAAAAJdEVYdFNvZnR3YXJlAF1w/zoAAAALdEVYdERpc2NsYWltZXIAt8C0jwAAAAh0RVh0V2FybmluZwDAG+aHAAAAB3RFWHRTb3VyY2UA9f+D6wAAAAh0RVh0Q29tbWVudAD2zJa/AAAABnRFWHRUaXRsZQCo7tInAAAM6UlEQVR4nO2df2gb5xnHvx3V7Agim6jgA9vIFbiiaZG89Yc148WqR5URZoW1ajyYYjVQyWt7rrESksIUjIlbVmNZeD1aVAUy/1ghiddRt5RWpa5kTLDbrliCJKgG42AbTjAVywElwvtjf9zpp08/4/yC54Mh5/fe973n7n3e7z3v816SR375ph0EQRDELn5xvw0gCIJ4QCF9JAiCkIb0kSAIQhrSR4IgCGlIHwmCIKQhfSQIgpCG9JEgCEIa0keCIAhpSB8JgiCkIX0kCIKQhvSRIAhCGtJHgiAIaR4tdPLAodGjT9QhPu/72Lt5rywqGVWzTouNz1ai99uQh40Dzw4faVHJcou3Vr7sW9i4HwYRhXn28tCxmm/fM/ofGlc3Woam6q7WuS7db0PulIL6qH32+DOaWkC387F3ukC9Tt9It27zYt34XJ6zXfhiwOjPKvU6Pa1rvdpC3RZCZeibP/o0I4sHPnUZv86e1ZahhJ5J/ba1kmvYHV66fKwhrk2T+i0ePnl6jMtf+66bpz1kOyhbijceZmTATvjachCNpgbcePLkd/Xnn794Nbd+5vMsZnyZFPacuwLb73Y1y8VfityONcSpl9hBW3ZpCQMk3bBSFDX7ajrMTh+GcyWymKvfF4yWoct6pppfLVqT7XefxWcPgs35KKiPJWJo0W3zkfoWFnN7N3MKoTIcczbIq2UA5B1HT/p2dvkNf6VqeKJoP2y/27V/uZSakhgtQ1MH41NT7526DkDJvuE4e2DD+cGH3p931+Unk7OF7Xe7uCHdnk2eiojzvpuMoI/8tfPH4YgciGr/tfPdide+Q7ZEGhwRPSbZ3rti7Z55jpJ9461j0UuH8IeYvjHnHH/tHxrvD5klKR3xOj0up5Wr1AG8To/p5t2QpIbjpt+90qxu2ocahbJWBtHVJSWyNFe/Z4jiCIB5LuZ+Dtjho9uxm/xS8JtR/0837rd55bIH+UdW1xhZG1zabjQZ7ryz4qgMffNHD5maMbu4ugUActXjysq64sYHRN8yOEL9neU1ftExpWdqFeq+E2dGn1Sy/WdcBx+rZVpG7ceKXnSSZ0zlXi6J1znkraxlUa5//PyFqzX6Y94DGYUNNbXxWPDuXHCvPMdoeeudg0zrb1/zRb65FEW1TJb5UytX5GtoWwhvMeqKn6dtuHfPxVHV/nrIffa8se3w44yGYRi5rFqWSoXIO8xOn6FCb6+MsvwtLY4AIDx/eRPD6Jpb7OaTP717ZvTJu2NlYSxDIUuFTSXix9G3ub6GrOyURu9J6AEA0e9fHDw/n1Xdam/eXhqHzbId0XXCL7pLehUT58MAnzQ0uRzgw3wl5qoMffNH1ZGNmOZxdc++1cnF1Vbl910XfireUurSYngfbImYNbXQJLjuMlYo/1leekF9WCGDXN335rvJ0vjS4jdFm9rW+B6tGDR5nZ4e0a7dgUCnb6S7Qw4kQx6xMufpEQPS3AolWQ4ACEWjW02yashaj3Ix4PbGBgBcPz8fdau0gD9Zb3o1zLWd7e/ksjrPyBjwV6qGJ7IXSqmMSmHzpDwnY8FY4h2pDI4pcU7KO452TX7EVl1PnjM4ImZN/qYAgHgsmLPQMzgiR3Auue5udXoSeQYotdDOXLOHF8Wld7ph6UmJA3+cerlFsys1XAYGR8TcGJwZMPrTx7M6tx3rdc2aWgCIB2aSya6Mp5002xoaUX4UqnHpGfBXJtGW7W93hkLd96fXfYMf+nadYfvd9ugy9IJT8ZPsaqvoYElrDY5IO4IKTa47GRwRs3BfmcsCt2phmTG3acBPLqJHzwCehD49NKUjoY81j+Yfn30KLZCljxa1hl/VAphejXAdXszZABgcZ5u3J9kBm3gDCh4ArCG9IjDTa/QDsIY4Bmvl2ZoUx7jm8ceqAcjVRsU/VePzElWZtgTXBiD5fAte2j9W1zAUUQbKiwV+njONYvbUS4cVqccVD8zsWv5IshHb0gIA2+823bxYNTwnHEf61zNt8Dq7mVBv1bRw7AlZ5rTDF1UjHTdOi54qUaHk4Z+fHq4rqfKElp3wOj0JrjtDICa0rHDQ6Rvp8hkmjOPL9tToWzo6tper/MXMk/CcTp+27LX8K7rG6p0dyGQAbkOhe+YJXC/hfQkA8LZrarevcACbtwqDtd6qYfEWcgYoidVev36SzVFApk4c2U7fSLfdAq6Up32kpTU9+XZu74hHyRBSysFyXX2sDo7IEQfrj9qTQsnqoKnHSbaXA2AZSpiHvP5BW2bmxOCImN2+jQGjH5BrXE1XqthBAMB6pr8VxTc9+ApSIWTafshkYlCpfOJUO3wLEm01evUk26sVE1AZx+1W+CcAgGnETG+VH4A1xHWHLHPaaWvI3BhMz+vupI/JO8xiDwCCSrc9OlBZQl9CHy+vhFtRAwAyhUYpB3B7m78RB4Dbm8s5r0FvEwOGSY4QYAGmweoasfKZ+Ez9y8EjjYAwH5a1fqF0Yolvay3H0FxxBPiVi4c+kBJH7HrV39ml8/Jz0BfpSutjnA9FStthbKipRQzoNNXLa+XdCa47aXZm7szaykDDJCN3YOtmzpJcskLJEv/kYa++sTqraCe4KJ3Jsg332gC2350YUZ48PcZl7TjFAwAwscR7Wi3ANLxNTHhtsKh5Up4zN7vZ5eI8pnJi4dHxgVHBnnj4r+kw7alTlt/oFDXVAPY/NXXisflPL6XywrXNyWdePHnHLyXnlW2N72nKTW5CuPdtj4vz2LPCE35WvIW52c2uEv8PE1apAICd2Fffnu+bTWXrhDA8z9t39y34x+oahhKcJrwoCAcAbKVm7nQgoO1SGXIm6dhsu6e1Qexx8g4SmmmJ5L+vSffTcNzy6qi+sRZypgmQ0setlYBgDBfddu1fzThO1oivz4q3M/HRSstZZWfOvBYLMQcgvLg3+X0JffRdHBN0NxW73rg2mEd9ra2KcPrNaRlKNFmBvc8WC7vV1bdiWeI4Pndf071Ktv9MeicUgFzdd+IMLgjbNYXwNjFbmwEOMGUudiTYvajpLFahVFjj742PXp3P2EqqqX+u55mJpfxNuPFlO6fWodM30oZFITDs9I10CWdtC+FIuxVAqyL80XRR86Q9hxsf4AQhLivXIYWmqeUYIwMA5uljCtnSp+lTe77PK7w/vE5PgqtkEZdDcPE902ymDm7HbsUCX5TxfY+gs3XKct6Xe4cgkVN1tzLKNqamh6EYOX+w5t7bcyfc0f4M299SlxlRTq+GGbUX4ILraO4Q07qGFp08dbbFZxBKra0MSsfZroksnDsXkVUojiVcuna/ZGiQH9Nr7zQLgx0P+L78ansHAOTqvpethdt5nZ4eRggu5mY30XHEkWdxN7HEMz3O3b0pVIbCFUolFjl//EL6x3dzp0gDi1oTjwXRyMjjvPBJVWpwAfiXg4qWkDPlEoXMy+c5Atz4QNVMGOWOiFzzjpuLCT/vHg5e+CQQBwDs8JMXxjiJjwqySDkAq2usTRendtI6fVpm6+Z6gR5sw71Vi3ydssKdNwDcRhT4b/jrHB384ZXB02V8/GgZctWvn2QvBuu7U/sStan5aOnokG/f8OdMUoeJSY5pLil/KwPf9ODujx+nrvFbiK1dK7s3EbnGLt6O1d4sj0Tncua1WChFxYNS8Pue/wl/7Ny+JXm601SP4BeZBk0s8R5Tf6dtfOyczu3iPD0A4uGAuB8yoV1UJ8yehBkAH1iJl6OQMl37q5pz/w68/WfNZgnimE7KCMFCsUtPr4a5tgTXVkZkMfv55MHX7A0QP8BciM2eeunwvuilLz6XNKhHeBoA4um4iRsf0Dk9Ls7jAoDc0MM2fFE10p2dXZqb3exymT0JMz/JDkpVKMn2Msj6wo6fZMc4gEs9zPTgQlhIupoRWJjLb79wJp/n/EVV/6sOUXDjgZmxco1Nb/XKNO+ciHZduMLYW/hP/24rFtFz48t2TvSZrZVwOHUiHg7uz1iMS/tGZraBn2TngEpfWt+uBl/Q3C4m5VnkuHq0I6GHOEynG0Oc27cxMAts8TCJHhgPzAzYkFqGi26ZuRjPINvfKryrDLbXL/9Yads4D60nwQHCnU4DmNDOKCPivE4V5sIF18+auxNcdwWh/SMPxf/v+v7bXE8dAGytfXK/l9WZKLX1CG2mXuwN2vqN0IP3F41y+fXr4eNP5X057fCXvMO2lXtpEJHmVL9DNT7Wt6d9PiifYbf3+Zq/Mpbytclusj8quGfsxffhd5++v7F76zF7RDRbDR8GcQTw44eait/hxF1mdLzsqPmhYeF9o9TOzIMM/fsUBEEQ0jwc62uCIIh7D8WPBEEQ0pA+EgRBSEP6SBAEIQ3pI0EQhDSkjwRBENKQPhIEQUhD+kgQBCEN6SNBEIQ0pI8EQRDSkD4SBEFIQ/pIEAQhzf8Bvc5bCcO7DxkAAAAASUVORK5CYII=)

- **Add**: create a new Algo.
- **Edit**: modify the selected Algo.
- **Delete**: remove the selected Algo.
- **Save As**: duplicate the selected Algo.
- **Publish**: make an Algo publicly visible to authorized users.
- **Export**: export an Algo in JSON format.
- **Import**: import an Algo from a JSON file.

## Algo Editor screen

**Algo Editor** is a tool for creating, editing, and testing Algos. It includes three tabs:

![optimizer-008](data:image/png;base64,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)

- **Data Sources**: select the system data used by the Algo.
- **Editor**: configure parameters and write the Algo expression.
- **Test Run**: validate the logic and review results.

### Data Sources

**Data Sources** tab displays the full library of Hazeltree data blocks available for processing with the Optimizer engine. The expression written on the Editor tab will work with the data blocks selected here:

![optimizer-009](https://thenameisdmitry.github.io/KBDZ/assets/images/image009-86c242a3cb550c26b788d9c320c1ed28.png)

1. **Data blocks**: data blocks available for processing within the Hazeltree system.
2. **Fields**: fields within the selected data block. These are used in specific contexts (for example, the Data Source Optimizer Global Positions contains fields related to a Position: _PositionID, SecurityID, AccountCode, PortfolioCode, Currency, Quantity, Market Value, MTM, etc._). These fields are processed by the Algo.
3. **Properties**: data source system parameters.

When data sources are selected, proceed to the Editor tab. If you forgot to select a data source, you can return to this tab and add the missing data block to the Algo.

### Editor

**Editor** tab allows you to specify general settings and parameters used in the Algo. It also includes an Expression field where the Algo code is written and validated:

![optimizer-010](https://thenameisdmitry.github.io/KBDZ/assets/images/image010-adf9e986b6c22c3888c65eaa192c9027.png)

1. **Data source fields**: list of selected Data Sources and fields. If you click on the field name, it will automatically populate the Expression window.
2. **Expression**: the Algo’s code. Code is written using the C# programming language.
3. **Expression map**: minimized image of the Expression code sheet.
4. **General settings**: specify _Name_, _Description_, _Algo Type_, and _Public state_.
5. **Custom parameters**: set up custom parameters used in the Algo’s Expression.
6. **Data Source parameters**: set up Data Source parameters used in the Algo’s Expression.
7. **Collapse button**: use it to shrink the _Data source fields_ (1) and the _Settings_ (4) sections.

#### Custom parameters

**Custom parameters** declare custom variables used in the Algo’s code. There is no limit to the number of custom parameters.

![optimizer-011](https://thenameisdmitry.github.io/KBDZ/assets/images/image011-ba0f9c7db0099470f17f1aad4870f0c0.png)

#### Data Source parameters

**Data Source** parameters are default parameters that come with the selected Data Source(s). The number and attributes of Data Source parameters cannot be modified. You can mark these parameters as mandatory (Is Required) and indicate whether they must be shown on the Test Run and during the Solution run.

![optimizer-012](https://thenameisdmitry.github.io/KBDZ/assets/images/image012-a019b1423d77bad58ea6e58081622b86.png)

> **NOTE.**
>
> After you complete the Algo’s setup, you need to perform the validation of the Expression:
>
> ![optimizer-013](https://thenameisdmitry.github.io/KBDZ/assets/images/image013-7a2b8a9a284ef9e42f204f6e35c89ebb.png)
>
> 1. **Validate**: click to run the integrity check.
> 2. **Verdict plate**: a positive or negative verdict appears on the green or red plate accordingly.
> 3. **Status**: after the Expression is validated, you can proceed to the _Test Run_ tab for testing.
>
> If validation fails, logs with error descriptions and troubleshooting tips are displayed at the bottom of the Expression window:
>
> ![optimizer-014](https://thenameisdmitry.github.io/KBDZ/assets/images/image014-eb2dade844661ffbbd725c2681199a84.png)

The Algo must be saved before the Test Run. Click the _Create_ button on the upper toolbar to save the Algo in the grid.

### Test Run

**Test Run** tab is used to test an Algo:

![optimizer-015](https://thenameisdmitry.github.io/KBDZ/assets/images/image015-66338e6d280a96a172d5b6d989d24cff.png)

1. **Test Run**: run a test for the Algo.
2. **Algo parameters**: specify the parameters marked with _Is Required_.
3. **Tabs**: view the generated Suggested Actions (_Suggested Actions tab_), Algo run logs (_Trace Messages tab_), and system data used during processing (_Data Sources tab_).
4. **Test Suggested Actions**: results of the Algo’s test run. These Suggested Actions do not populate the Blotter grid and cannot be posted.

The _Cover Debits in Base Currencies_ Algo finds Positions with negative Free Cash balances in the base currency that must be covered and generates Suggested Actions to cover the balance:

![optimizer-017](https://thenameisdmitry.github.io/KBDZ/assets/images/image017-3b558daea2efb1ea774736b1ed4f9a6e.png)

If we look at the Cashboard prior to running the Algo, we can see two Positions with negative Free Cash:

![optimizer-016](https://thenameisdmitry.github.io/KBDZ/assets/images/image016-ebff8942e2c00480a4fe978770655e80.png)

As a result, when the Algo is fired in test mode, the following Suggested Actions are produced:

![optimizer-018](https://thenameisdmitry.github.io/KBDZ/assets/images/image018-333fad53ed8279cc4f54e8fcee7de1e1.png)

This is a simplified example that demonstrates the Optimizer’s approach and potential.

## Solutions screen

**Solutions** screen lists Solutions in a single grid. It includes an embedded Solution Editor for configuring Solutions and running test runs.

TermSolution

Optimizer unit that groups Algos targeting a single module (e.g. Collateral or Debt Management). Algos run in the specified order. Solutions can use preconfigured filters to exclude undesired results.

The Solutions screen is presented below:

![optimizer-019](https://thenameisdmitry.github.io/KBDZ/assets/images/image019-ad6ac27f5022e627af305121e776fb40.png)

1. **Upper toolbar**: allows users to create (_Add_), modify (_Edit_), and remove (_Delete_) Solutions. It also allows users to define default Data Source and custom parameters (_Arguments_).
2. **Grid**: shows all existing Solutions in the system.
3. **Module Name column**: indicates target modules.

> **INFORMATION.**
>
> The Arguments button allows users to set default values for parameters (both custom and Data Source) across all Algos within the Solution. When default values are specified, the Solution runs using those values only:
>
> ![optimizer-020](https://thenameisdmitry.github.io/KBDZ/assets/images/image020-d6883fa4dc392673a4f4e1941d189101.png)

> **NOTE.**
>
> If _AsOfDate_ and _Company Code_ are not provided with default values in the Arguments pop-up screen, they automatically take the following values:
>
> - **AsOfDate**: the day selected on the screen where the Solution is fired (for example, Optimizer Blotter or Cashboard).
> - **Company Code**: the active tenant (Company) under which the user runs the Solution.

### Solution Editor

**Solution Editor** is an embedded tool used to create and configure Solutions and perform test runs:

![optimizer-021](https://thenameisdmitry.github.io/KBDZ/assets/images/image021-9d8a0e1d7e854a68d2fd00f99fbab16c.png)

1. **Upper toolbar**: operational buttons for _Test Run, Update_ and _Cancel_.
2. **Tabs**: the _Details_ tab is used for Solution configuration and the _Test Run_ tab is used to test the Solution.
3. **General settings**: Solution’s parameters (_Name_, _Description_, _Solution Type_, _Is Public_, and _Module_).
4. **Algos ribbon**: lets you add Algos to the Solution, apply preconfigured Filters, and establish the work order of the Algos.
5. **Algos**: list of the Algos that constitute the Solution. The top Algo runs first when the Solution is triggered.

Solutions can use Filters to control the outcome of the Algos. Click the Filters button on the ribbon and select a filter to apply. Filters must be preconfigured on the dedicated screen:

![optimizer-022](data:image/png;base64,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)

#### Test Run tab

**Test Run** tab is used to generate test Suggested Actions. Similar to the Algo Editor’s Test Run, Suggested Actions generated during the test are not conveyed to the Blotter but are registered in the Sessions screen:

![optimizer-023](https://thenameisdmitry.github.io/KBDZ/assets/images/image023-3039d02512d1e6718a7115d08410f4f9.png)

1. **Test Run button**: launch the test process.
2. **Algos parameters**: specify the parameters of all Algos included in the Solution.
3. **Tabs**: Suggested Actions, Trace Messages (test run logs) and Data Sources used in the Solution’s Test Run.
4. **Suggested Actions**: generated during the test run.

## Blotter screen

**Blotter** screen stores all Suggested Actions generated for the selected date and allows users to launch Solutions directly from the screen:

![optimizer-024](https://thenameisdmitry.github.io/KBDZ/assets/images/image024-af261475956f509588499e4fbb7e5877.png)

1. **Notification plate**: it indicates whether the Solution launched with the _Run Optimizer_ button succeeded. If an error occurs, the plate turns red and links to the error log.
2. **Upper toolbar**: _Date selector_, _Scenarios_ filters and _Run Optimizer_ operational button.
3. **Grid**: Suggested Actions generated for the selected date.
4. **Post**: context menu button that allows users to publish the Suggested Action as a Transaction.

### Run Optimizer

**Run Optimizer** runs the selected Solution and generates Suggested Actions that populate the Blotter grid.

![optimizer-025](https://thenameisdmitry.github.io/KBDZ/assets/images/image025-627b24bacab66ff148454e14b9cd5946.png)

1. **Solution**: select the Solution from the list.
2. **AutoPosting**: check the box to enable the system to automatically publish Suggested Actions (as _Transactions, Overrides, Book Movements, Payments, etc._).
3. **Data parameters**: specify all parameters required for the Solution run.
4. **Run**: after all data parameters are specified, click Run to start the Optimizer engine. After the Optimizer job completes, all generated Suggested Actions populate the Blotter grid.

> **NOTE.**
>
> The Run Optimizer button is available on several screens throughout the system (for example, Cashboard’s FX Hedge and Call Management). It allows users to run the Solution directly from those screens:
>
> ![optimizer-026](data:image/png;base64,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)

The Solutions that run from each screen are specified in Company Preference (_System Administration module > Company Administration folder > Company Preference screen_). There are three Company Preferences that designate the Solutions per screen:

- Collateral Optimization
- FX Hedge Optimization
- FX Hedge Forward Roll Optimization

![optimizer-027](https://thenameisdmitry.github.io/KBDZ/assets/images/image027-33878e5ff844b043c818c272d96199a7.png)

### Posting

**Posting** enables a Suggested Action to be published as a Transaction on the Transactions grid or to trigger workflow-specific business actions (e.g. send an email to the Counterparty, create a Re-rate, generate a Book Movement, add a Payment to the Cashflow, etc.). Automatic posting is also available with the _Run Optimizer_ button. The Post context menu button opens a pop-up window with the selected Suggested Actions:

![optimizer-028](https://thenameisdmitry.github.io/KBDZ/assets/images/image028-a24ce2642c32fc7d7b3469332b2c5c52.png)

After a Suggested Action is posted, you can track its status on the Blotter grid:

![optimizer-029](data:image/png;base64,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)

Successfully posted Suggested Actions receive a _Posted_ status when processing is complete. If an error occurs, the action is assigned a _Failed_ status. You can repost failed Suggested Actions after the cause of the issue is fixed.

## Filters screen

**Filters** screen stores filters used in Solutions to control the Algos’ outcome:

![optimizer-030](https://thenameisdmitry.github.io/KBDZ/assets/images/image030-31c2587c6aa7009a146f0be3f8e6b235.png)

1. **Upper toolbar**: lets users create (_Add_), edit (_Edit_), or delete (_Delete_) filters in the grid.
2. **Grid**: list of all filters in the system.

> **INFORMATION.**
>
> Filters are useful when you want to control the Suggested Actions produced by Solutions, rather than picking the ones you need from a large set. See the example below.

The Algo produces two Suggested Actions that cover Positions with negative Free Cash. If the client is only interested in results that show Positions below one million in base currency (USD in this case), they can apply a filter to the Solution that runs the _Cover Debits in Base Currencies_ Algo.

The user goes to the Filters screen and opens the Filter Editor:

![optimizer-032](https://thenameisdmitry.github.io/KBDZ/assets/images/image032-271ab1e01a47a0650f0e0d5754a67dca.png)

1. **Upper toolbar**: use to _Validate_, _Update_, or _Cancel_.
2. **Data Sources**: list of available fields from the selected Data Source.
3. **Expression**: write a filter’s expression. This example demonstrates how the filter hides results higher than minus one million.
4. **General settings**: filter’s _Name, Description, Type_ and _Public status_, plus the custom and Data Source parameters.

When the filter is ready (validated and saved), it can be applied to Solutions within the system. The user then opens the Solution Editor and selects the new filter for the Solution that runs the _Cover Debits in Base Currencies_ Algo.

![optimizer-031](https://thenameisdmitry.github.io/KBDZ/assets/images/image031-df779d69c2f3fdb5ff448e7a8f102818.png)

As a result, the next Solution run produces only one Suggested Action recommending that the debit balance below one million be covered:

![optimizer-033](https://thenameisdmitry.github.io/KBDZ/assets/images/image033-2b81b39789e4159e3e044f688a6b7f46.png)

## Sessions screen

**Sessions** screen provides a log of all Solution and Algo runs, including test executions.

![optimizer-034](https://thenameisdmitry.github.io/KBDZ/assets/images/image034-42946e981a1d563d2d07c8f0058cee5d.png)

#### Session Details

The **Details** button on the upper toolbar opens a pop-up window where you can view the following details of the Solution run:

- **Suggested Actions tab**: generated Suggested Actions. Note that you cannot post them from this window.

![optimizer-035](https://thenameisdmitry.github.io/KBDZ/assets/images/image035-d30b464c55144e980777245060ef4e0c.png)

- **Trace Messages tab**: logs of the Optimizer run.

![optimizer-036](https://thenameisdmitry.github.io/KBDZ/assets/images/image036-74d7568a1e5e7e607fc1ff87cc1562fe.png)

## Portal screen

**Portal** screen is a widget console page that contains Optimizer widgets:

![optimizer-037](https://thenameisdmitry.github.io/KBDZ/assets/images/image037-71a0443f49f7ccbc827176718856b7cf.png)

1. **Date range and type**: select the _From_ and _To_ date to define the time period you want to see the results for.
2. **Widgets**: select the widgets from the pool in the top right corner and deploy them in the working area.
3. **Widget properties**: use to customize the widgets.

The Portal screen stores the following widgets:

| **Widget Name**                | **Widget Type** | **Description**                                                     |
| ------------------------------ | --------------- | ------------------------------------------------------------------- |
| **Loan Board Widget**          | Grid            | Snapshot from the Loan Board grid (Debt Management module)          |
| **Position Management Widget** | Grid            | Snapshot from the Positions grid (Position Management module)       |
| **Suggested Actions Widget**   | Grid            | Snapshot from the Optimizer Blotter grid                            |
| **Suggested Payment Audit**    | Grid            | Shows only posted Suggested Actions from the Optimizer Blotter grid |

## System Algos Registry

This section contains the full library of Solutions and Algos shipped with the Optimizer module.

> **IMPORTANT.**
>
> Due to strict confidentiality policy, the **System Algos Registry** cannot be published as part of this portfolio. The registry contains each Algo’s name, business purpose, underlying logic/working algorithm, and C# source code with detailed inline comments. The registry is designed to enable third‑party developers to build their own Algos by extending system patterns and modifying specific clauses or programmed actions. Sharing this material publicly would disclose protected intellectual property and internal methodologies, so it is intentionally omitted from this public version.
