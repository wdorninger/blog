---
title: "FRTB and the Basel III market risk rules"
section: regulatory
group: Banking
order: 12
summary: "The Fundamental Review of the Trading Book in the EU (CRR3, applying 1 January 2027 with temporary relief to 2029) and the US Basel III re-proposal (March 2026): standardised and internal-model approaches, the risk factor eligibility test, non-modellable risk factors, and the market data history and real-price observations FRTB needs."
updated: 2026-11-29
tags: [frtb, basel-iii, crr3, market-risk, risk-factors, market-data]
related: [regulatory/bcbs-239, market-data/market-data-quality, market-data/yield-curve-construction, data-management/open-source-risk-engine, regulatory/regulatory-calendar]
---

The **Fundamental Review of the Trading Book** (FRTB) is the Basel Committee's market risk framework (final
2019). It replaces VaR-based capital with a more risk-sensitive standardised approach and a stricter
internal-model approach. For data teams it is the most **market-data-hungry** prudential rule: it needs
sensitivities by risk factor, long clean histories, and proof that each risk factor is backed by real prices.

## Status

| Region | Status |
|---|---|
| **EU** | CRR3 (Regulation (EU) 2024/1623). Market risk postponed twice by Delegated Regulation (EU) 2025/1496 to **1 January 2027**. A June 2026 delegated act adds **temporary relief** (including a multiplier to offset capital increases) until the end of 2029 |
| **US** | The 2023 "Basel III endgame" proposal was withdrawn. A **re-proposal** was issued on 19 March 2026 (comments closed 18 June 2026) and covers market risk. Not final as of November 2026 |
| **UK** | PRA Basel 3.1: standardised approach from 2027, internal models later |

## The approaches

| Approach | Content | Data |
|---|---|---|
| **Standardised approach (SA)** | **Sensitivities-based method** (delta, vega, curvature per risk class), **default risk charge** (DRC), **residual risk add-on** (RRAO) | Sensitivities per regulatory bucket, issuer credit quality and seniority, sector, instrument classification |
| **Internal models approach (IMA)** | **Expected shortfall** at 97.5% with liquidity horizons (10 to 120 days), stressed calibration, desk-level approval | Long histories (including a stress period), P&L series |
| **Desk tests** | **P&L attribution test** (risk model vs front-office P&L) and **backtesting** | Clean, aligned daily P&L and market data |
| **Simplified SA** | For smaller trading books (the old Basel 2.5 standardised rules, scaled) | Less |

The **boundary** between trading book and banking book is stricter, with presumptive lists of instruments
for each.

## Risk factor eligibility test (RFET)

A risk factor can be modelled in IMA only if it has enough **real price observations**:

* at least **24 observations in the previous 12 months**, with **no 90-day period with fewer than 4**, **or**
* at least **100 observations** in the previous 12 months.

Real prices are actual trades, committed quotes or prices from a third-party vendor that pools such
observations. Risk factors that fail are **non-modellable risk factors (NMRF)** and get a capital charge from
**stressed scenarios**, which is expensive. That has created **observation-pooling services** run by data
vendors (for example from S&P Global, ICE, LSEG and Bloomberg) and banks' own pooling.

## Market data requirements

| Need | Detail |
|---|---|
| **Risk factor taxonomy** | Map every curve point, vol surface node and spread to a regulatory risk class, bucket and tenor |
| **History** | At least a year of daily data for the RFET, and a stress period (often 2007–2008) for ES calibration |
| **Real price observations** | Store trades and committed quotes with timestamp, source, and the risk factor they map to |
| **Issuer data** | Credit quality, sector and seniority for the DRC and credit spread buckets. See [industry classifications]({{ site.baseurl }}{% link _kb/classifications/industry-classifications.md %}) |
| **Proxies** | Documented proxies for missing data, with the proxy rule versioned |
| **Quality and lineage** | Data quality checks and lineage that meet [BCBS 239]({{ site.baseurl }}{% link _kb/regulatory/bcbs-239.md %}) |

See also [market data quality]({{ site.baseurl }}{% link _kb/market-data/market-data-quality.md %}) and
[yield curve construction]({{ site.baseurl }}{% link _kb/market-data/yield-curve-construction.md %}).
ORE can produce the sensitivities (deltas, vegas, curvature scenarios) that feed an SA calculation (see
[ORE]({{ site.baseurl }}{% link _kb/data-management/open-source-risk-engine.md %})).

## Sources

[BCBS: Minimum capital requirements for market risk (2019)](https://www.bis.org/bcbs/publ/d457.htm) ·
[EUR-Lex: Delegated Regulation (EU) 2025/1496](https://eur-lex.europa.eu/eli/reg_del/2025/1496/oj) ·
[European Commission: temporary adjustments to market risk rules (June 2026)](https://finance.ec.europa.eu/news/commission-adopts-temporary-adjustments-basel-iii-market-risk-rules-safeguard-eu-banks-2026-06-04_en) ·
[EBA statement on FRTB](https://eba.europa.eu/sites/default/files/2025-08/c2031e45-60fd-47f3-b0b9-9a2011aec396/EBA%20Statement%20of%20FRTB.pdf) ·
[Simpson Thacher: Basel III endgame re-proposal (March 2026)](https://www.stblaw.com/about-us/publications/view/2026/03/20/basel-iii-endgame-evolution-banking-agencies-propose-major-capital-overhaul-again).
