---
title: "Market identifier codes (ISO 10383 MIC)"
section: reference-data
group: Code lists
order: 1
summary: The MIC list as a reference data source, covering operating vs segment MICs, the file's fields and status lifecycle, where to download it, and how to load and use it.
updated: 2026-11-28
tags: [mic, iso-10383, venues, code-lists]
related: [instrument-identifiers/tickers-symbols, reference-data/countries-iso-3166, regulatory/mifir-emir-reference-data]
---

The **Market Identifier Code** (ISO 10383) is the standard identifier for exchanges, MTFs, OTFs, systematic
internalisers, APAs, trade-reporting facilities and other venues. Every trade, quote and regulatory report
that names a venue should carry a MIC.

## Source

| | |
|---|---|
| Standard | ISO 10383 (current edition 2022, new data model since 2022–23) |
| Registration authority | **SWIFT**, on behalf of ISO |
| Official list | [iso20022.org: Market Identifier Codes](https://www.iso20022.org/market-identifier-codes). Free CSV, XLSX and XML downloads |
| Update cycle | Published monthly, with additions, modifications and deactivations |
| Licence | Free to use |
| Requests | New MICs or changes are requested by the venue operator through the RA's online form |

## Operating MIC vs segment MIC

| Type | Meaning | Examples |
|---|---|---|
| **Operating MIC** (`OPRT`) | The entity operating one or more venues | `XNAS` Nasdaq, `XLON` London Stock Exchange, `XPAR` Euronext Paris, `XETR` Xetra (Deutsche Börse) |
| **Segment MIC** (`SGMT`) | A segment, section or sub-market under an operating MIC | `XNGS` Nasdaq Global Select, `XNCM` Nasdaq Capital Market, `AIMX` AIM (under `XLON`) |

<div class="notice warn"><b>Pick one level and stick to it.</b> Some feeds give the operating MIC, others the
segment MIC for the same trade. Store both (each segment row carries its parent operating MIC), and decide per
use case which one you key on. MiFIR transaction reporting, for example, expects the segment MIC where one
exists.</div>

## Fields in the file

| Field | Description |
|---|---|
| `MIC` | 4 characters, `^[A-Z0-9]{4}$` |
| `OPERATING MIC` | The parent operating MIC (equal to `MIC` on operating rows) |
| `OPRT/SGMT` | Operating or segment |
| `MARKET NAME-INSTITUTION DESCRIPTION`, `LEGAL ENTITY NAME`, `LEI` | Names and the operator's LEI |
| `MARKET CATEGORY CODE` | For example `RMKT` regulated market, `MLTF` MTF, `OTFS` OTF, `SINT` systematic internaliser, `APPA` APA, `NSPD` not specified |
| `ACRONYM`, `ISO COUNTRY CODE (ISO 3166)`, `CITY`, `WEBSITE` | Descriptive data. Country as ISO 3166 alpha-2 |
| `STATUS` | `ACTIVE`, `UPDATED`, `EXPIRED` |
| `CREATION DATE`, `LAST UPDATE DATE`, `LAST VALIDATION DATE`, `EXPIRY DATE` | Lifecycle |
| `COMMENTS` | Free-text notes (mergers, migrations …) |

## Special MICs

| MIC | Use |
|---|---|
| `XOFF` | Off-exchange / OTC (instrument is listed but the trade was not on a venue) |
| `XXXX` | No market, used in some regulatory reports for instruments not admitted anywhere |
| `SINT` category | Systematic internalisers each have their own MIC |
| Many `X…` codes | Historical exchanges. Prefixes have no meaning. Don't parse MICs |

## Using the MIC list

* **Load monthly** and keep history: never delete expired MICs, because old trades refer to them.
* Join venue reference data on MIC: **trading hours, time zone, calendar, currency, settlement cycle** and
  vendor exchange codes (Bloomberg `EXCH_CODE`, RIC suffix). See
  [Tickers, trading symbols and MIC]({{ site.baseurl }}{% link _kb/instrument-identifiers/tickers-symbols.md %}).
* Map MICs to **ISO 3166 country** (in the file) and to **time zones** (not in the file; maintain this
  yourself. See [Time zones and daylight saving]({{ site.baseurl }}{% link _kb/market-data/timezones-dst.md %})).
* Vendor exchange codes are **not** one-to-one with MICs. Keep an explicit mapping table per vendor.

## Related code lists

* **ESMA registers**: lists of regulated markets, MTFs, OTFs and SIs in the EU, with MICs
  ([ESMA registers](https://registers.esma.europa.eu)).
* **FCA FIRDS** and the UK venue lists for post-Brexit UK venues.

## Sources

[ISO 20022 MIC page](https://www.iso20022.org/market-identifier-codes) · ISO 10383:2022 · ESMA registers.
