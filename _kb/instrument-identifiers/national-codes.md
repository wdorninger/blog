---
title: "National securities codes"
section: instrument-identifiers
group: National numbers
order: 35
summary: WKN, Valor, Common Code, Sicovam, and the Japanese, Korean, Chinese, Hong Kong, Taiwanese, Indian, Australian and Brazilian local codes, with format, issuer, scope and relationship to the ISIN.
updated: 2026-11-28
tags: [wkn, valor, common-code, national-identifiers, asia]
related: [instrument-identifiers/isin, instrument-identifiers/cusip-cins, instrument-identifiers/sedol, instrument-identifiers/tickers-symbols]
---

Before ISIN, every market had its own securities number, and most of them are still in daily use in their
home markets: on statements, in custody messages, in retail systems and in regulatory reports. For
[CUSIP]({{ site.baseurl }}{% link _kb/instrument-identifiers/cusip-cins.md %}) and [SEDOL]({{ site.baseurl }}{% link _kb/instrument-identifiers/sedol.md %})
see their own articles.

## Europe

| Code | Country | Issuer | Format | Check digit | Scope | ISIN relationship |
|---|---|---|---|---|---|---|
| **WKN** (Wertpapierkennnummer) | DE | WM Datenservice (the German NNA) | 6 alphanumeric, `^[A-Z0-9]{6}$` (originally numeric only) | None | Instrument | `DE000` + WKN + check digit, for example WKN `716460` ↔ `DE0007164600` |
| **Valor** (Valorennummer) | CH, LI | SIX Financial Information (the Swiss NNA) | 5–9 digits, `^[0-9]{5,9}$` | None | Instrument | `CH` + zero-padded Valor + check digit, for example `1203204` ↔ `CH0012032048` |
| **Common Code** | International (ICSDs) | Euroclear / Clearstream | 9 digits, `^[0-9]{9}$` | None | Instrument | `XS` + Common Code + check digit |
| **Sicovam** | FR (legacy) | Euroclear France | 5–6 digits | None | Instrument | Embedded in older `FR0000…` ISINs, for example BNP Paribas `FR0000131104`. Superseded by ISIN |
| **Austrian, Belgian, Dutch, Italian … codes** | various | NNAs | — | — | — | Largely replaced by ISIN. Still in some legacy files |

<div class="notice info"><b>In Germany and Switzerland, ISIN and WKN / Valor are interchangeable.</b> They are
one-to-one at instrument level, and the WKN or Valor can be read directly from a DE or CH ISIN. That is not
true for securities from other countries. Look those up.</div>

## Asia-Pacific

| Code | Market | Issuer | Format | Check digit | Scope | Notes |
|---|---|---|---|---|---|---|
| **Securities code** | Japan | Securities Identification Code Committee (SICC, JPX) | 4 characters. Purely numeric before 2024; codes assigned from January 2024 contain a letter, for example `130A` | None | Instrument / listing | Existing numeric codes are unchanged. `JP` ISINs cannot be derived from the code (Toyota `7203` ↔ `JP3633400001`) |
| **KRX short code** | Korea | Korea Exchange | 6 digits, `^[0-9]{6}$` | None | Instrument | `KR7` + code + `00` + check digit, for example `005930` ↔ `KR7005930003` |
| **A-share code** | China (SSE) | Shanghai Stock Exchange | 6 digits: `600`, `601`, `603`, `605` main board · `688` STAR Market | None | Listing | ISINs are `CNE…` and not derivable, for example Kweichow Moutai `600519` ↔ `CNE0000018R8` |
| **A-share code** | China (SZSE) | Shenzhen Stock Exchange | 6 digits: `000`, `001`, `002`, `003` main board · `300`, `301` ChiNext | None | Listing | B shares and the Beijing Stock Exchange use other ranges |
| **Stock code** | Hong Kong | HKEX | Up to 5 digits, usually shown with 4–5 digits and leading zeros (`0005`, `00700`) | None | Listing | Dual-counter (HKD / RMB) lines have separate stock codes |
| **Stock code** | Taiwan | TWSE / TPEx | 4 digits for shares (`2330`). ETFs and warrants are longer | None | Listing | `TW000` + code + `00` + check digit, for example `TW0002330008` |
| **Scrip code / symbol** | India | BSE (6 digits, `500325`), NSE (alphabetic, `RELIANCE`) | — | None | Listing | ISINs `INE…` are assigned by NSDL, for example `INE002A01018`. Partly-paid and other lines get separate ISINs |
| **ASX code** | Australia | ASX | 3 characters for shares, longer for options and warrants | None | Listing | `AU000000` + code + check digit, for example `BHP` ↔ `AU000000BHP4` |
| **Stock code** | Singapore | SGX | 3–4 alphanumeric | None | Listing | |

## Americas

| Code | Market | Format | Notes |
|---|---|---|---|
| **CUSIP** | US / CA | 9 characters | See [CUSIP and CINS]({{ site.baseurl }}{% link _kb/instrument-identifiers/cusip-cins.md %}) |
| **B3 ticker** | Brazil | 4 letters + type number, for example `PETR3` (common), `PETR4` (preferred), `xxxx11` (units, ETFs, FIIs) | ISINs are `BR…`, for example `BRPETRACNPR6`, and not derivable |
| **BMV ticker** | Mexico | Letters + series, for example `WALMEX *` | The series matters, so store ticker + series. `*` = single series |

## Using national codes in a security master

* Store every national code as an **effective-dated cross-reference** with a `code_type` and an issuing
  market, never as columns named after countries.
* Derive ISINs only for the markets in the "ISIN relationship" column above, and then **verify the check
  digit and existence**.
* Keep them as **text**. Most of them have significant leading zeros.

## Sources

WM Datenservice (wmdaten.de) · SIX Financial Information · Euroclear / Clearstream · JPX SICC
(jpx.co.jp/english/sicc) · KRX · SSE / SZSE / HKEX / TWSE / BSE / NSE / ASX / B3 symbology documentation · ANNA.
