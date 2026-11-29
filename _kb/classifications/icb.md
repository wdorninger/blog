---
title: "ICB: Industry Classification Benchmark"
section: classifications
group: Industry
order: 22
summary: FTSE Russell's industry classification covering its four levels (11 industries, 20 supersectors, 45 sectors, 173 subsectors), 8-digit codes, the 2019 restructure that absorbed Russell Global Sectors, legacy 4-digit codes, and who uses it.
updated: 2026-11-29
tags: [icb, ftse-russell, lseg, industry-classification, sectors]
related: [classifications/industry-classifications, classifications/gics, classifications/trbc, classifications/bics]
---

The **Industry Classification Benchmark (ICB)** is the market classification run by **FTSE Russell** (part of
LSEG). It is used for FTSE and Russell indices, by many European and emerging-market exchanges to sector
their listed companies, and by asset managers and data vendors. Within Europe it is the main alternative to
[GICS]({{ site.baseurl }}{% link _kb/classifications/gics.md %}).

## At a glance

| | |
|---|---|
| Owner | FTSE Russell (LSEG) |
| Launched | 2005, by Dow Jones and FTSE. It replaced their legacy classifications on 3 January 2006 |
| Ownership history | Dow Jones sold its 50% stake in 2011, leaving FTSE as owner |
| Current structure | ICB as restructured in 2019, including the integration of **Russell Global Sectors** (RGS) |
| Levels | Industry (11) › Supersector (20) › Sector (45) › Subsector (173) |
| Codes | 8 digits, nested 2 + 2 + 2 + 2 |
| Unit classified | Company (one subsector per company) |
| Licence | Structure and ground rules are published. Company-level classification data is licensed |

## Structure and codes

Each level adds two digits, so the parent codes are prefixes of the subsector code:

| Level | Count | Digits | Example |
|---|---|---|---|
| Industry | 11 | 2 | `10` Technology |
| Supersector | 20 | 4 | `1010` Technology |
| Sector | 45 | 6 | `101010` Software and Computer Services |
| Subsector | 173 | 8 | `10101015` Software |

## Industries and supersectors

| Code | Industry | Supersectors |
|---|---|---|
| `10` | Technology | Technology |
| `15` | Telecommunications | Telecommunications |
| `20` | Health Care | Health Care |
| `30` | Financials | Banks · Financial Services · Insurance |
| `35` | Real Estate | Real Estate |
| `40` | Consumer Discretionary | Automobiles and Parts · Consumer Products and Services · Media · Retail · Travel and Leisure |
| `45` | Consumer Staples | Food, Beverage and Tobacco · Personal Care, Drug and Grocery Stores |
| `50` | Industrials | Construction and Materials · Industrial Goods and Services |
| `55` | Basic Materials | Basic Resources · Chemicals |
| `60` | Energy | Energy |
| `65` | Utilities | Utilities |

## How companies are classified

FTSE Russell allocates each company to one **subsector**. The allocation follows a documented research
process: the main input is the company's **sources of revenue**, supported by other public information
such as annual reports. Reclassifications happen after corporate events such as mergers and disposals, or
when the business mix changes. They are announced in advance for index purposes.

## The 2019 restructure

The 2019 version was the first major change since 2005. It integrated Russell Global Sectors (used for the
Russell US indices) and changed the structure:

| | Legacy ICB (to 2019) | ICB 2019 |
|---|---|---|
| Industries | 10 | 11 (Real Estate split out of Financials; Telecommunications kept; Oil & Gas renamed Energy; Consumer Goods / Consumer Services reorganised into Discretionary and Staples) |
| Supersectors | 19 | 20 |
| Sectors | 41 | 45 |
| Subsectors | 114 | 173 |
| Codes | 4 digits (for example `9537` Software, industry `9000` Technology) | 8 digits (for example `10101015` Software) |

FTSE Russell moved its indices to the new structure in stages after 2019 (the main switch was in 2021).
Because the old 4-digit and new 8-digit codes look completely different, **store the code with its version**
and use FTSE Russell's legacy-to-new mapping for history.

## Who uses ICB

FTSE Russell lists exchanges using ICB to categorise listed companies, including the **London Stock
Exchange, Euronext, Nasdaq Nordic and Baltic (NASDAQ OMX), Johannesburg Stock Exchange, SIX Swiss Exchange,
Borsa Italiana, Athens Exchange, Cyprus Stock Exchange and Boursa Kuwait**. STOXX used ICB for its sector
indices for many years.

## Gotchas for reference data

<div class="notice warn"><ul>
<li><b>ICB ≠ GICS.</b> Sector names overlap ("Technology", "Consumer Discretionary") but definitions and company assignments differ. Never merge the two in one column.</li>
<li><b>Two code sets.</b> Legacy 4-digit codes still appear in older vendor feeds and exchange files.</li>
<li><b>Exchange vs FTSE Russell assignment.</b> An exchange's ICB code in its listing file can differ from FTSE Russell's index classification, depending on timing and on who assigned it. Keep the source.</li>
</ul></div>

## Sources

[FTSE Russell: Industry Classification Benchmark (ICB)](https://www.lseg.com/en/ftse-russell/industry-classification-benchmark-icb)
(structure, ground rules and taxonomy overview downloads) ·
[Wikipedia: Industry Classification Benchmark](https://en.wikipedia.org/wiki/Industry_Classification_Benchmark) ·
[STOXX guide to industry classifications](https://www.stoxx.com/documents/stoxxnet/Documents/News/2025/December/Guide_to_Industry_Classifications_used_by_STOXX_Ltd.pdf).
