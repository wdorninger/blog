---
title: "BICS: Bloomberg Industry Classification System"
section: classifications
group: Industry
order: 26
summary: Bloomberg's proprietary industry classification, covering its four core levels plus segment levels 5–7, revenue segmentation, how it is delivered in Bloomberg data (security vs entity level), and how it relates to Bloomberg's other classification fields.
updated: 2026-11-29
tags: [bics, bloomberg, industry-classification, sectors]
related: [classifications/industry-classifications, classifications/gics, classifications/icb, instrument-identifiers/bloomberg-identifiers]
---

**BICS** is **Bloomberg's own industry classification**. It is the default sector scheme on the Terminal
and in Bloomberg analytics, and it covers listed **and** many private companies and debt issuers, which makes
it common in **fixed income** and credit systems where GICS or ICB coverage runs out.

## At a glance

| | |
|---|---|
| Owner | Bloomberg L.P. |
| Type | Market-based: groups issuers with similar activities and business drivers |
| Levels | Level 1 Sector › Level 2 Industry group › Level 3 Industry › Level 4 Sub-industry, then segment levels 5 to 7 where useful |
| Coverage | Every classified company goes to level 4. Bloomberg quotes coverage of 50,000–60,000+ listed companies, plus private issuers |
| Codes | Numeric codes per level, nested like the other market schemes |
| Delivery | Terminal, Data License (per-security and per-entity fields, plus a dedicated BICS module), B-PIPE |
| Licence | Bloomberg licence. Not free to redistribute |

## Structure

Bloomberg classifies **every company to level 4 (sub-industry)**. Where a finer split is meaningful, it goes
further, to **segment levels 5 to 7**. The deeper levels make BICS useful for granular peer groups (for
example within banks, REITs or semiconductors).

Bloomberg also publishes **free-float market-cap weighted sector indices at every BICS level**, with more
than 20 years of history.

## Revenue segmentation

Bloomberg sells **Revenue Segmentation** aligned to BICS: each company's reported revenue is broken down
into BICS segments. That gives **revenue exposure** rather than a single label, for example "62% semiconductors,
38% software". Uses include portfolio exposure analysis, thematic screening and ESG / Taxonomy-style
activity analysis.

## BICS in Bloomberg data

Typical Data License fields (check names and availability in `FLDS` for your licence):

| Field | Content |
|---|---|
| `BICS_LEVEL_1_SECTOR_NAME` | Level 1 sector |
| `BICS_LEVEL_2_INDUSTRY_GROUP_NAME` | Level 2 |
| `BICS_LEVEL_3_INDUSTRY_NAME` | Level 3 |
| `BICS_LEVEL_4_SUB_INDUSTRY_NAME` | Level 4 |
| `BICS_LEVEL_CODE_ASSIGNED`, `BICS_LEVEL_NAME_ASSIGNED` | Deepest level assigned, as code and name |
| `…_CODE` variants | Numeric codes per level |

* BICS is available **at security and at entity level**, through different fields and modules. Use the entity
  level for counterparty and issuer masters and the security level for instrument views.
* Bloomberg's broad terms-and-conditions datasets often carry **only the top levels**. The full seven levels
  come from the dedicated BICS module.
* Don't confuse BICS with Bloomberg's **legacy industry fields** (`INDUSTRY_SECTOR`, `INDUSTRY_GROUP`,
  `INDUSTRY_SUBGROUP`) or with **BCLASS**, the four-level classification used for Bloomberg fixed-income
  indices. Bloomberg also carries third-party schemes (GICS, ICB, NAICS, SIC, NACE) as separate fields,
  subject to their own licences.

## Gotchas for reference data

<div class="notice warn"><ul>
<li><b>Licences stack.</b> A GICS field delivered by Bloomberg still needs an MSCI / S&P licence. BICS needs only Bloomberg's.</li>
<li><b>Sector names overlap</b> with GICS ("Consumer Discretionary", "Communications") but assignments differ. Keep the scheme in the key.</li>
<li><b>Revisions.</b> Bloomberg revises BICS from time to time. Store code, level and as-of date, and keep the history.</li>
</ul></div>

## Sources

Bloomberg product pages on BICS and BICS sector indices (bloomberg.com/professional) ·
[Bloomberg: Revenue segmentation, financial analysis and regulatory transparency](https://professional.content.cirrus.bloomberg.com/professional2023/insights/webinar/revenue-segmentation-financial-analysis-and-regulatory-transparency) ·
[GoldenSource: Bloomberg and industry classifications](https://www.thegoldensource.com/bloomberg-and-industry-classifications/)
(delivery modules, security vs entity level, BCLASS) · Bloomberg `FLDS` field documentation on the Terminal.
