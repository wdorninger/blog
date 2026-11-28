---
title: "GICS"
section: classifications
group: Industry
order: 20
summary: The Global Industry Classification Standard, covering its four-level 8-digit structure, the 11 sectors and their codes, the 2018 and 2023 revisions, and how to store GICS history.
updated: 2026-11-28
tags: [gics, msci, sp-dji, industry-classification, sectors]
related: [classifications/industry-classifications, classifications/nace]
---

The **Global Industry Classification Standard** was created in 1999 by **MSCI** and **S&P Dow Jones
Indices**. It is the dominant sector scheme for equity investing: S&P 500 and MSCI index sectors, most
asset managers' sector reports, and sector ETFs.

## Structure

| Level | Count (2023 structure) | Code digits | Example |
|---|---|---|---|
| Sector | 11 | 2 | `45` Information Technology |
| Industry group | 25 | 4 | `4510` Software & Services |
| Industry | 74 | 6 | `451030` Software |
| Sub-industry | 163 | 8 | `45103010` Application Software |

Each company is assigned **one** sub-industry, based mainly on **revenue**, with earnings and market
perception as secondary criteria. Classifications are reviewed at least annually and after major corporate
events.

## Sectors

| Code | Sector |
|---|---|
| `10` | Energy |
| `15` | Materials |
| `20` | Industrials |
| `25` | Consumer Discretionary |
| `30` | Consumer Staples |
| `35` | Health Care |
| `40` | Financials |
| `45` | Information Technology |
| `50` | Communication Services |
| `55` | Utilities |
| `60` | Real Estate |

## Revisions

| Year | Change |
|---|---|
| 2016 | **Real Estate** (`60`) split out of Financials as the 11th sector |
| 2018 | **Telecommunication Services** renamed and broadened to **Communication Services** (`50`). Media and interactive media/internet companies (for example Alphabet and Meta) moved in from IT and Consumer Discretionary |
| 2023 | Transaction and payment processors moved from IT to **Financials**. Several retail sub-industries reorganised (for example Consumer Staples merchandise retail), and other changes |

<div class="notice warn"><b>Revisions break time series.</b> A sector performance history across 2018 or 2023
mixes old and new definitions unless you store the classification history and recompute. Keep GICS
effective-dated per company, and record the GICS structure version.</div>

## Data and licensing

* The GICS **structure** (codes and names, with definitions) is published free by MSCI and S&P DJI.
  Company-level **assignments** are licensed, delivered through MSCI, S&P (Capital IQ, Compustat) and data
  vendors (for example Bloomberg fields `GICS_SECTOR`, `GICS_SUB_INDUSTRY`).
* Codes are stable integers. Names change, so store the code and look up the name per structure version.

## Sources

[MSCI GICS](https://www.msci.com/our-solutions/indexes/gics) ·
[S&P DJI GICS](https://www.spglobal.com/spdji/en/landing/topic/gics/) · GICS methodology book and structure
change announcements.
