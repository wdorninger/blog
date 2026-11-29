---
title: "US equity market structure rules: Reg NMS, CAT and securities lending"
section: regulatory
group: Markets
order: 26
summary: "Pending SEC changes that affect US market data: the Reg NMS amendments (half-penny tick, 10 mil access fee cap, tiered round lots, odd-lot data in core data), the market data infrastructure rules, the Consolidated Audit Trail, and Rule 10c-1a securities lending reporting through FINRA SLATE, with their moving dates."
updated: 2026-11-29
tags: [reg-nms, tick-size, round-lot, cat, securities-lending, sec, market-data]
related: [market-data/market-data-feeds-protocols, market-data/level-1-vs-level-2, market-data/market-data-licensing, regulatory/regulatory-calendar]
---

Several SEC rules adopted in 2023–2024 change the **content of US consolidated market data** and add new
reporting feeds. Most have been **postponed at least once**, so this article lists what each rule does and
where to check its current date.

<div class="notice warn"><b>Status changes often.</b> Compliance dates below were current at the time of
writing (November 2026). Check the SEC's rule pages and exemptive orders before planning work.</div>

## Reg NMS amendments (2024): ticks, fees, round lots, odd lots

Adopted 18 September 2024 (Release 34-101070).

| Change | Detail |
|---|---|
| **Half-penny tick** (Rule 612) | NMS stocks priced at **$1.00 or more** with a time-weighted average quoted spread of **$0.015 or less** quote in **$0.005** increments. Others stay at $0.01. Re-evaluated twice a year. About 1,800 stocks were expected to qualify |
| **Access fee cap** (Rule 610) | Lowered from 30 mils to **10 mils** ($0.001) per share for protected quotes at $1.00 or more. Fees must be **determinable at the time of execution** |
| **Round lot definition** | Tiered by price: **100 shares** up to $250, **40 shares** $250.01–$1,000, **10 shares** $1,000.01–$10,000, **1 share** above $10,000. Re-assigned each month (later twice yearly) |
| **Odd-lot information** | The **best odd-lot order** (better priced than the NBBO) becomes part of **core data** distributed by the SIPs |

**Status:** the original compliance date of 3 November 2025 for the tick and fee changes was moved by SEC
exemptive relief to the **first business day of November 2026**. Industry (SIFMA) asked for a further delay
until the SEC finishes its review of the Order Protection Rule (Rule 611). Check the current position.

### Data impact

* **Tick size tables per symbol** that change twice a year: store the effective date with each tick regime.
* **Round lot size per symbol** that changes with price: it affects the NBBO, protected quotes and the
  definition of "odd lot" in trade data.
* SIP feeds (CTA and UTP) carry **new fields** for odd-lot quotes. See
  [market data feeds]({{ site.baseurl }}{% link _kb/market-data/market-data-feeds-protocols.md %}).
* Exchange **fee schedules** and rebate models change, and so does the cost of
  [market data licences]({{ site.baseurl }}{% link _kb/market-data/market-data-licensing.md %}) for some venues.

## Market data infrastructure (2020) and competing consolidators

The 2020 **Market Data Infrastructure** rule expands core data (depth of book, auction information, odd lots)
and allows **competing consolidators** to replace the exclusive SIPs. Implementation has been slow. The
round-lot and odd-lot parts were brought forward by the 2024 amendments.

## Consolidated Audit Trail (CAT)

* CAT (operated by FINRA CAT LLC under an NMS plan) records **every order, quote, route and execution** in US
  equities and options, linked to customers.
* **Customer data**: in 2025 the SEC granted exemptive relief so that names, addresses and years of birth of
  natural persons are no longer reported. Customer IDs are still assigned.
* Costs and funding have been disputed in court. Firms report with **FDID** (firm designated ID) and
  **CCID**, plus LEIs for legal entities.

## Securities lending reporting: Rule 10c-1a

| | |
|---|---|
| Rule | SEC Rule 10c-1a (adopted October 2023) |
| What | Lenders (and agents) report each **covered securities loan** and changes to **FINRA**, which publishes loan-level and aggregate data |
| System | **FINRA SLATE** (Securities Lending and Transparency Engine) |
| Dates | Originally January 2026. Moved to September 2026, then to **28 September 2028** according to FINRA's SLATE page |
| Data | Security identifier (CUSIP, ISIN or FIGI), loan amount, rates and fees, collateral type, term, borrower type, venue |

The related short-position reporting rule (13f-2, Form SHO) was also delayed and challenged in court.

## Sources

[SEC: Reg NMS final rule 34-101070 fact sheet](https://sec.gov/files/34-101070-fact-sheet.pdf) ·
[Federal Register: Reg NMS minimum pricing increments (8 October 2024)](https://www.federalregister.gov/documents/2024/10/08/2024-21867/regulation-nms-minimum-pricing-increments-access-fees-and-transparency-of-better-priced-orders) ·
[SIFMA: request to extend tick size and access fee compliance dates](https://www.sifma.org/advocacy/letters/supplemental-request-for-immediate-extension-of-tick-size-and-access-fee-compliance-dates) ·
[CAT NMS Plan](https://www.catnmsplan.com/) ·
[FINRA SLATE](https://www.finra.org/filing-reporting/slate).
