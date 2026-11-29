---
title: "US Treasury clearing mandate"
section: regulatory
group: Markets
order: 24
summary: "The SEC rule requiring central clearing of US Treasury cash and repo trades (compliance 31 December 2026 for cash, 30 June 2027 for repo): who is in scope, eligible and excluded transactions, access models (sponsored, agent, done-away), and the counterparty and trade flags firms need."
updated: 2026-11-29
tags: [treasury-clearing, sec, ficc, repo, us-treasuries, clearing]
related: [regulatory/regulatory-calendar, entity-identifiers/overview, regulatory/fdta-joint-data-standards, regulatory/eu-t1-settlement]
---

The US Treasury market (around $29 trillion of marketable debt) is the world's benchmark bond market, but
much of it, especially bilateral repo, is not centrally cleared. After the March 2020 "dash for cash", the
SEC adopted rules in **December 2023** to require clearing through a **covered clearing agency** (CCA) for
most secondary-market Treasury trades.

## At a glance

| | |
|---|---|
| Rule | SEC Release 34-99149 (December 2023), amending Rule 17ad-22(e)(18) and Rule 15c3-3 |
| CCAs | **FICC** (DTCC) today. Other clearing agencies (for example CME Securities Clearing and ICE) have applied or been approved to clear Treasuries |
| Cash trades | Compliance **31 December 2026** |
| Repo | Compliance **30 June 2027** |
| Earlier steps | CCA risk management and customer asset protection: 2025 |

The SEC extended the dates by one year in February 2025 and said it does not intend to extend them again.
Some exemptive relief requests (inter-affiliate repo, extraterritorial trades) were still open in 2026.

## What must be cleared

A **direct participant** of a CCA must submit for clearing:

| Type | Eligible secondary market transactions |
|---|---|
| **Repo and reverse repo** | All repo with Treasury collateral entered into by a direct participant |
| **Cash purchases and sales** | Trades by an **interdealer broker** that is a direct participant, and trades between a direct participant and a **registered broker-dealer**, government securities dealer or **hedge fund / leveraged account** |

### Exclusions

* Trades with **central banks**, **sovereign entities**, **international financial institutions** and
  **natural persons**.
* Trades with a **state or local government** (excluded from the repo requirement).
* Trades already cleared at another clearing organisation (for example a derivatives CCP for futures-related
  deliveries).
* Inter-affiliate repo: subject to pending relief. Check the latest SEC statements.

## Access models

| Model | How it works |
|---|---|
| **Direct membership** | Bank or dealer is a FICC netting member |
| **Sponsored** | A sponsoring member submits trades it executes with its sponsored clients (done-with) |
| **Agent clearing** | An agent clearing member submits trades for customers, on an omnibus basis |
| **Done-away** | The client executes with one dealer and clears through another |

## Data and operations

| Need | Detail |
|---|---|
| **Counterparty classification** | Broker-dealer, hedge fund / leveraged account, central bank, sovereign, IFI, state or local government, affiliate. Drives whether a trade must be cleared |
| **Entity identifiers** | LEI, and the CCA member and sponsored-member account IDs. See [entity identifiers]({{ site.baseurl }}{% link _kb/entity-identifiers/overview.md %}) |
| **Affiliate hierarchy** | Needed to apply any inter-affiliate exemption |
| **Instrument data** | CUSIP, Treasury type (bill, note, bond, TIPS, FRN, STRIPS), on-the-run status |
| **Trade flags** | Clearing-eligible, exempt reason, clearing model, CCA, done-away clearing broker |
| **Margin and segregation** | Customer margin segregated under the amended Rule 15c3-3 (broker-dealers can now count it as a debit in the reserve formula) |

## Sources

[SEC: Treasury clearing implementation](https://www.sec.gov/securities-topics/treasury-clearing-implementation) ·
[SEC final rule (S7-23-22)](https://www.sec.gov/rules-regulations/2023/12/s7-23-22) ·
[Federal Register: extension of compliance dates (4 March 2025)](https://www.govinfo.gov/content/pkg/FR-2025-03-04/html/2025-03351.htm) ·
SIFMA: Treasury clearing resources ·
[DTCC FICC](https://www.dtcc.com/clearing-services/ficc-gov).
