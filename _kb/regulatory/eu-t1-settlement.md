---
title: "EU T+1 settlement (October 2027)"
section: regulatory
group: Markets
order: 22
summary: "The EU move from T+2 to T+1 on 11 October 2027 (Regulation (EU) 2025/2075 amending CSDR): scope and exemptions, the settlement discipline deadlines (allocations and confirmations by 23:00 CET on trade date from December 2026), lessons from US T+1, and the reference data that must be right first time: SSIs, calendars, FX and securities lending."
updated: 2026-11-29
tags: [t-plus-1, csdr, settlement, ssi, eu, post-trade]
related: [market-data/trading-settlement-calendars, fx/fx-settlement-cls, fx/fx-spot-value-dates, regulatory/regulatory-calendar, regulatory/mifir-emir-reference-data]
---

From **11 October 2027**, trades in transferable securities executed on EU trading venues settle on **T+1**
instead of T+2. The UK and Switzerland have announced the same date. With one day less, there is no time to
fix a wrong settlement instruction, so **reference data quality becomes a settlement-efficiency issue**.

## At a glance

| | |
|---|---|
| Legal basis | Regulation (EU) **2025/2075** of 8 October 2025 amending CSDR Article 5(2) (OJ 14 October 2025) |
| Settlement discipline | Delegated Regulation (EU) **2026/1536** amending RTS 2018/1229, plus revised ESMA guidelines |
| Go-live | **11 October 2027** (a Monday) |
| Governance | EU T+1 Industry Committee: high-level roadmap (June 2025) and handbook |
| Precedent | US, Canada and Mexico moved to T+1 in May 2024 |

## Scope and exemptions

* **In scope:** transactions in transferable securities (shares, bonds, ETFs and so on) **executed on a
  trading venue** that settle in a CSD and are currently T+2.
* **Already outside** and still excluded: privately negotiated trades executed on a venue, bilateral trades
  reported to a venue, and the first transaction when securities are initially recorded at a CSD (primary
  market).
* **Exempt:** securities financing transactions documented as one transaction with two legs: securities
  lending and borrowing, buy-sell-backs and sell-buy-backs, and repos.
* OTC trades are not legally bound, but in practice follow the market convention.

## Phased deadlines

| Date | Change |
|---|---|
| **7 Dec 2026** | Shorter pre-settlement deadlines (allocations, confirmations); revised ESMA guidelines apply |
| **1 Jul 2027** | Most changes to how CSDs report and publish settlement fails |
| **11 Oct 2027** | T+1 go-live; IT-dependent requirements (CSD settlement-efficiency functions) |

### Allocation and confirmation deadlines (settlement discipline RTS)

* **Professional clients** send written allocations and confirmations as soon as possible and **by 23:00 CET
  on trade date**.
* **Retail clients**: the relevant settlement information by **23:00 CET on trade date**.
* Investment firms confirm receipt within **two hours**. If the allocation arrives less than an hour before
  close of business, receipt must be confirmed within an hour of the next business day's opening.
* From 11 October 2027, CSDs require participants to send **settlement instructions by 23:59 CET on trade
  date** where feasible.
* Communication must be **electronic, machine-readable and standardised** (ISO 15022 / ISO 20022), with
  exceptions only for documented outages.

## Lessons from US T+1 (May 2024)

* Same-day **affirmation** rates (DTCC) rose above 90%, and fails did not materially increase.
* The pain points were **FX funding** for foreign investors, **securities lending recalls**, and
  **late or wrong SSIs**.
* Firms that automated SSI management and moved allocations to trade date coped best.

## Reference data that must be right on trade date

| Data | Why it matters at T+1 |
|---|---|
| **SSIs** (standing settlement instructions): place of settlement (CSD BIC), custodian, safekeeping account, PSET | No time to repair a wrong instruction. Use central SSI databases (for example DTCC ALERT, Swift SSI) and validate against counterparty LEI |
| **Settlement calendars** | T+1 depends on the TARGET2-Securities, CSD and currency calendars. See [trading and settlement calendars]({{ site.baseurl }}{% link _kb/market-data/trading-settlement-calendars.md %}) |
| **Settlement cycle per instrument and venue** | Store the cycle per market (EU T+1, some markets still T+2) rather than assuming one value |
| **ISIN, place of trade (MIC), place of settlement** | Matching fields in settlement instructions |
| **FX settlement** | Foreign investors must buy EUR for T+1 settlement. CLS settles on value date, and the CLS cut-off makes same-day FX hard. See [FX settlement]({{ site.baseurl }}{% link _kb/fx/fx-settlement-cls.md %}) |
| **Corporate action record dates** | Ex-date and record date move closer together (record date = ex-date + 1 business day) |
| **Securities lending** | Recalls must be issued earlier. Lendable inventory must be current |

## Settlement discipline (CSDR)

CSDR **cash penalties** for fails stay. The mandatory buy-in regime was reformed in the 2023 CSDR Refit and
remains a last resort. ESMA reviews the penalty rates as part of T+1.

## Sources

[European Commission: shorter settlement cycle](https://finance.ec.europa.eu/news/shorter-settlement-cycle-2025-07-03_en) ·
[AMF: settlement cycle T+1](https://www.amf-france.org/en/news-publications/depth/settlement-cycle-t1) ·
[Arthur Cox: getting set for T+1](https://www.arthurcox.com/insights/getting-set-for-t1-key-changes-and-compliance-dates/) ·
[EU T+1 Industry Committee](https://eu-t1.eu/) ·
[Deutsche Börse: T+1 settlement cycle](https://www.deutsche-boerse.com/dbg-en/about-us/regulation/regulation-post-trading/t-1-settlement-cycle/T-1-Settlement-Cycle--4041126).
