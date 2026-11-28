---
title: "Tickers, trading symbols, MIC and derivative symbology"
section: instrument-identifiers
group: Listing & trading
order: 70
summary: Exchange tickers and how they differ across markets and vendors, share-class notation, the ISO 10383 MIC, the 21-character OCC option symbol and futures month codes.
updated: 2026-11-28
tags: [ticker, mic, iso-10383, options, futures, symbology]
related: [instrument-identifiers/bloomberg-identifiers, instrument-identifiers/ric-permid, instrument-identifiers/overview, market-data/level-1-vs-level-2]
---

A **ticker** (or trading symbol) is the code an exchange uses to identify a listing on its own venue. Tickers
are the identifiers traders and end users know, and the worst ones to use as keys: each exchange assigns its
own, they change with corporate actions, and they are recycled.

## At a glance

| Property | Value |
|---|---|
| Issued by | Each exchange or listing authority (for example NYSE, Nasdaq, LSE, Deutsche Börse) |
| Scope | Listing / venue (level 4). Only unique **within one venue or market**, at one point in time |
| Format | Market specific: letters (US, UK), digits (Japan, Hong Kong, China, Korea, Taiwan) or mixed (Brazil) |
| Check digit | None |
| Reused? | **Yes.** After a delisting the symbol can go to another company |
| Key with | Ticker + MIC + date. Better still, map to ISIN + MIC or to the venue FIGI |

## Formats by market

| Market | Format | Example | Notes |
|---|---|---|---|
| US (NYSE, Nasdaq …) | 1–5 letters, plus a class or suffix | `IBM`, `AAPL`, `BRK.B` | Shared symbol space across US venues (CQS/UTP plans) |
| UK (LSE) | TIDM: 2–4 alphanumeric characters | `VOD`, `BARC` | TIDM = Tradable Instrument Display Mnemonic |
| Germany (Xetra) | Usually 3–4 alphanumeric characters | `SAP` | WKN and ISIN are more common in Germany than tickers |
| France / Euronext | Mnemonic, 2–5 letters | `BNP` | |
| Japan (TSE) | 4-character securities code. Since 2024, new codes can contain letters | `7203`, `130A` | Assigned by the Securities Identification Code Committee (SICC) |
| Hong Kong | Numeric, up to 5 digits | `5` / `0005` | Usually displayed with leading zeros |
| China (SSE, SZSE) | 6 digits | `600519` | The prefix shows the exchange and board. See [national codes]({{ site.baseurl }}{% link _kb/instrument-identifiers/national-codes.md %}) |
| Korea (KRX) | 6 digits | `005930` | |
| Taiwan (TWSE) | 4 digits (ETFs longer) | `2330` | |
| India (NSE / BSE) | NSE: alphabetic symbol. BSE: 6-digit scrip code | `RELIANCE` / `500325` | |
| Brazil (B3) | 4 letters + a number for the share type | `PETR3`, `PETR4`, `BOVA11` | `3` = common (ON), `4` = preferred (PN), `11` = units / ETFs |
| Australia (ASX) | 3 characters (more for some products) | `BHP` | Embedded in `AU` ISINs |
| Canada (TSX) | Letters + class suffix | `SHOP`, `RCI.B` | |

### US share classes and suffixes

The same Berkshire Hathaway class B listing is written differently in different systems:

| Convention | Code |
|---|---|
| Exchange / CQS style | `BRK.B` |
| Bloomberg | `BRK/B US Equity` |
| LSEG RIC | `BRKb.N` |
| Many retail and web sites | `BRK-B` |
| Some OMS / FIX feeds | `BRK B` (space), using FIX `SymbolSfx` |

Legacy Nasdaq 5th-letter suffixes still appear in older data. For example, `Q` marks a bankruptcy (the company
keeps trading OTC as `XXXXQ`), and `F` and `Y` mark foreign issues and ADRs.

## MIC: ISO 10383

The **Market Identifier Code** identifies trading venues. It is maintained by SWIFT as the ISO 10383
registration authority and published (free) monthly.

| Property | Value |
|---|---|
| Format | 4 alphanumeric characters, `^[A-Z0-9]{4}$` |
| Operating MIC | The legal operator / exchange group venue, for example `XNAS` (Nasdaq), `XLON`, `XPAR` |
| Segment MIC | A market segment under an operating MIC, for example `XNGS` (Nasdaq Global Select), `XNCM` (Nasdaq Capital Market) |
| Other | Every MTF, OTF, systematic internaliser and APA has its own MIC. `XOFF` = off exchange, `XXXX` = no venue (MiFIR reporting) |
| Lifecycle | Each MIC has a status (active, updated, expired) and a creation / expiry date. Keep the history |

Use **ISIN + MIC** (operating or segment MIC, applied consistently) + currency as the regulatory listing key.
MiFIR reference data (FIRDS) is published by ISIN + MIC.

## Listed options: OCC / OSI symbol

US listed options use the 21-character **Options Symbology Initiative** (OSI) format:

```
AAPL  260116C00200000
└─┬──┘└─┬──┘│└──┬───┘
  │     │   │   └ strike × 1000, 8 digits (200.000)
  │     │   └ C = call, P = put
  │     └ expiry YYMMDD (2026-01-16)
  └ root symbol, left-aligned and space-padded to 6
```

Regex: `^[A-Z0-9 ]{6}\d{6}[CP]\d{8}$`. Adjusted options (after a corporate action) get a new root, often the
original root plus a digit, for example `AAPL1`.

## Futures: month codes

Exchange-traded futures are identified by **root + month code + year**, for example `ESZ5` / `ESZ25` (E-mini
S&P 500, December 2025):

| Month | Jan | Feb | Mar | Apr | May | Jun | Jul | Aug | Sep | Oct | Nov | Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Code | `F` | `G` | `H` | `J` | `K` | `M` | `N` | `Q` | `U` | `V` | `X` | `Z` |

* The year is 1 or 2 digits depending on the vendor and venue (CME Globex uses 1 digit, for example `ESZ5`).
  A one-digit year is ambiguous across decades, so always store the full expiry date.
* Roots differ by venue and vendor: CME `ES`, Bloomberg `ES… Index`, LSEG `ES…`. Map them through an
  exchange contract master, not by string rules.

## Gotchas for reference data

<div class="notice warn"><b>Tickers are recycled.</b> Historical data keyed by ticker alone attributes old
prices to the wrong company. Always key by a permanent identifier and keep the ticker as an effective-dated
attribute (<code>valid_from</code> / <code>valid_to</code>).</div>

<div class="notice warn"><b>Numeric tickers lose zeros.</b> <code>0005</code>, <code>005930</code> and
<code>000001</code> must be stored as text.</div>

## Sources

ISO 10383 MIC list (iso20022.org/market-identifier-codes) · OCC / OSI specification · CME Group month codes ·
exchange symbology guides (NYSE, Nasdaq, LSE, JPX, B3).
