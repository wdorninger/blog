---
title: "MiFID II / MiFIR and EMIR reference data"
section: regulatory
group: Markets
order: 20
summary: The reference data regulators require for trading and derivatives (FIRDS, ToTV, transparency data, instrument and venue identifiers, LEI rules), and the EMIR / CFTC trade-reporting identifiers.
updated: 2026-11-29
tags: [mifid-ii, mifir, emir, firds, regulatory-reporting, lei]
related: [instrument-identifiers/derivative-identifiers, reference-data/mic-iso-10383, instrument-identifiers/isin, regulatory/regulatory-calendar, regulatory/eu-t1-settlement, fx/fx-regulation]
---

## MiFID II / MiFIR (EU, since January 2018; UK equivalent onshored)

### Instrument reference data: FIRDS

* Trading venues and systematic internalisers send **instrument reference data (RTS 23)** for every
  instrument admitted to trading or traded on a venue, every day.
* ESMA publishes it as **FIRDS** (Financial Instruments Reference Data System): free, daily full and delta
  files, searchable at [ESMA registers](https://registers.esma.europa.eu). The UK FCA runs its own **FCA FIRDS**.
* Key fields: **ISIN**, **CFI**, **FISN**, issuer **LEI**, **MIC** of the venue, dates of admission and
  termination, notional currency, and the underlying, expiry, strike and so on for derivatives.
* FIRDS is the best **free** source for ISIN ↔ issuer LEI ↔ venue MIC for EU-traded instruments.

### Transparency data: FITRS

* ESMA's **FITRS** publishes transparency calculations: liquid market determination, average daily turnover,
  pre- and post-trade **LIS / SSTI** thresholds, the **double volume cap** (DVC, now replaced by a single
  volume cap under the 2024 MiFIR review), and SI calculations.
* These drive whether and when trades must be published.

### Identifier rules

| Requirement | Detail |
|---|---|
| **LEI** | "No LEI, no trade": investment firms must have the LEI of legal-entity clients before trading for them. Issuers need an LEI for their instruments to be traded |
| **ISIN** | Instrument identifier in transaction reports. OTC derivatives ToTV get a DSB `EZ` ISIN |
| **MIC** | Venue of execution (segment MIC). `XOFF` and `XXXX` for off-venue |
| **National IDs for natural persons** | Ranked by country (national ID, passport, CONCAT code) |
| **Clock sync** | RTS 25 (UTC). See [Time zones]({{ site.baseurl }}{% link _kb/market-data/timezones-dst.md %}) |

### 2024 MiFIR review

The MiFIR / MiFID amendments of 2024 (Regulation (EU) 2024/791 and Directive (EU) 2024/790) change both
transparency and reference data. The main data-related steps:

| Date | Change |
|---|---|
| **20–21 Apr 2026** | FIRDS **transparency quantitative reporting** decommissioned (last reporting day 31 March 2026). Venues no longer send transparency data to ESMA, because thresholds become static |
| **1 Sep 2026** | Commission Delegated Regulation (EU) **2025/1003** on **OTC derivatives identifying reference data**: OTC derivatives subject to transparency are identified by **UPI-based reference data ("UPI+")** instead of the daily-issued DSB ISIN. Contract dates such as the expiry or effective date of a swap are *not* part of the identifier |
| **1 Mar 2027** | Single application date for the **derivatives transparency package** (amended RTS 2, package orders, OTC derivatives CTP input/output). ESMA wants the new identifier to apply from this same date |

Consolidated tape providers (CTPs) selected by ESMA:

* **Bonds:** Ediphy (**fairCT**), selected July 2025, authorisation in progress.
* **Shares and ETFs:** **EuroCTP**, authorised July 2026, live since **14 September 2026**.
* **OTC derivatives:** **Etrading Software**, selected July 2026, authorisation in progress.

The RTS 23 reference data changes (adapting FIRDS fields to the new regime) were put on hold by ESMA to
let firms freeze their builds. Check ESMA's MiFIR review page and the FIRDS reporting instructions for the
current field list. See also the [regulatory calendar]({{ site.baseurl }}{% link _kb/regulatory/regulatory-calendar.md %}).

## EMIR (EU) and other trade-reporting regimes

* **EMIR Refit** (live April 2024 in the EU, September 2024 in the UK) moved reporting to **ISO 20022 XML**
  with 200+ fields.
* Core identifiers: **UTI** (trade), **UPI** (product), **ISIN** (where available), **LEI** of both
  counterparties and other parties, **CFI**.
* Similar regimes include CFTC Parts 43/45 (US), ASIC, MAS, JFSA, HKMA and SFTR (securities financing).
  Under the CPMI-IOSCO **Critical Data Elements** (CDE) guidance, they increasingly use the same data
  elements.

See [CFI, FISN, UPI, OTC ISIN and UTI]({{ site.baseurl }}{% link _kb/instrument-identifiers/derivative-identifiers.md %}).

## Reference data checklist

1. A **LEI** for every legal-entity client and issuer, with renewal status monitored (lapsed LEIs).
2. **ISIN, CFI and FISN** for every instrument, plus a DSB ISIN for OTC derivatives traded on venues.
3. **Venue MIC** (segment level) and the operator's LEI.
4. Daily **FIRDS / FITRS** loads to determine ToTV, liquidity and thresholds.
5. **UTI / UPI** generation and storage for derivatives.

## Sources

[ESMA FIRDS and registers](https://registers.esma.europa.eu) · MiFIR RTS 22 (transaction reporting), RTS 23
(reference data), RTS 25 (clock sync) · EMIR Refit validation rules (ESMA) · CPMI-IOSCO CDE guidance ·
FCA FIRDS ·
[ESMA: MiFID II and MiFIR review](https://www.esma.europa.eu/trading/mifid-ii-and-mifir-review) ·
[ESMA: consolidated tape providers](https://www.esma.europa.eu/esmas-activities/markets-and-infrastructure/consolidated-tape-providers) ·
[ESMA final report on derivatives transparency (December 2025)](https://www.esma.europa.eu/press-news/esma-news/esma-finalises-technical-standards-derivatives-transparency-and-otc).
