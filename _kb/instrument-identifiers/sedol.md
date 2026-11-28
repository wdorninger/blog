---
title: "SEDOL"
section: instrument-identifiers
group: National numbers
order: 30
summary: 7-character LSEG identifier assigned per security per market (and currency line), with a weighted mod 10 check digit; the basis of GB and IE ISINs.
updated: 2026-11-28
tags: [sedol, lseg, uk, check-digit]
related: [instrument-identifiers/isin, instrument-identifiers/overview, instrument-identifiers/tickers-symbols]
---

**SEDOL** (Stock Exchange Daily Official List) numbers are assigned by the London Stock Exchange's **SEDOL
Masterfile** service (LSEG). They cover UK and Irish securities and, importantly, securities traded in almost
every other market. That makes SEDOL a de-facto global **market-level** identifier in fund administration and
custody.

## At a glance

| Property | Value |
|---|---|
| Issued by | LSEG, SEDOL Masterfile (SMF) |
| Scope | **Market level**: one SEDOL per security per country of trading. Separate SEDOLs are common for different currency lines (level 3–5) |
| Length | 7 characters (6 + check digit) |
| Character set | Digits and **consonants** only (no vowels `A E I O U`) |
| Check digit | Yes: weighted 1-3-1-7-3-9, mod 10 |
| Reused? | Not reassigned |
| Licence | Licensed (LSEG SMF). Usually delivered through vendor feeds |
| ISIN | `GB` / `IE` ISINs are `GB00` / `IE00` + SEDOL + ISIN check digit |

## Format

* **Before 26 January 2004:** 7 digits, for example `0263494` (BAE Systems), `2005973` (IBM, US market),
  `2046251` (Apple, US market).
* **Since 2004:** alphanumeric. The first character is a letter (allocation started at `B`), followed by 5
  digits or consonants and a numeric check digit, for example `B0YBKJ7`, `BH4HKS3` (Vodafone).

Regex: `^[0-9BCDFGHJKLMNPQRSTVWXYZ]{6}[0-9]$`. Stricter, for new-style codes:
`^[B-DF-HJ-NP-TV-Z][0-9B-DF-HJ-NP-TV-Z]{5}[0-9]$`.

## Check digit

1. Convert the first 6 characters: digits as they are, letters `B` = 11 … `Z` = 35 (the same scale as ISIN,
   with vowels never present).
2. Multiply them by the weights **1, 3, 1, 7, 3, 9**.
3. Check digit = `(10 − sum mod 10) mod 10`.

<div class="notice info"><b>Worked example:</b> <code>026349</code> → 0×1 + 2×3 + 6×1 + 3×7 + 4×3 + 9×9 =
0 + 6 + 6 + 21 + 12 + 81 = 126 → check digit <code>(10 − 6) mod 10 = 4</code> → <code>0263494</code>.</div>

```python
def sedol_ok(s: str) -> bool:
    weights = [1, 3, 1, 7, 3, 9]
    if len(s) != 7 or not s[6].isdigit() or any(c in "AEIOU" for c in s):
        return False
    total = sum(int(c, 36) * w for c, w in zip(s[:6], weights))
    return (10 - total % 10) % 10 == int(s[6])

assert sedol_ok("0263494") and sedol_ok("B0YBKJ7") and sedol_ok("BH4HKS3") and not sedol_ok("0263495")
```

## Scope and mapping

* **Per market, not per instrument.** Apple has one ISIN but several SEDOLs: US (`2046251`), and further
  SEDOLs for its German, Swiss, Mexican … trading.
* **Per currency line.** A security quoted in GBP and USD on the LSE can have two SEDOLs.
* That makes SEDOL a good key for **positions and prices per market** in fund accounting. In SEDOL-based
  systems, ISIN + SEDOL is often the de-facto listing key.
* UK and Irish ISINs embed the SEDOL of the home listing: `GB00BH4HKS39` ↔ `BH4HKS3`.

## Corporate actions

| Event | SEDOL behaviour |
|---|---|
| Ticker or name change | Usually unchanged |
| New listing, new market or new currency line | New SEDOL |
| New ISIN (consolidation, redomicile …) | New SEDOL(s) for every market |
| Delisting from one market | That market's SEDOL becomes inactive. Others are unaffected |
| Rights / nil-paid lines | New, temporary SEDOLs |

## Gotchas for reference data

<div class="notice warn"><b>Old numeric SEDOLs lose leading zeros</b> (<code>0263494</code> → <code>263494</code>)
in spreadsheets and numeric columns. Store them as <code>CHAR(7)</code> and left-pad on load.</div>

<div class="notice warn"><b>Don't treat SEDOL as an instrument key.</b> Joining positions across markets on SEDOL
splits one holding into several. Join on ISIN for instrument-level aggregation.</div>

## Sources

LSEG SEDOL Masterfile (lseg.com) · SEDOL Masterfile technical specifications.
