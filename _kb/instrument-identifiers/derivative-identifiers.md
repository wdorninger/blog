---
title: "CFI, FISN, UPI, OTC ISIN and UTI"
section: instrument-identifiers
group: Global standards
order: 15
summary: The ISO classification (CFI) and short-name (FISN) codes assigned with every ISIN, and the identifiers for OTC derivatives used in MiFIR, EMIR and CFTC reporting (UPI, EZ ISINs, UTI).
updated: 2026-11-28
tags: [cfi, fisn, upi, uti, dsb, otc-derivatives, regulatory-reporting]
related: [classifications/cfi, instrument-identifiers/isin, regulatory/mifir-emir-reference-data]
---

These identifiers either describe an instrument (CFI, FISN) or identify OTC derivatives that have no exchange
listing (UPI, OTC ISIN). The UTI identifies a **transaction**, not an instrument, but it travels with the
same regulatory reports.

## At a glance

| Code | Standard | Assigned by | Format | Identifies |
|---|---|---|---|---|
| **CFI** | ISO 10962:2021 | NNAs (with the ISIN). The DSB for OTC | 6 letters, `^[A-Z]{6}$` | Instrument **type and attributes** |
| **FISN** | ISO 18774 | NNAs (with the ISIN) | ≤ 35 characters: issuer short name `/` instrument description | Instrument **short name** |
| **OTC ISIN** | ISO 6166 | Derivatives Service Bureau (DSB) | 12 characters, prefix `EZ` | One OTC derivative **instrument** (all terms, including the maturity date) |
| **UPI** | ISO 4914 | DSB (the UPI Service Provider) | 12 characters, prefix `QZ` | An OTC derivative **product** (no maturity, no notional) |
| **UTI** | ISO 23897 | The generating counterparty or venue | Up to 52 characters: the generator's LEI (20) + a unique value | One **transaction** |

## CFI: ISO 10962

The first character is the **category**, the second the **group**, and characters 3–6 are **attributes**
that depend on the group. `X` means "not applicable / unknown".

| Category | Meaning | Example |
|---|---|---|
| `E` | Equities | `ESVUFR`: common share, voting, no restrictions, fully paid, registered |
| `D` | Debt instruments | `DB…`: bonds (attributes: interest type, guarantee, redemption, form) |
| `C` | Collective investment vehicles | `CI…`: standard investment funds |
| `R` | Entitlements (rights, warrants) | |
| `O` | Listed options | |
| `F` | Futures | |
| `S` | Swaps | |
| `H` | Non-listed and complex listed options | |
| `I` | Spot | |
| `J` | Forwards | |
| `K` | Strategies | |
| `L` | Financing | |
| `T` | Referential instruments (currencies, indices, rates …) | |
| `M` | Others / miscellaneous | |

Full group and attribute tables are in [CFI classification]({{ site.baseurl }}{% link _kb/classifications/cfi.md %}).

* MiFIR requires the CFI in FIRDS reference data and transaction reports.
* The CFI can **change** during the life of an instrument, for example when shares become fully paid or terms
  are amended. Keep it effective-dated.

## FISN: ISO 18774

Format: `ISSUER SHORT NAME/ABBREVIATED INSTRUMENT DESCRIPTION`

* Issuer short name: up to 15 characters.
* Description: up to 19 characters, built from standard abbreviations (for example `SH` share,
  `BD` bond, coupon, maturity).
* Example pattern: `APPLE INC/SH`. For a bond: `ISSUER/4.5 BD 20331115`.
* Regex (structure only): `^[^/]{1,15}/[^/]{1,19}$`.

FISN is useful as a **standard display name** when vendor names differ. It changes when the issuer's name
changes.

## OTC derivative identifiers

### OTC ISIN (`EZ…`)

* Created on demand by the **DSB** from a product template plus the instrument's terms (underlying, tenor,
  expiry …).
* Required under **MiFIR** for OTC derivatives that are *traded on a trading venue* (ToTV), and in transaction
  reporting.
* A new OTC ISIN is generated per expiry date, so one product family produces many ISINs.

### UPI (`QZ…`)

* ISO 4914. The DSB is designated by the FSB as the sole UPI service provider.
* Identifies the **product** at a coarser level than the OTC ISIN (no maturity date), for aggregating
  swap-data-repository data across jurisdictions.
* Live for **CFTC** reporting since January 2024, and adopted in EMIR, UK EMIR, ASIC, MAS, JFSA and other
  regimes. Each jurisdiction has its own go-live date.
* Hierarchy: UPI (product) → OTC ISIN (instrument) → UTI (trade).

### UTI

* ISO 23897. Up to 52 characters, usually the generating entity's **LEI** followed by a unique sequence.
* Generated once per trade and shared with the counterparty. Both report the same UTI.
* The CPMI-IOSCO *UTI generation waterfall* decides which party generates it.

<div class="notice warn"><b>Fees and licences.</b> Basic DSB access (searching, small volumes) is free, but
programmatic and high-volume users pay annual DSB fees. Plan for this in OTC reference data budgets.</div>

## Sources

ISO 10962:2021 · ISO 18774 · ISO 4914 · ISO 23897 · Derivatives Service Bureau (anna-dsb.com) · FSB UPI
governance · ESMA FIRDS · CFTC Part 45 technical specification.
