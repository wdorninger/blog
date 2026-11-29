---
title: "SIC: Standard Industrial Classification"
section: classifications
group: Industry
order: 36
summary: The legacy US 4-digit industry classification (1987 edition) that SEC EDGAR still uses, covering divisions and major groups, how the SEC assigns codes and review offices, SEC-specific codes, and the unrelated UK SIC 2007.
updated: 2026-11-29
tags: [sic, sec, edgar, industry-classification, usa]
related: [classifications/industry-classifications, classifications/naics, reference-data/data-providers]
---

The US **Standard Industrial Classification** was created in the **1930s** and last revised in **1987**. It
was replaced by [NAICS]({{ site.baseurl }}{% link _kb/classifications/naics.md %}) for federal statistics
from 1997, but it is far from dead: the **SEC assigns a SIC code to every EDGAR filer**, and many vendor,
credit and legacy databases still carry it.

## At a glance

| | |
|---|---|
| Owner | US Office of Management and Budget (frozen since 1987). The manual is hosted by OSHA (Department of Labor) |
| Version | SIC 1987 (no further revisions) |
| Levels | Division (letter) › Major group (2 digits) › Industry group (3) › Industry (4) |
| Size | 10 divisions, 83 major groups. Roughly 400+ industry groups and 1,000 industries |
| Example | Division H › `60` Depository Institutions › `602` Commercial Banks › `6021` National Commercial Banks |
| Licence | Free |

## Divisions

| Division | Title | Major groups |
|---|---|---|
| A | Agriculture, Forestry, and Fishing | 01–09 |
| B | Mining | 10–14 |
| C | Construction | 15–17 |
| D | Manufacturing | 20–39 |
| E | Transportation, Communications, Electric, Gas, and Sanitary Services | 40–49 |
| F | Wholesale Trade | 50–51 |
| G | Retail Trade | 52–59 |
| H | Finance, Insurance, and Real Estate | 60–67 |
| I | Services | 70–89 |
| J | Public Administration | 91–99 |

## SIC at the SEC

* The SEC assigns each registrant a **primary SIC code** (visible on the EDGAR company page and in
  `submissions` JSON as `sic` / `sicDescription`). The registrant does not choose it freely.
* The code determines which **Division of Corporation Finance office** reviews the filings (Energy &
  Transportation, Finance, Life Sciences, Manufacturing, Real Estate & Construction, Technology, Trade &
  Services, International Corp Fin, Structured Finance, Crypto Assets).
* The SEC list has about 430 codes. It uses a **subset** of SIC 1987 plus some **SEC-specific codes**:

| Code | Meaning in EDGAR |
|---|---|
| `6189` | Asset-backed securities (Office of Structured Finance) |
| `6770` | Blank checks (SPACs and shells) |
| `8880` | American depositary receipts |
| `8888` | Foreign governments |
| `9721` | International affairs |
| `9995` | Non-operating establishments |

<div class="notice info"><b>Useful in practice:</b> SIC <code>6770</code> is a quick filter for SPACs and
shells, and <code>8888</code> for foreign sovereign filers. The SEC's CIK–ticker files plus the SIC code give a
free US issuer classification.</div>

## UK SIC 2007 is something else

The **UK SIC 2007**, used by **Companies House** and the ONS, shares only the name. It is the UK version of
[NACE Rev. 2]({{ site.baseurl }}{% link _kb/classifications/nace.md %}) with a 5th digit (for example `64191`
Banks), and has nothing to do with the US codes. A field called "SIC" in a UK dataset is almost always UK SIC
2007. Keep `scheme = US_SIC_1987` or `UK_SIC_2007` explicit.

## Gotchas for reference data

<div class="notice warn"><ul>
<li><b>Frozen since 1987:</b> no codes for internet, software-as-a-service or crypto businesses beyond the generic ones (for example <code>7372</code> Prepackaged Software, <code>7370</code> Computer Programming, Data Processing). Expect odd assignments for modern companies.</li>
<li><b>Vendors extend it.</b> Some vendors add their own 6- or 8-digit extensions. Don't treat them as official SIC.</li>
<li><b>One code per filer at the SEC,</b> even for conglomerates.</li>
</ul></div>

## Sources

[OSHA: SIC Manual (1987)](https://www.osha.gov/data/sic-manual) (divisions and major groups) ·
[SEC: Standard Industrial Classification (SIC) code list](https://www.sec.gov/search-filings/standard-industrial-classification-sic-code-list)
(EDGAR codes and review offices) · [Companies House: SIC 2007 codes](https://resources.companieshouse.gov.uk/sic/) ·
US Census Bureau NAICS–SIC concordances.
