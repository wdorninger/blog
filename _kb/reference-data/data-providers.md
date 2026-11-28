---
title: "Data providers and their identifiers"
section: reference-data
group: Landscape
order: 5
summary: A map of business and financial data providers by category, based on Alacra's periodic table of databases, with the proprietary entity and security identifiers each one uses and how to cross-reference them.
updated: 2026-11-28
tags: [data-providers, vendors, identifiers, concordance]
related: [entity-identifiers/overview, instrument-identifiers/overview, reference-data/gleif]
---

The [Alacra periodic table of business research databases](https://www.alacra.com/business-research-databases-periodic-table)
lays out more than 200 data sources as tiles in eight categories. It is a useful map of *who* provides *what
kind* of data. It does not cover identifiers, and parts of it are dated (it still uses names such as Thomson
Reuters, SunGard and Hoover's). This page takes its structure and adds the identifier view that a reference
data system needs.

## Categories

| Alacra category | Content | Examples on the table | Typical keys |
|---|---|---|---|
| **Company profiles & financials** | Fundamentals, financial statements, company reports, private-company data | D&B, Hoover's, S&P Capital IQ, Worldscope / Datastream, Extel, I/B/E/S, Morningstar, Experian, PrivCo, World-Check | DUNS, Capital IQ company ID, Worldscope / Datastream codes, Morningstar ID, national register numbers |
| **Credit & investment research** | Ratings, credit research, analyst research, credit bureaus | Moody's, S&P, Fitch, Morningstar Credit, FactSet Estimates, Investext / First Call, Value Line, Equifax, TransUnion | Agency issuer and issue IDs, CUSIP / ISIN, LEI (agencies publish LEIs under EU/US rules) |
| **Deal information** | M&A, new issues, private equity, joint ventures | SDC (M&A, New Issues, JV), BvD Zephyr, mergermarket, Venture Economics | Deal IDs, SDC CUSIP-6 issuer codes, BvD ID |
| **Economic data** | Country and macro data, forecasts | EIU, IHS Global Insight, Oxford Economics, Moody's Economy.com, BMI | ISO 3166 country codes, provider series IDs |
| **Filings & documents** | Regulatory filings and documents | EDGAR Online, Morningstar Document Research, Exchange Data International | CIK (SEC), filing accession numbers, national register numbers |
| **Market research** | Industry and market reports | Euromonitor, Forrester, IDC, GlobalData, IBISWorld, Mintel, Freedonia | Industry codes (NAICS, SIC, NACE), provider codes |
| **News** | News and legal / regulatory news | Factiva, LexisNexis, FT, The Economist, BNA | Factiva / Lexis entity codes, tickers |
| **Share ownership** | Holdings, insiders, 13F | FactSet Ownership, Thomson Reuters Ownership, Argus Vickers, Morningstar Ownership | Security IDs (CUSIP, ISIN, SEDOL), holder IDs |

<div class="notice info"><b>Why this matters:</b> each category comes with its own keys. Linking a credit rating
to a fundamentals record, an ownership filing and a news item means joining four different identifier
systems. That cross-referencing is most of the work in entity and security masters.</div>

## Proprietary identifiers by provider

| Provider | Entity identifier | Security / instrument identifier | Notes |
|---|---|---|---|
| **GLEIF** | LEI (20 characters, ISO 17442) | — (ISIN ↔ LEI mapping files with ANNA) | Free. See [GLEIF]({{ site.baseurl }}{% link _kb/reference-data/gleif.md %}) |
| **Dun & Bradstreet** | DUNS number (9 digits). Assigned per site / establishment, with HQ and global ultimate parent linkage | — | Licensed. Basis of D&B family trees |
| **Bureau van Dijk** (Moody's) | BvD ID (country code + national ID, for example `DE` + register number) | — | Orbis, Zephyr. Strong for private companies |
| **Moody's** | Moody's issuer / org ID | Moody's debt / issue ID, CUSIP, ISIN | Ratings data feeds |
| **S&P Global** | Capital IQ company ID (`IQ…`), S&P entity ID | Capital IQ security ID and trading item ID, CUSIP (CGS was S&P-run until 2022) | Three levels: company → security → trading item |
| **Fitch** | Fitch entity ID | Fitch issue ID | |
| **Bloomberg** | `ID_BB_COMPANY`, `ID_BB_ULTIMATE_PARENT_CO` | FIGI (three levels), `ID_BB_UNIQUE`, tickers | See [Bloomberg identifiers]({{ site.baseurl }}{% link _kb/instrument-identifiers/bloomberg-identifiers.md %}) |
| **LSEG** (Refinitiv, Thomson Reuters) | Organization PermID | Instrument and Quote PermID, RIC, Datastream and Worldscope codes | See [RIC and PermID]({{ site.baseurl }}{% link _kb/instrument-identifiers/ric-permid.md %}) |
| **FactSet** | FactSet Entity ID (`…-E`) | Permanent Security, Regional and Listing IDs (`-S`, `-R`, `-L`) | FactSet also operates CUSIP Global Services |
| **Morningstar** | Company ID | SecId, Performance ID, FundId | Funds and share classes |
| **SEC** | CIK (up to 10 digits) | — (CUSIP in filings such as 13F) | Free via EDGAR |
| **Moody's Analytics (formerly Avox)** | AVID entity identifier | — | Entity data validation service |
| **OpenCorporates** | Jurisdiction code + company number, OC ID | — | Open data (with terms) |

## Building a concordance

1. **Pick an anchor** per level: **LEI** for entities (with national register numbers as fallback for
   entities without an LEI), **ISIN / share class FIGI** for instruments, **ISIN + MIC** or **venue FIGI** for
   listings.
2. **Use published mappings first:** GLEIF's BIC↔LEI, ISIN↔LEI, MIC↔LEI and OpenCorporates↔LEI files,
   OpenFIGI, permid.org (PermID↔LEI), and SEC CIK↔ticker files.
3. **Match the rest** by name, address and country with fuzzy matching (see
   [Fuzzy name matching in Postgres]({{ site.baseurl }}{% link _kb/data-management/fuzzy-matching.md %})), and keep the match
   score and evidence.
4. **Keep it effective-dated.** Mergers, renames and re-registrations break mappings over time.
5. **Respect licences.** Many vendor IDs (DUNS, BvD ID, CUSIP, SEDOL) may not be redistributed outside your
   licence, even inside a concordance table.

## Sources

[Alacra: periodic table of business research databases](https://www.alacra.com/business-research-databases-periodic-table) ·
GLEIF mapping files (gleif.org/lei-data/lei-mapping) · openfigi.com · permid.org · SEC EDGAR company tickers ·
provider documentation.
