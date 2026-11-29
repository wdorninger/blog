---
title: "NAICS: North American Industry Classification System"
section: classifications
group: Industry
order: 34
summary: The US / Canada / Mexico industry classification covering its 2- to 6-digit structure, the 20 sectors, 2022 counts, trilateral comparability, the five-year revision cycle, country differences, and where NAICS codes appear in financial and government data.
updated: 2026-11-29
tags: [naics, census, industry-classification, statistics, usa, canada, mexico]
related: [classifications/industry-classifications, classifications/sic, classifications/isic]
---

**NAICS** was introduced in **1997** by the statistical agencies of the **United States** (Census Bureau,
under OMB's Economic Classification Policy Committee), **Canada** (Statistics Canada) and **Mexico** (INEGI,
where it is called **SCIAN**). It replaced the US [SIC]({{ site.baseurl }}{% link _kb/classifications/sic.md %})
for federal statistics. Unlike the market schemes, NAICS classifies **establishments** by their **production
process** (supply-side).

## At a glance

| | |
|---|---|
| Owners | US: OMB / Census Bureau. Canada: Statistics Canada. Mexico: INEGI |
| Current version | **NAICS 2022**. NAICS 2027 is in preparation (OMB has published proposals in the Federal Register) |
| Revision cycle | Every 5 years: 1997, 2002, 2007, 2012, 2017, 2022 |
| Levels | Sector (2 digits) › Subsector (3) › Industry group (4) › NAICS industry (5) › National industry (6) |
| Unit | Establishment (a single physical location) |
| Licence | Free |

## Structure

| Digits | Level | Example (US) |
|---|---|---|
| 2 | Sector | `52` Finance and Insurance |
| 3 | Subsector | `522` Credit Intermediation and Related Activities |
| 4 | Industry group | `5221` Depository Credit Intermediation |
| 5 | NAICS industry | `52211` Commercial Banking |
| 6 | National industry | `522110` Commercial Banking |

A **zero in the 6th digit** means there is no further national detail (the 6-digit code equals the 5-digit
industry). Comparability across the three countries is generally at the **5-digit** level. In some sectors
it is only at the 4-, 3- or 2-digit level (for example utilities, wholesale trade, retail trade and public
administration are comparable only at sector level).

### 2022 counts

| | US | Canada |
|---|---|---|
| Sectors | 20 | 20 |
| Subsectors | 96 | 99 |
| Industry groups | 308 | 323 |
| 5-digit industries | 689 | 694 |
| 6-digit national industries | **1,012** | 923 |

## Sectors (US codes)

| Code | Sector | Code | Sector |
|---|---|---|---|
| `11` | Agriculture, Forestry, Fishing and Hunting | `53` | Real Estate and Rental and Leasing |
| `21` | Mining, Quarrying, and Oil and Gas Extraction | `54` | Professional, Scientific, and Technical Services |
| `22` | Utilities | `55` | Management of Companies and Enterprises |
| `23` | Construction | `56` | Administrative and Support and Waste Management and Remediation Services |
| `31–33` | Manufacturing | `61` | Educational Services |
| `42` | Wholesale Trade | `62` | Health Care and Social Assistance |
| `44–45` | Retail Trade | `71` | Arts, Entertainment, and Recreation |
| `48–49` | Transportation and Warehousing | `72` | Accommodation and Food Services |
| `51` | Information | `81` | Other Services (except Public Administration) |
| `52` | Finance and Insurance | `92` | Public Administration |

Three sectors span a **range** of 2-digit codes (31–33, 44–45, 48–49). Any of the codes in the range is valid
as the first two digits.

<div class="notice warn"><b>Country differences.</b> Canada codes wholesale trade as <code>41</code> (not 42),
public administration as <code>91</code> (not 92), and names sector 51 "Information and cultural industries".
Six-digit codes are national. Always store the country variant (NAICS US, NAICS Canada, SCIAN) with the
version.</div>

## Revisions

* **NAICS 2022** was the largest revision since 2002. In retail trade, the distinction between store and
  non-store (electronic shopping and mail-order) retailers was largely removed, in line with the same change
  in ISIC Rev. 5 and NACE Rev. 2.1.
* Each revision comes with **concordance tables** (2017 ↔ 2022 and so on) from the Census Bureau and
  Statistics Canada. Codes can be split, merged or reused, so map through the concordance rather than by code.
* NAICS 2027: OMB has published the committee's recommendations for public comment. Check census.gov/naics
  for the final structure and adoption date.

## Where NAICS appears in finance

* **US federal government:** SBA small-business size standards, federal contracting (SAM.gov registrations),
  Census and BLS statistics.
* **Credit and KYC:** credit bureaus and KYC vendors (D&B, Experian, Moody's / BvD) carry NAICS for US
  companies. Regulators ask for it in some loan-level reporting.
* **Not the SEC:** EDGAR still assigns **SIC** codes to filers.

## Sources

[US Census Bureau: NAICS](https://www.census.gov/naics/) ·
[2022 NAICS Manual (PDF)](https://www.census.gov/naics/reference_files_tools/2022_NAICS_Manual.pdf)
(introduction, structure counts) ·
[Statistics Canada: NAICS Canada 2022](https://www.statcan.gc.ca/en/subjects/standard/naics/2022/v1/introduction) ·
[INEGI: SCIAN](https://www.inegi.org.mx/scian/) · BLS NAICS 2022 notes.
