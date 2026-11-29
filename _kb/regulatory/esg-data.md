---
title: "ESG data and disclosure regulation"
section: regulatory
group: Sustainability
order: 30
summary: The ESG reference data landscape, covering SFDR and PAI indicators, the EU Taxonomy, CSRD/ESRS, ISSB standards, the European ESG Template, ESG ratings regulation and providers, and how ESG data links to entity and instrument identifiers.
updated: 2026-11-29
tags: [esg, sfdr, csrd, eu-taxonomy, issb, esg-ratings]
related: [regulatory/bcbs-239, entity-identifiers/overview, classifications/industry-classifications, regulatory/esap, regulatory/regulatory-calendar]
---

ESG data is mostly **entity-level** data (emissions, policies, controversies, revenue by activity) that has to
be mapped to **instruments** and **portfolios**. That makes it an entity-identifier and hierarchy problem
first: LEI, parent and ultimate parent, and ISIN-to-issuer mapping.

<div class="notice warn"><b>Moving target.</b> EU sustainability rules were substantially revised in 2025
(the "Omnibus" simplification: delayed CSRD waves, narrower scope, a simplified Taxonomy, and an SFDR review).
Check the current legal status before relying on dates or scope below.</div>

## EU framework

| Regulation | Who | What it requires | Data |
|---|---|---|---|
| **SFDR** (Sustainable Finance Disclosure Regulation, 2019/2088) | Asset managers, insurers, advisers | Product classification (Article 6 / 8 / 9) and entity-level disclosures | **Principal Adverse Impact (PAI)** indicators: 14 mandatory (GHG emissions scope 1–3, carbon footprint, GHG intensity, fossil-fuel exposure, gender pay gap, board diversity, controversial weapons …) plus optional ones |
| **EU Taxonomy** (2020/852) | Large companies and financial firms | Share of turnover, CapEx and OpEx that is *eligible* and *aligned* with environmental objectives | Activity codes (often mapped from **NACE**), alignment percentages |
| **CSRD** / **ESRS** | Large and listed companies, phased in | Sustainability reporting under the European Sustainability Reporting Standards, with double materiality | Reported in XBRL (ESEF taxonomy). Will feed the **ESAP** (European Single Access Point) |
| **ESG Ratings Regulation** (EU 2024/3005) | ESG rating providers operating in the EU | ESMA authorisation, transparency of methodology, conflict-of-interest rules | Applies from **2 July 2026** |
| **Benchmarks** | Benchmark administrators | Climate Transition and Paris-Aligned Benchmarks (CTB, PAB) and ESG statements | Index methodology data |

## What is changing (2025–2029)

| Change | Status (November 2026) |
|---|---|
| **CSRD "stop-the-clock"** (Directive (EU) 2025/794) | In force: reporting for the second and third waves of companies postponed by two years |
| **Omnibus content changes** to CSRD and CSDDD | Much narrower scope (only the largest companies), fewer ESRS data points, later CSDDD dates. Check the final published text |
| **Simplified Taxonomy reporting** | Delegated act reducing Taxonomy templates and adding a materiality threshold |
| **SFDR 2.0** (Commission proposal 20 November 2025) | Replaces Articles 8 and 9 with three categories: **Transition** (Art. 7), **ESG Basics** (Art. 8) and **Sustainable** (Art. 9), with minimum criteria and exclusions, and removes entity-level PAI statements. Council position June 2026, Parliament mandate autumn 2026; political agreement targeted for end 2026, application expected around **2029** |
| **ESG Ratings Regulation** | Applies from 2 July 2026 |

For data teams, SFDR 2.0 means a **new product classification field** with a transition period where both
the old Article 6/8/9 and the new categories exist, and changes to the **EET** template.

## Global standards

* **ISSB** (IFRS S1 general, IFRS S2 climate), published in 2023 and being adopted by jurisdictions such as
  the UK, Japan, Australia and Singapore.
* **GHG Protocol**: scope 1, 2 and 3 emissions accounting.
* **TCFD** (now absorbed into ISSB) and **PCAF** (financed emissions for banks and investors).
* US: SEC climate rule (adopted in 2024, then stayed and not defended), California SB 253 / SB 261.

## Data exchange templates

* **EET** (European ESG Template, FinDatEx): the standard file for manufacturers to pass SFDR, Taxonomy and
  MiFID sustainability-preference data to distributors, per fund share class (keyed by **ISIN**).
* **EMT / EPT** (MiFID costs and PRIIPs templates) follow the same FinDatEx model.

## ESG data providers

MSCI ESG, Sustainalytics (Morningstar), ISS ESG, Moody's ESG, S&P Global (Trucost, CSA), LSEG (Refinitiv ESG),
Bloomberg ESG, CDP (climate disclosures), plus specialist and NGO datasets.

* Ratings from different providers **correlate weakly**. Store the provider, methodology version and as-of
  date for every score.
* Coverage gaps are common for private companies, small caps, sovereigns and green bonds. Track the
  estimated vs reported flag.

## Reference data model

1. Key ESG facts by **entity** (LEI or vendor entity ID), with the reporting period, source, and reported vs
   estimated flag.
2. Roll up and down **legal hierarchies**. Many ESG metrics are reported at group level, so use the
   [GLEIF]({{ site.baseurl }}{% link _kb/reference-data/gleif.md %}) parent relationships.
3. Map **instruments to issuers** (ISIN → issuer LEI), with special handling for green, social and
   sustainability-linked bonds (use-of-proceeds data at instrument level).
4. Map activities to **NACE / NAICS / GICS** for Taxonomy eligibility and exclusions. See
   [industry classifications]({{ site.baseurl }}{% link _kb/classifications/industry-classifications.md %}).

## Sources

EUR-Lex (SFDR 2019/2088, Taxonomy 2020/852, CSRD 2022/2464, ESG Ratings 2024/3005) · EFRAG (ESRS) ·
IFRS Foundation (ISSB) · FinDatEx (EET) · GHG Protocol · ESMA ·
[A&O Shearman: SFDR 2.0, the overhaul takes shape](https://www.aoshearman.com/en/insights/ao-shearman-in-luxembourg/sfdr-2-0-the-overhaul-takes-shape) ·
[Linklaters: Parliament adopts SFDR 2.0 negotiating mandate](https://sustainablefutures.linklaters.com/post/102o4wd/eu-sfdr-2-0-parliament-adopts-its-negotiating-mandate-as-trilogues-get-the-gree).
