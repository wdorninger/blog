---
title: "TRBC: The Refinitiv Business Classification"
section: classifications
group: Industry
order: 24
summary: LSEG's five-level market classification (economic sector to activity) with 10-digit codes, its versions from RBSS 2004 to TRBC 2020, the economic sectors, and how it appears in LSEG data.
updated: 2026-11-29
tags: [trbc, lseg, refinitiv, industry-classification, sectors]
related: [classifications/industry-classifications, classifications/icb, classifications/gics, instrument-identifiers/ric-permid]
---

**TRBC** is the industry classification of **LSEG Data & Analytics** (formerly Refinitiv, and before that
Thomson Reuters). It classifies companies across LSEG's data products (Workspace, Datastream, DataScope,
PermID entity data) and LSEG indices. Like GICS and ICB, it is **market-based**: companies are grouped by the
markets they serve, not by the production-process logic of NAICS or NACE.

## At a glance

| | |
|---|---|
| Owner | LSEG (Refinitiv) |
| Name | Originally *Thomson Reuters Business Classification*. Renamed *The Refinitiv Business Classification* in 2020. The acronym TRBC is kept |
| Versions | RBSS 2004 (Reuters Business Sector Scheme) → TRBC 2008 → TRBC 2012 → TRBC 2020 |
| Levels | Economic sector › Business sector › Industry group › Industry › Activity |
| Codes | 10 digits, nested 2 + 2 + 2 + 2 + 2 |
| Coverage | Over 72,000 public companies in about 130 countries, with history back to 1999 (Wikipedia, citing LSEG) |
| Licence | LSEG licence |

## Structure

The first two versions had four levels. **TRBC 2012 added the fifth level, Activity**, which gives very
granular peer groups.

| Level | Digits | Example |
|---|---|---|
| Economic sector | 2 | `50` Energy |
| Business sector | 4 | `5010` Energy – Fossil Fuels |
| Industry group | 6 | `501010` Coal |
| Industry | 8 | `50101010` Coal |
| Activity | 10 | `5010101010` Coal (NEC) |

Level counts depend on the version:

| Version | Economic sectors | Business sectors | Industry groups | Industries | Activities |
|---|---|---|---|---|---|
| TRBC 2012 (per Stockopedia, which uses it) | 10 | 28 | 54 | 136 | 837 |
| As listed on Wikipedia (TRBC overview) | 10 | 33 | 62 | 154 | 898 |
| Current, per LSEG's data catalogue | **13** | **32** | **61** | **153** | **895** |

## Economic sectors

| Code | Economic sector |
|---|---|
| `50` | Energy |
| `51` | Basic Materials |
| `52` | Industrials |
| `53` | Consumer Cyclicals |
| `54` | Consumer Non-Cyclicals |
| `55` | Financials |
| `56` | Healthcare |
| `57` | Technology |
| `59` | Utilities |
| `60` | Real Estate |
| … | The current version adds sectors for non-corporate entities (government activity, academic and educational services, institutions and associations), giving 13 in total |

<div class="notice warn">The codes of the newer economic sectors (from 60 up) and the treatment of
telecommunications differ between versions. Take the authoritative list from the current LSEG TRBC
structure file rather than from this table.</div>

## Using TRBC data

* LSEG delivers TRBC at **organisation level** (PermID organisation) and maps it to instruments and quotes.
  Join through PermID rather than through RIC. See [RIC and PermID]({{ site.baseurl }}{% link _kb/instrument-identifiers/ric-permid.md %}).
* Each level is available as a **code and a name**. Store the code. Names change between versions.
* Because the activity level is so detailed, TRBC is popular for **peer groups and screening**, and for
  mapping company activities to themes (LSEG's green-revenue data uses its own activity taxonomy on similar lines).
* There is no official mapping to GICS or ICB. LSEG and third parties sell concordances.

## Sources

[LSEG data catalogue: industry classifications](https://www.lseg.com/en/data-catalogue/entity/legal-entity-data/industry-classifications)
(current counts) ·
[Wikipedia: The Refinitiv Business Classification](https://en.wikipedia.org/wiki/The_Refinitiv_Business_Classification)
(history, versions, example chain) ·
[Stockopedia: sector classification](https://learn.stockopedia.com/en/articles/3513282-sector-classification) (2012 counts) ·
LSEG TRBC methodology and structure file (via LSEG customer documentation).
