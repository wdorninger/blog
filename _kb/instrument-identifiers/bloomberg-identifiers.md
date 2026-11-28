---
title: "Bloomberg identifiers and tickers"
section: instrument-identifiers
group: Vendor identifiers
order: 50
summary: Bloomberg ticker syntax and yellow keys, exchange vs composite codes, and the ID_BB_* fields (global, composite, share class, unique, company, security) you need in a security master.
updated: 2026-11-28
tags: [bloomberg, figi, tickers, data-license, symbology]
related: [instrument-identifiers/figi, instrument-identifiers/ric-permid, instrument-identifiers/tickers-symbols, instrument-identifiers/corporate-actions-impact]
---

Bloomberg uses two kinds of key. **Tickers** are human-readable, change over time and get reused.
**Numeric and FIGI identifiers** (`ID_BB_*`) are permanent. Bloomberg Data License, B-PIPE and BLPAPI
requests accept both, but a security master should store the permanent ones.

<div class="notice warn"><b>Check field names against FLDS / Data License documentation.</b> The mnemonics below
are the commonly used Data License / BLPAPI names as of 2026. Coverage and exact definitions are per your
Bloomberg licence.</div>

## Ticker syntax

A Bloomberg security string is **identifier + market sector ("yellow key")**:

| Asset class | Pattern | Example |
|---|---|---|
| Equity, composite | `TICKER CC Equity` | `IBM US Equity`, `VOD LN Equity` |
| Equity, exchange | `TICKER EE Equity` | `IBM UN Equity` (NYSE), `AAPL UW Equity` (Nasdaq GS) |
| Equity option | `TICKER CC MM/DD/YY C/P STRIKE Equity` | `AAPL US 01/16/26 C200 Equity` |
| Government bond | `TICKER COUPON MATURITY Govt` | `T 4 1/2 11/15/33 Govt` |
| Corporate bond | `TICKER COUPON MATURITY Corp` | `IBM 4.15 05/15/39 Corp` (illustrative) |
| By identifier | `/isin/…`, `/cusip/…`, `/sedol1/…`, `/bbgid/…` | `/isin/US0378331005`, `/bbgid/BBG000BLNNH6` |
| Future, specific | `ROOT MONTH YEAR Yellowkey` | `ESZ5 Index`, `CLF6 Comdty` |
| Future, generic | `ROOT N Yellowkey` (N-th contract) | `CL1 Comdty`, `ES1 Index` |
| Index | `TICKER Index` | `SPX Index`, `UKX Index` |
| FX | `PAIR Curncy` | `EURUSD Curncy` |
| Pricing source | `… @SOURCE` or `/ISIN@BVAL` | `T 4 1/2 11/15/33@BGN Govt` |

**Yellow keys** (`MARKET_SECTOR_DES`): `Govt`, `Corp`, `Mtge`, `M-Mkt`, `Muni`, `Pfd`, `Equity`, `Comdty`,
`Index`, `Curncy`.

### Exchange and composite codes

Equity tickers carry either a **composite** code (country, consolidated) or an **exchange** code (a
specific venue). Common codes:

| Composite | Exchange codes (examples) |
|---|---|
| `US` United States | `UN` NYSE · `UW` Nasdaq Global Select · `UQ` Nasdaq Global Market · `UR` Nasdaq Capital Market · `UA` NYSE American · `UP` NYSE Arca |
| `LN` United Kingdom | `LN` London Stock Exchange |
| `GR` Germany | `GY` Xetra · further codes for the regional exchanges |
| `FP` France | `FP` Euronext Paris |
| `NA` Netherlands | `NA` Euronext Amsterdam |
| `SW` Switzerland | `SE` SIX Swiss Exchange |
| `JP` Japan | `JT` Tokyo |
| `HK` Hong Kong | `HK` |
| `CN` Canada | `CT` Toronto |
| `AU` Australia | `AT` ASX |

<div class="notice info"><b>Composite vs exchange:</b> <code>IBM US Equity</code> is the consolidated US line
(composite FIGI). <code>IBM UN Equity</code> is NYSE only (venue FIGI). In markets with one main venue, the
composite and exchange codes can be identical (<code>LN</code>, <code>FP</code>, <code>HK</code>).</div>

## Identifier fields

| Field | Level | Description |
|---|---|---|
| `ID_BB_GLOBAL` | Venue | FIGI of this listing (or of the instrument, for bonds and similar) |
| `COMPOSITE_ID_BB_GLOBAL` | Country | Composite FIGI |
| `ID_BB_GLOBAL_SHARE_CLASS_LEVEL` | Instrument | Share class FIGI |
| `ID_BB_UNIQUE` | Instrument | Legacy Bloomberg unique ID: a market-sector prefix (for example `EQ`) followed by digits. Still found in older systems. Prefer FIGI for new work |
| `ID_BB_COMPANY` | Issuer | Numeric Bloomberg company ID |
| `ID_BB_ULTIMATE_PARENT_CO` | Issuer | Company ID of the ultimate parent |
| `ID_BB_SECURITY` | Instrument | Numeric security number within the company |
| `TICKER` / `EXCH_CODE` | — | Ticker root and exchange code (`IBM`, `UN`) |
| `TICKER_AND_EXCH_CODE` | — | `IBM UN` |
| `COMPOSITE_EXCH_CODE` | — | Composite code (`US`) |
| `PARSEKYABLE_DES` | — | The full requestable string, for example `IBM UN Equity` |
| `MARKET_SECTOR_DES` | — | Yellow key |
| `SECURITY_TYP`, `SECURITY_TYP2` | — | Bloomberg security type (for example `Common Stock`, `ADR`, `ETP`) |
| `ID_ISIN`, `ID_CUSIP`, `ID_SEDOL1`, `ID_SEDOL2` | — | Cross-references to public identifiers. `ID_SEDOL1` is the primary SEDOL |
| `ID_WERTPAPIER`, `ID_VALOREN`, `ID_COMMON`, `ID_LOCAL` | — | WKN, Valor, Common Code, local exchange code |
| `ID_MIC_PRIM_EXCH`, `ID_MIC_LOCAL_EXCH` | — | MIC of the primary and of this exchange |
| `EQY_PRIM_EXCH`, `EQY_PRIM_SECURITY_COMP_EXCH` | — | Primary exchange and composite of the primary security |

## Corporate actions

* **Ticker change:** `TICKER` and `PARSEKYABLE_DES` change. All FIGIs and `ID_BB_*` numbers stay the same.
  Requests using the old ticker stop resolving (or later resolve to a different company), so re-key by FIGI.
* **Exchange move** (for example NYSE → Nasdaq): the exchange code and venue FIGI change (`UN` → `UW`). The
  composite (`US`) and composite FIGI stay the same.
* **Identifier changes** (new CUSIP or ISIN): `ID_CUSIP` / `ID_ISIN` update on the same Bloomberg security in
  the usual case.
* **Delisted or acquired:** the security becomes inactive (`MARKET_STATUS`). Bloomberg often marks
  historical tickers with a suffix or date in the description. Request history by FIGI.

## Gotchas for reference data

<div class="notice warn"><b>Never store the ticker string as the key.</b> Tickers get reused: a ticker freed
by a delisting can be given to a different company months later, and the old string then silently returns
the new company's data.</div>

<div class="notice warn"><b>Share-class separators differ by vendor.</b> Bloomberg writes <code>BRK/B US</code>,
exchanges write <code>BRK.B</code>, and others use <code>BRK-B</code> or <code>BRKb</code>. Normalise them
through the FIGI, not string rules. See <a href="{{ site.baseurl }}{% link _kb/instrument-identifiers/tickers-symbols.md %}">Tickers
and trading symbols</a>.</div>

## Sources

Bloomberg Data License field documentation (FLDS, DL field lists) · OpenFIGI documentation · Bloomberg
exchange code list (EXCH on the Terminal).
