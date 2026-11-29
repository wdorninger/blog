---
title: "Market data licensing"
section: market-data
group: Licensing
order: 60
summary: How exchange and vendor market data is licensed covering display vs non-display use, professional vs non-professional users, derived data, redistribution, delayed and end-of-day data, usage reporting and audits, and the EU rules on reasonable commercial basis (RTS 2025/1156, 2021 ESMA guidelines withdrawn in 2026).
updated: 2026-11-29
tags: [market-data, licensing, exchange-fees, non-display, mifid-ii]
related: [market-data/level-1-vs-level-2, market-data/price-types-and-hierarchies, reference-data/data-providers, regulatory/mifir-emir-reference-data]
---

Market data costs are often a firm's second-largest technology spend after staff. Most of the cost is
**licences** rather than delivery: the exchange (or index provider, or vendor) charges for **who** uses the
data, **how** it is used, and **whether** it is passed on. A data platform that cannot say which users and
applications consume which feeds cannot comply with these licences.

## Who charges

| Party | Charges for |
|---|---|
| **Exchanges / trading venues** | Real-time and delayed data from their markets, per user and per use. Passed through by vendors |
| **Index providers** | Index values, constituents and weights, and above all **derived use** (creating products on an index) |
| **Vendors** (Bloomberg, LSEG, ICE, FactSet …) | Their terminal or feed, their own content (BVAL, evaluated prices, reference data), and redistribution |
| **Benchmark administrators** | Use of benchmarks in financial contracts (for example IBOR / RFR term rates, fixings) |
| **Rating agencies, identifier issuers** | Ratings data, CUSIP, SEDOL and similar licences |

## The main licence dimensions

| Dimension | Meaning |
|---|---|
| **Display** | A person sees the data on a screen. Charged **per user** (or per device / access ID) |
| **Non-display** | A machine uses the data: algorithmic trading, order routing, risk, valuation, portfolio management. Charged per firm or per category (often by use case: trading platform, algo, other) |
| **Professional vs non-professional** | Retail (non-professional) users pay much lower fees. Each exchange defines who qualifies |
| **Real-time / delayed / end-of-day** | Delayed (typically 15 minutes) and EOD data are cheaper or free. EOD prices for valuation may still need a licence |
| **Derived data** | New values computed from exchange data (indices, analytics, fair values). Often needs a separate licence, especially if published |
| **Redistribution** | Passing data to clients or third parties, inside or outside the firm. Needs a vendor / distributor agreement |
| **Enterprise licence** | A flat fee for unlimited internal use, offered by some exchanges and vendors |

## Usage reporting and audits

* Users and devices must be **reported** to vendors and exchanges, usually monthly. Non-display use is
  **declared** per application.
* Exchanges and vendors **audit** customers (typically every few years, with look-back periods). Findings of
  unreported users or uses can lead to back-billing plus interest.
* **Entitlement systems** (DACS for LSEG, EMRS for Bloomberg, and inventory tools such as TRG, MDSL, Calero,
  Screen) are the evidence. Every application that reads a feed needs an entitlement record.

<div class="notice warn"><b>Reference data counts too.</b> Prices stored in a security master and copied to
downstream systems are redistribution under many contracts. Track the <b>source</b> of every price and keep
licence attributes (redistributable, display only, internal use) with the data.</div>

## EU rules: reasonable commercial basis

MiFID II / MiFIR require trading venues, APAs and consolidated tape providers to publish market data on a
**reasonable commercial basis** (RCB), and to make it available **free of charge 15 minutes** after
publication.

* **2021:** ESMA published guidelines on the market data obligations (cost-based fees, per-user charging,
  standardised disclosure of prices and terms).
* **2025:** the Commission adopted **regulatory technical standards on RCB**, Delegated Regulation
  **(EU) 2025/1156**, which **entered into force on 23 November 2025**. Providers authorised before that date
  have until **22 August 2026** to align existing contracts.
* **February 2026:** ESMA **withdrew the 2021 guidelines** with immediate effect, because the RTS now covers
  the subject.
* The 2024 MiFIR review also introduces **consolidated tapes** (bonds first, then equities and ETFs), which
  will change how much EU market data has to be bought from each venue.

The UK FCA and the US SEC have their own regimes (the FCA wholesale data market study and the SEC's market
data infrastructure rules for the US SIPs).

## Practical checklist

1. **Inventory** every feed, terminal and file, with its contract, cost and owner.
2. **Map consumers**: users (display) and applications (non-display) per data source and exchange.
3. **Classify use** per application: trading, risk, valuation, client reporting, redistribution.
4. Keep **licence attributes** with the data in the security and price master.
5. **Report** on time and reconcile to invoices. Prepare audit evidence continuously, not at audit time.

## Sources

[ESMA: simplification of MiFID II / MiFIR market data obligations (Feb 2026)](https://www.esma.europa.eu/press-news/esma-news/esma-simplifies-mifid-ii-mifir-obligations-market-data) ·
[Delegated Regulation (EU) 2025/1156 (RTS on RCB)](https://eur-lex.europa.eu/eli/reg_del/2025/1156/oj/eng) ·
[ESMA final report on market data obligations (2021)](https://www.esma.europa.eu/sites/default/files/library/esma70-156-4305_final_report_mifid_ii_mifir_obligations_on_market_data.pdf) ·
exchange market data policies (for example CME, Nasdaq, NYSE, Deutsche Börse, LSEG price lists and
non-display policies).
