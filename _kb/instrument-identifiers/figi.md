---
title: "FIGI: venue, composite and share class"
section: instrument-identifiers
group: Open symbology
order: 40
summary: The free, never-reused 12-character Financial Instrument Global Identifier and its three levels (venue FIGI, composite FIGI, share class FIGI), with format, check digit and OpenFIGI mapping.
updated: 2026-11-28
tags: [figi, bloomberg, openfigi, open-data, check-digit]
related: [instrument-identifiers/bloomberg-identifiers, instrument-identifiers/overview, instrument-identifiers/corporate-actions-impact, regulatory/fdta-joint-data-standards]
---

The **Financial Instrument Global Identifier** (FIGI) is an open, free identifier that covers almost every
asset class, including instruments that have no ISIN (many listings, loans, OTC instruments and crypto).
Bloomberg created it as the "BBGID" and is its **Registration Authority**. The standard is published by the
Object Management Group (OMG) and was adopted in the US as **ANSI X9.145**.

## At a glance

| Property | Value |
|---|---|
| Standard | OMG FIGI specification · ANSI X9.145 |
| Registration authority | Bloomberg. Further *certified providers* can issue under their own prefix (for example Kaiko for digital assets) |
| Scope | Three levels: **venue FIGI** (listing, level 4), **composite FIGI** (country, level 3), **share class FIGI** (global instrument, level 2) |
| Length | 12 characters |
| Character set | Upper-case consonants and digits (**no vowels**) |
| Check digit | Yes: the 12th character, modulus 10 "double-add-double" (as CUSIP) |
| Reused? | **Never** reused or reassigned. A FIGI stays with its instrument for life |
| Licence | Free. Metadata under the MIT licence. Mapping via the OpenFIGI API |
| Bloomberg fields | `ID_BB_GLOBAL`, `COMPOSITE_ID_BB_GLOBAL`, `ID_BB_GLOBAL_SHARE_CLASS_LEVEL` |

## Format

```
 B B G 0 0 0 B L N N H 6
 └┬┘ │ └──────┬──────┘ └ check digit
  │  │        └ 8 characters: consonants or digits
  │  └ always "G" (for "global")
  └ 2-character provider prefix ("BB" = Bloomberg)
```

* Positions 1–2: provider prefix, consonants only. The combinations `BS`, `BM`, `GG`, `GB`, `GH`, `KY` and
  `VG` are **excluded**, so a FIGI can never look like an ISIN with a real country prefix.
* Position 3: always `G`.
* Positions 4–11: consonants and digits.
* Position 12: check digit.

Regex: `^[B-DF-HJ-NP-TV-Z]{2}G[B-DF-HJ-NP-TV-Z0-9]{8}[0-9]$`. Then reject the excluded prefixes in code.

## Check digit

The same algorithm as CUSIP, applied to the first 11 characters: letters are 10–35, every second character
(positions 2, 4, 6 …) is doubled, the digits are summed, and check = `(10 − sum mod 10) mod 10`.

```python
def figi_ok(s: str) -> bool:
    if (len(s) != 12 or s[2] != "G" or s[:2] in {"BS", "BM", "GG", "GB", "GH", "KY", "VG"}
            or any(c in "AEIOU" for c in s) or not s[11].isdigit()):
        return False
    total = 0
    for i, c in enumerate(s[:11]):
        n = int(c, 36) * (2 if i % 2 == 1 else 1)
        total += n // 10 + n % 10
    return (10 - total % 10) % 10 == int(s[11])

assert figi_ok("BBG000BLNNH6") and figi_ok("BBG000B9XRY4") and not figi_ok("BBG000BLNNH7")
```

## The three levels

Apple common stock as an example:

| Level | Field | FIGI | Corresponds to |
|---|---|---|---|
| Share class (global) | `ID_BB_GLOBAL_SHARE_CLASS_LEVEL` | `BBG001S5N8V8` | The instrument: roughly the ISIN `US0378331005` |
| Composite (country) | `COMPOSITE_ID_BB_GLOBAL` | `BBG000B9XRY4` | `AAPL US Equity`: all US trading |
| Venue (exchange) | `ID_BB_GLOBAL` | `BBG000B9Y5X2` | `AAPL UW Equity`: Nasdaq Global Select |

Every US exchange where Apple trades (NYSE Arca, Cboe venues, IEX …) has its own venue FIGI under the same
composite. Apple's listings in Germany, Mexico and other countries each have their own composite FIGI, all
under the same share class FIGI.

<div class="notice info"><b>Not every asset class has all three levels.</b> Bonds, loans and OTC instruments
usually have a single FIGI (for bonds, often one per issue, like an ISIN). The composite/share class hierarchy
mainly applies to exchange-traded equity-like instruments.</div>

## OpenFIGI API

OpenFIGI (openfigi.com) maps third-party identifiers to FIGIs for free:

```
POST https://api.openfigi.com/v3/mapping
Content-Type: application/json

[{"idType": "ID_ISIN", "idValue": "US0378331005", "exchCode": "US"}]
```

* Common `idType` values are `ID_ISIN`, `ID_CUSIP`, `ID_SEDOL`, `TICKER`, `ID_BB_GLOBAL`, `ID_WERTPAPIER` and
  `ID_COMMON`.
* Filter with `exchCode`, `micCode`, `currency` or `marketSecDes` (for example `Equity`) to get one listing
  instead of all of them.
* Without an API key the rate limits are low. A free key raises them, and bulk files are also available.

## Corporate actions

| Event | Venue FIGI | Composite FIGI | Share class FIGI |
|---|---|---|---|
| Ticker change | Same | Same | Same |
| Name change, new CUSIP/ISIN | Usually same: identifiers are updated on the existing record | Usually same | Usually same |
| Move to another exchange in the same country | New venue FIGI for the new exchange | Same | Same |
| New listing in another country | New | New | Same |
| Merger: target absorbed | Retired (inactive, never reused) | Retired | Retired |
| Spin-off: new company | New | New | New |

<div class="notice warn"><b>Check what your vendor does on "new security" events.</b> Where an event creates a
genuinely new instrument (a redomicile with a share exchange, or a class conversion), Bloomberg creates new
FIGIs and links the old ones as inactive. Don't assume a FIGI survives every ISIN change, and don't assume
it never does: reconcile using the corporate-action record.</div>

## Gotchas for reference data

* Store all three levels. Prices need the venue or composite FIGI, while holdings and corporate actions need
  the share class FIGI.
* A FIGI's **existence** says nothing about whether the security is active. Check `MARKET_STATUS` or your
  vendor's status field.

## Sources

OMG FIGI specification (omg.org/spec/FIGI) · openfigi.com and the API documentation · ANSI X9.145 ·
Bloomberg FIGI allocation rules.
