---
title: "Countries and country codes (ISO 3166)"
section: reference-data
group: Code lists
order: 2
summary: ISO 3166-1 alpha-2, alpha-3 and numeric codes, subdivisions (3166-2), reserved and user-assigned codes (EU, XK, UK/GB, EL), country-of-risk concepts, and where to get authoritative lists.
updated: 2026-11-28
tags: [iso-3166, countries, code-lists, country-of-risk]
related: [reference-data/currencies-iso-4217, reference-data/mic-iso-10383, entity-identifiers/overview]
---

Every reference data system needs a country table: for issuers (incorporation, domicile, risk), for
instruments (ISIN prefix, listing), for venues (MIC country) and for regulatory reporting.

## ISO 3166 at a glance

| Part | Content | Example |
|---|---|---|
| **ISO 3166-1 alpha-2** | 2-letter country code. The most widely used, in ISIN, IBAN, BIC, LEI records and MIC | `DE`, `GB`, `US`, `CH` |
| **ISO 3166-1 alpha-3** | 3-letter code. Common in statistics and some regulatory schemas | `DEU`, `GBR`, `USA` |
| **ISO 3166-1 numeric** | 3-digit code, identical to the UN M49 code. Script-independent and stable when names change | `276`, `826`, `840` |
| **ISO 3166-2** | Subdivision codes (states, provinces, regions) | `US-NY`, `DE-BY`, `CA-QC` |
| **ISO 3166-3** | Formerly used codes (four letters) for countries that changed or split | `CSHH` (Czechoslovakia), `YUCS` (Yugoslavia) |

**Maintenance:** the ISO 3166 Maintenance Agency publishes changes as *newsletters / Online Browsing Platform
updates*. The [ISO OBP](https://www.iso.org/obp/ui/#search) can be browsed free, while machine-readable
complete files are a paid ISO product. Free derived sources include the
[UN M49 list](https://unstats.un.org/unsd/methodology/m49/) (numeric codes and regions) and Unicode CLDR
(names in all languages).

## Codes you will meet that are not plain countries

| Code | Status | Meaning and use |
|---|---|---|
| `EU` | *Exceptionally reserved* | European Union. Used in ISIN (`EU…`) and some regulatory fields |
| `UK` | *Exceptionally reserved* | United Kingdom. The ISO code is **`GB`**. `UK` appears in some legacy and vendor data |
| `EL` | Used by the EU for Greece | ISO code is **`GR`**. Eurostat and EU VAT numbers use `EL` |
| `XK` | *User-assigned* (not ISO) | Kosovo. Used by the EU, IMF, SWIFT and many vendors |
| `XS`, `XA`… `XZ`, `QM`–`QZ`, `AA`, `ZZ` | *User-assigned ranges* | Free for private use. Note `XS` in ISINs means international securities, not a country |
| `AN` | Transitionally reserved / deleted | Netherlands Antilles, dissolved in 2010 into `CW`, `SX`, `BQ`. Still in old data |
| `CS`, `YU` | Deleted | Serbia and Montenegro, Yugoslavia |

<div class="notice warn"><b>Don't validate country codes against "current ISO only".</b> Historic records,
issuer histories and old trades contain deleted codes (<code>AN</code>, <code>CS</code>, <code>YU</code>). Keep
the code table effective-dated, with a status per code.</div>

## Country concepts in reference data

| Concept | Meaning | Typical source |
|---|---|---|
| Country of **incorporation** / legal jurisdiction | Where the entity is legally registered | LEI record (`LegalJurisdiction`), registers |
| Country of **domicile** / headquarters | Where it is managed | LEI `HeadquartersAddress`, vendors |
| Country of **risk** | Where its economic exposure lies (revenue, assets, listing) | Vendor methodology (Bloomberg `CNTRY_OF_RISK`, MSCI, FactSet) |
| Country of **issue** / ISIN prefix | NNA that issued the ISIN | ISIN, not a reliable risk country |
| Country of **listing** / trading | Where the listing trades | MIC → country |
| **Tax** residence | For withholding tax and reporting (FATCA/CRS) | KYC data |

A Dutch-incorporated company headquartered in the UK, listed in New York, with mostly US revenue, has four
different "countries". Store them separately and name the field explicitly.

## Regions and groupings

There is no ISO standard for regions. Use a named, versioned source: **UN M49** (geographic regions),
**IMF / World Bank** income groups, **MSCI / FTSE** market classification (developed / emerging / frontier,
reviewed annually), or **EU / EEA / OECD** membership lists (effective-dated, since membership changes).

## Sources

[ISO 3166 Online Browsing Platform](https://www.iso.org/iso-3166-country-codes.html) ·
[UN M49](https://unstats.un.org/unsd/methodology/m49/) · Unicode CLDR · Eurostat country codes glossary.
