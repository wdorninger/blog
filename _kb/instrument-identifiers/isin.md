---
title: "ISIN"
section: instrument-identifiers
group: Global
order: 10
summary: ISO 6166 12-character securities identifier made of a country prefix, a national number (NSIN) and a Luhn check digit.
updated: 2026-11-28
tags: [isin, iso-6166, anna]
---

The **International Securities Identification Number** (ISO 6166) identifies a security, not a listing. One
ISIN can trade on many venues and in many currencies, so you need a venue (MIC) or ticker as well to identify
a listing.

| Part | Length | Content |
|---|---|---|
| Prefix | 2 | ISO 3166 country code of the issuing NNA (or `XS` for international securities, `EU` …) |
| NSIN | 9 | National Securities Identifying Number, left-padded with zeros |
| Check digit | 1 | Luhn (mod 10) over the digits after converting letters to numbers |

ISINs are issued by **National Numbering Agencies** (NNAs), and **ANNA** coordinates them and runs the ANNA
Service Bureau.

## Where the NSIN comes from

| Prefix | NSIN | Example |
|---|---|---|
| `US`, `CA` | CUSIP (9) | `US0378331005` → CUSIP `037833100` |
| `GB`, `IE` | `00` + SEDOL (7) | `GB00BH4HKS39` → SEDOL `BH4HKS3` |
| `DE` | WKN, padded | `DE0007164600` → WKN `716460` |
| `CH` | Valor, padded | `CH0012032048` → Valor `1203204` |

## Check digit

1. Replace each letter with two digits: `A` = 10 … `Z` = 35.
2. Starting from the rightmost digit, double every second digit and add up the digits of the results.
3. The check digit is `(10 − sum mod 10) mod 10`.

<div class="notice info"><b>Example:</b> <code>US037833100</code> → <code>3028037833100</code> → check digit
<code>5</code>, so the ISIN is <code>US0378331005</code>.</div>
