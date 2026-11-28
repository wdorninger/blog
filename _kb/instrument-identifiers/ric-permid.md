---
title: "RIC and PermID (LSEG)"
section: instrument-identifiers
group: Vendor identifiers
order: 60
summary: The LSEG (Refinitiv) Instrument Code, covering its structure, exchange suffixes, chains and retired RICs, plus the permanent Organization, Instrument and Quote PermIDs.
updated: 2026-11-28
tags: [ric, permid, lseg, refinitiv, symbology]
related: [instrument-identifiers/bloomberg-identifiers, instrument-identifiers/tickers-symbols, instrument-identifiers/corporate-actions-impact]
---

LSEG Data & Analytics (formerly Refinitiv, and before that Thomson Reuters) identifies quotes with the **RIC**
(Refinitiv Identification Code, originally the Reuters Instrument Code) and identifies entities, instruments
and quotes permanently with **PermIDs**. RICs work like tickers: they are readable and they change. PermIDs
are the stable keys.

<div class="notice warn"><b>Check details against LSEG documentation.</b> RIC rules differ by asset class and
exchange. The conventions below are the common equity patterns as of 2026. LSEG's RIC rules pages and Content
Support are the authority.</div>

## RIC at a glance

| Property | Value |
|---|---|
| Issued by | LSEG |
| Scope | Quote / venue (level 4–5). Also indices, chains, FX, rates and derived data |
| Format | `ROOT` + `.` + exchange suffix for equities. Asset-class-specific for others |
| Check digit | None |
| Reused? | **Yes.** When a RIC is renamed, the old RIC is "retired" with a `^` suffix and the plain code can be reused |
| Licence | LSEG terms. RICs in redistributed data may need a licence |

## Equity RIC structure

```
  VOD . L
  └┬┘   └ exchange suffix (London Stock Exchange)
   └ root: usually derived from the ticker
```

Lower-case letters after the root mark share classes or line types (for example `BRKb.N` for Berkshire
Hathaway class B on NYSE).

| Suffix | Venue | Example |
|---|---|---|
| `.N` | NYSE | `IBM.N` |
| `.O` / `.OQ` | Nasdaq (consolidated / Nasdaq exchange) | `MSFT.O`, `MSFT.OQ` |
| `.A` | NYSE American | |
| `.P` | NYSE Arca | |
| `.L` | London Stock Exchange | `VOD.L` |
| `.DE` | Xetra | `SAPG.DE` |
| `.F` | Frankfurt | |
| `.PA` | Euronext Paris | `BNPP.PA` |
| `.AS` | Euronext Amsterdam | |
| `.BR` | Euronext Brussels | |
| `.MI` | Borsa Italiana | |
| `.MC` | Madrid | |
| `.S` | SIX Swiss Exchange | |
| `.T` | Tokyo | `7203.T` (Toyota) |
| `.HK` | Hong Kong | `0005.HK` (HSBC) |
| `.AX` | ASX | `BHP.AX` |
| `.TO` | Toronto | |

## Other RIC types

* **Chains** start with `0#` and expand to a list of constituent RICs. Examples are `0#.FTSE` (index
  constituents) and `0#ES:` (futures strip).
* **Indices** start with `.`, for example `.SPX`, `.FTSE`, `.GDAXI`.
* **FX** uses `=`, for example `EUR=` (EUR/USD) and `GBP=`.
* **Futures** use root + month code + year, for example `ESZ5`. Expired contracts get a `^` suffix plus the
  decade digit, and contracts expiring from 2024 onwards use two-digit years in parts of the symbology. Check
  the current rules per exchange.
* **Bonds** are often quoted by ISIN- or CUSIP-based RICs with a contributor or source suffix, for example
  `US912810…=` style codes.

## Retired RICs

When a company changes its ticker, moves venue or delists, the RIC is renamed. The **old record keeps its
history under a retired RIC**: the original code + `^` + a letter for the month + the year digits, for example
`ABC.N^B19`. The plain code `ABC.N` is free again and can later be given to another company.

<div class="notice warn"><b>Two meanings for the suffix letter.</b> LSEG community answers describe the letter as
the delisting month, starting with A = January. That is not the futures month-code convention (where H =
March). Confirm against LSEG documentation before you parse these suffixes in code.</div>

## PermID

| PermID | Level | Identifies |
|---|---|---|
| **Organization PermID** | Issuer (level 1) | Legal entity. Cross-referenced to LEI |
| **Instrument PermID** | Instrument (level 2) | The security, independent of venue. Roughly an ISIN or share class FIGI |
| **Quote PermID** | Quote (level 4–5) | One quote / listing. This is what a RIC points to at a given time |

* Numeric, permanent and **never reused**. A RIC rename keeps the same Quote PermID.
* Free lookup and bulk files at permid.org (open data, with terms of use on the site).
* In a security master, key LSEG data by Quote PermID and keep the RIC as an effective-dated attribute.

## Corporate actions

| Event | RIC | Quote PermID | Instrument PermID |
|---|---|---|---|
| Ticker change | New RIC; old one retired with `^` | Same | Same |
| Exchange move (NYSE → Nasdaq) | New RIC (`.N` → `.O`) | New quote | Same |
| Name change with new ISIN | Usually same, unless the ticker changes | Same | Usually same |
| Merger: target absorbed | Retired | Inactive | Inactive |
| Delisting | Retired | Inactive | Same (the instrument may still exist) |

## Sources

LSEG RIC rules and Workspace symbology documentation · LSEG developer community · permid.org.
