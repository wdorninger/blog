---
title: "Industry classification schemes compared"
section: classifications
group: Industry
order: 1
summary: GICS, ICB, TRBC, BICS, NACE, NAICS, SIC and ISIC side by side, covering owner, levels, code format, licence, typical use, and links to the official code lists.
updated: 2026-11-29
tags: [industry-classification, gics, icb, naics, sic, isic, nace, trbc, bics]
related: [classifications/gics, classifications/icb, classifications/trbc, classifications/bics, classifications/isic, classifications/nace, classifications/naics, classifications/sic, classifications/cfi]
---

Industry classifications fall into two families:

* **Market (investment) classifications** (GICS, ICB, TRBC, BICS) classify **listed companies** by their
  main business, for indices, portfolio analytics and peer groups. They are proprietary and licensed.
* **Statistical (official) classifications** (ISIC, NACE, NAICS, SIC) classify **economic activities and
  establishments** for statistics, registers and regulation. They are free.

## Comparison

Each scheme has its own article with structure, codes, revisions and download links (follow the names in the first column).

| Scheme | Owner | Levels (count) | Code format | Licence | Typical use | Official list |
|---|---|---|---|---|---|---|
| [**GICS**]({{ site.baseurl }}{% link _kb/classifications/gics.md %}) | MSCI and S&P Dow Jones Indices | Sector (11) › industry group (25) › industry (74) › sub-industry (163) | 8 digits, `2+2+2+2`, for example `45103010` | Licensed (structure published free) | Equity indices (S&P, MSCI), asset management | [msci.com/gics](https://www.msci.com/our-solutions/indexes/gics) · [spglobal.com GICS](https://www.spglobal.com/spdji/en/landing/topic/gics/) |
| [**ICB**]({{ site.baseurl }}{% link _kb/classifications/icb.md %}) | FTSE Russell (LSEG) | Industry (11) › supersector (20) › sector (45) › subsector (173) | 8 digits since the 2019 revision, for example `10101010` | Licensed (structure free) | FTSE, Russell, STOXX indices, European exchanges | [ftserussell.com ICB](https://www.lseg.com/en/ftse-russell/industry-classification-benchmark-icb) |
| [**TRBC**]({{ site.baseurl }}{% link _kb/classifications/trbc.md %}) | LSEG (Refinitiv) | Economic sector (13) › business sector (32) › industry group (61) › industry (153) › activity (895) | 10 digits, `2+2+2+2+2`, for example `5010101010` | Licensed | LSEG data and indices | [LSEG industry classifications](https://www.lseg.com/en/data-catalogue/entity/legal-entity-data/industry-classifications) |
| [**BICS**]({{ site.baseurl }}{% link _kb/classifications/bics.md %}) | Bloomberg | Sector › industry group › industry › sub-industry, plus segment levels 5–7 | Numeric codes per level | Bloomberg licence | Bloomberg analytics, including fixed income and private companies | Bloomberg (`BICS_*` fields, `FLDS`) |
| [**ISIC**]({{ site.baseurl }}{% link _kb/classifications/isic.md %}) Rev. 5 | UN Statistics Division | Section (22) › division (87) › group (258) › class (463) | `A`, `01`, `011`, `0111` | Free | International statistics. The basis of NACE | [unstats.un.org ISIC](https://unstats.un.org/unsd/classifications/Econ/isic) |
| [**NACE**]({{ site.baseurl }}{% link _kb/classifications/nace.md %}) Rev. 2.1 | Eurostat (EU regulation) | Section (22) › division (87) › group (287) › class (651) | `A`, `01`, `01.1`, `01.11` | Free | EU statistics, registers, ESG / Taxonomy, ECB / AnaCredit | [Eurostat](https://ec.europa.eu/eurostat/web/nace) |
| [**NAICS**]({{ site.baseurl }}{% link _kb/classifications/naics.md %}) 2022 | US Census Bureau with Statistics Canada / INEGI | Sector (20) › subsector (96) › industry group (308) › industry (689) › US national industry (1,012) | 2–6 digits, for example `522110` | Free | US / CA / MX statistics, government, credit | [census.gov/naics](https://www.census.gov/naics/) |
| [**SIC**]({{ site.baseurl }}{% link _kb/classifications/sic.md %}) (1987) | US OMB (legacy, manual hosted by OSHA) | Division (10) › major group (83) › industry group (3 digits) › industry (4 digits) | 4 digits, for example `6021` | Free | **SEC EDGAR** still assigns SIC codes to filers. Legacy credit data | [OSHA SIC manual](https://www.osha.gov/data/sic-manual) |
| **National variants** | National statistics offices | Usually NACE / ISIC based | for example **NAF** (France, INSEE), **WZ** (Germany), **SIC 2007** (UK Companies House), **ANZSIC**, **JSIC** | Free | National registers | National statistical offices |

## Relationships

```
ISIC (UN) ──► NACE (EU, same first two levels) ──► NAF / WZ / UK SIC 2007 (national 5th digit)
          └─► NAICS (North America, own structure, concordance tables)
GICS ◄──► ICB ◄──► TRBC ◄──► BICS   (no official mapping; vendor or own concordances)
```

* ISIC ↔ NACE ↔ national codes are **hierarchically compatible**. Eurostat and UNSD publish
  **correspondence tables**, including between revisions (NACE 2 → 2.1, ISIC 4 → 5).
* NAICS ↔ ISIC and NAICS ↔ SIC concordances are published by the US Census Bureau.
* Between market classifications there is **no official mapping**. They classify companies by judgement, so
  the same company can be in different sectors (for example Amazon under GICS Consumer Discretionary, and
  under other schemes elsewhere).

## Using classifications in reference data

* Store **scheme, version, code and level** together, with `valid_from` / `valid_to`. Schemes are revised
  (GICS 2018 and 2023, ICB 2019, NACE 2.1 from 2025, ISIC Rev. 5 from 2023, NAICS every 5 years), and
  companies get reclassified.
* Keep the **source**: the official register code (for example NAF from SIRENE) versus a vendor's
  assignment can differ for the same company.
* Classify at the right level: **entity** (company), not instrument, except for asset-class schemes such as
  [CFI]({{ site.baseurl }}{% link _kb/classifications/cfi.md %}).
* Check licences before publishing GICS or ICB codes externally.

## Sources

MSCI / S&P GICS methodology · FTSE Russell ICB · LSEG TRBC · Bloomberg BICS · UNSD ISIC Rev. 5 · Eurostat
NACE Rev. 2.1 and correspondence tables · US Census Bureau NAICS · OSHA SIC manual.
