---
title: "BCBS 239: risk data aggregation and reporting"
section: regulatory
group: Banking
order: 10
summary: The Basel Committee's 14 principles for risk data aggregation and risk reporting, what they mean for reference data (golden sources, lineage, reconciliation, timeliness), and the related Basel III / FRTB data requirements.
updated: 2026-11-28
tags: [bcbs-239, basel, risk-data, data-governance, lineage]
related: [regulatory/mifir-emir-reference-data, regulatory/esg-data, data-management/fuzzy-matching, market-data/market-data-quality, regulatory/frtb-basel-iii-market-risk, regulatory/eu-ai-act-financial-data]
---

**BCBS 239** is the Basel Committee on Banking Supervision's *Principles for effective risk data aggregation
and risk reporting* (January 2013). After 2008, supervisors found that banks could not quickly aggregate
exposures by counterparty, sector or country, mostly because of inconsistent reference data. The principles
apply to **global systemically important banks** (G-SIBs) and are widely applied to domestic systemically
important banks (D-SIBs) too.

## The 14 principles

| # | Group | Principle | Reference data implication |
|---|---|---|---|
| 1 | Governance & infrastructure | **Governance**: board-approved framework | Data owners for entity, instrument and market data domains |
| 2 | | **Data architecture and IT infrastructure** | Golden sources, single identifiers, documented taxonomies |
| 3 | Risk data aggregation | **Accuracy and integrity**: reconciled, largely automated | Reconcile reference data to sources. Minimise manual adjustments |
| 4 | | **Completeness**: all material exposures | Every counterparty mapped to a legal entity (LEI) and its hierarchy |
| 5 | | **Timeliness**: also in stress | Reference data must be ready before the risk run |
| 6 | | **Adaptability**: ad-hoc and stress requests | Flexible hierarchies (by sector, country of risk, parent) |
| 7 | Risk reporting | **Accuracy** of reports | Data quality metrics and tolerances |
| 8 | | **Comprehensiveness** | Coverage of all risk types |
| 9 | | **Clarity and usefulness** | Consistent definitions (data dictionary) |
| 10 | | **Frequency** | |
| 11 | | **Distribution** | |
| 12 | Supervisory review | **Review** by supervisors | Evidence: lineage, controls, DQ reports |
| 13 | | **Remedial actions** | |
| 14 | | **Home / host cooperation** | |

## What it means in practice

* **Golden sources and ownership** for counterparties, legal hierarchies, instruments, prices and FX rates,
  with documented upstream sources (GLEIF, registers, vendors).
* **Identifiers:** LEI for counterparties, consistent instrument identifiers, ISO country and currency codes
  (see [entity identifiers]({{ site.baseurl }}{% link _kb/entity-identifiers/overview.md %}) and
  [instrument identifiers]({{ site.baseurl }}{% link _kb/instrument-identifiers/overview.md %})).
* **Data lineage** from source to report, with transformations documented.
* **Data quality management:** dimensions (completeness, accuracy, timeliness, consistency), thresholds,
  issue management.
* **Reconciliation** between risk, finance and regulatory reports.

<div class="notice warn"><b>Still a weak spot.</b> The Basel Committee's progress reports (most recently in
2023) found that most G-SIBs were still not fully compliant a decade after the 2016 deadline. In 2024 the ECB
published a guide on effective risk data aggregation and risk reporting, raising supervisory expectations in
the euro area.</div>

## Related Basel requirements with reference data impact

| Requirement | Data needs |
|---|---|
| **FRTB** (Basel III market risk) | Risk factor eligibility (real-price observations), instrument classification into desks and buckets, sector and credit quality per issuer, liquidity horizons |
| **Large exposures** | Groups of connected clients, so complete legal hierarchies (parent / ultimate parent) |
| **SA-CCR / counterparty risk** | Netting sets, collateral, counterparty data |
| **Credit risk (IRB / standardised)** | External ratings mapping (ECAI), sector, country, SME flags |
| **Pillar 3 disclosures** | Consistent classification across reports |

## Sources

[BCBS 239 (bis.org/publ/bcbs239.htm)](https://www.bis.org/publ/bcbs239.htm) · BCBS progress reports on
adoption of the principles · ECB Guide on effective risk data aggregation and risk reporting (2024) ·
Basel Framework (bis.org/basel_framework).
