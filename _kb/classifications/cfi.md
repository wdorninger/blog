---
title: "CFI: Classification of Financial Instruments (ISO 10962)"
section: classifications
group: Instruments
order: 40
summary: The six-letter ISO 10962 code covering its categories, the groups within equities, debt, funds and derivatives, attribute logic, who assigns it, and where the code tables are published.
updated: 2026-11-28
tags: [cfi, iso-10962, instrument-classification, mifir]
related: [instrument-identifiers/derivative-identifiers, instrument-identifiers/isin, classifications/industry-classifications]
---

The **CFI** classifies an instrument's **type and main features** in six letters. It is assigned by the
National Numbering Agency together with the ISIN (and by the DSB for OTC derivatives), and is mandatory in
MiFIR reference data and transaction reports.

| Property | Value |
|---|---|
| Standard | ISO 10962:2021 (earlier editions 2001, 2015) |
| Maintenance agency | SIX Financial Information (on behalf of ISO) |
| Assigned by | NNAs with the ISIN. The DSB for OTC derivatives |
| Format | 6 letters: category, group, 4 attributes. `X` = not applicable / unknown |
| Where to find | Code tables: ISO standard (paid), summary tables from the maintenance agency and ANNA. Per-instrument CFIs: ESMA FIRDS (free), ANNA Service Bureau, vendors |

## Categories and main groups

| Category | Groups (2nd letter, selection) |
|---|---|
| **E** Equities | `S` common shares · `P` preferred · `C` common convertible · `F` preferred convertible · `L` limited partnership units · `D` depositary receipts · `Y` structured participation · `M` others |
| **C** Collective investment vehicles | `I` standard investment funds · `H` hedge funds · `B` real estate investment trusts · `E` exchange-traded funds · `S` pension funds · `F` funds of funds · `P` private equity funds · `M` others |
| **D** Debt | `B` bonds · `C` convertible bonds · `W` bonds with warrants · `T` medium-term notes · `S` structured products (capital protection) · `E` structured (no capital protection) · `G` mortgage-backed · `A` asset-backed · `N` municipal · `D` depositary receipts on debt · `Y` money market · `M` others |
| **R** Entitlements | `A` allotment rights · `S` subscription rights · `P` purchase rights · `W` warrants · `F` mini-futures / constant leverage · `D` depositary receipts on entitlements · `M` others |
| **O** Listed options | `C` call · `P` put · `M` others |
| **F** Futures | `F` financial · `C` commodities |
| **S** Swaps | `R` rates · `T` commodities · `E` equity · `C` credit · `F` foreign exchange · `M` others |
| **H** Non-listed and complex listed options | `R` rates · `T` commodities · `E` equity · `C` credit · `F` foreign exchange · `M` others |
| **I** Spot | `F` foreign exchange · `T` commodities |
| **J** Forwards | `E` equity · `F` foreign exchange · `C` credit · `R` rates · `T` commodities |
| **K** Strategies | `R` rates · `T` commodities · `E` equity · `C` credit · `F` FX · `Y` mixed assets · `M` others |
| **L** Financing | `L` loan-lease · `R` repurchase agreements · `S` securities lending |
| **T** Referential instruments | `C` currencies · `T` commodities · `R` interest rates · `I` indices · `B` baskets · `D` stock dividends · `M` others |
| **M** Miscellaneous | `C` combined instruments · `M` other assets |

<div class="notice info"><b>Selection, summarised:</b> the group letters above are a summary of the ISO 10962:2021 tables.
Validate codes against the full standard or an authoritative CFI source (ESMA FIRDS, ANNA) before using them
in validation rules.</div>

## Attributes (example: common shares `ES….`)

| Position | Attribute | Values |
|---|---|---|
| 3 | Voting right | `V` voting · `N` non-voting · `R` restricted · `E` enhanced |
| 4 | Ownership / transfer restrictions | `T` restrictions · `U` free |
| 5 | Payment status | `F` fully paid · `O` nil paid · `P` partly paid |
| 6 | Form | `B` bearer · `R` registered · `N` bearer/registered · `M` others |

`ESVUFR` = common share, voting, unrestricted, fully paid, registered. This is the most common equity CFI.

<div class="notice warn"><b>Check the edition.</b> The 2015 and 2021 editions changed several groups and
attributes compared to 2001. Old files contain codes that are invalid today. Store the CFI with its
assignment date and validate against the edition in force at the time.</div>

## Using the CFI

* Use the CFI as a **coarse asset-class taxonomy** that maps consistently across vendors. Many firms derive
  their internal instrument type from it, then refine.
* The CFI **can change** during an instrument's life (for example partly paid → fully paid, or a change of
  form). Keep it effective-dated.
* The CFI is not an industry classification. For the issuer's business use GICS, ICB or NACE. See
  [industry classifications]({{ site.baseurl }}{% link _kb/classifications/industry-classifications.md %}).

## Sources

ISO 10962:2021 · SIX (ISO 10962 maintenance agency) · ANNA · [ESMA FIRDS](https://registers.esma.europa.eu) ·
see also [CFI, FISN, UPI]({{ site.baseurl }}{% link _kb/instrument-identifiers/derivative-identifiers.md %}).
