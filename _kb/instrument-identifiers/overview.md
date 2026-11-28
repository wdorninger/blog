---
title: "Instrument identifiers: overview and comparison"
section: instrument-identifiers
group: Overview
order: 1
summary: Which identifier names which level (issue, share class, country, venue), with format, checksum, issuer, licensing and corporate-action behaviour for every common identifier.
updated: 2026-11-28
tags: [identifiers, security-master, symbology]
related: [instrument-identifiers/corporate-actions-impact, instrument-identifiers/isin, instrument-identifiers/figi, instrument-identifiers/bloomberg-identifiers, instrument-identifiers/ric-permid]
---

No single identifier names "a security". Each one is assigned by a different body, for a different purpose,
at a different **level** of the instrument hierarchy. A security master has to store all of them, know which
level each one points to, and keep their history, because many of them change during corporate actions.

## The identifier hierarchy

<div class="panel" style="font-size:14px;line-height:1.5;margin:0 0 1.2em">
<table>
<tr><th>Level</th><th>What it is</th><th>Identifiers at this level</th></tr>
<tr><td><b>1 · Issuer</b></td><td>The legal entity that issued the instrument</td><td>LEI, national company numbers, PermID (Organization), <code>ID_BB_COMPANY</code></td></tr>
<tr><td><b>2 · Instrument / issue</b></td><td>The security itself (one share class, one bond issue), independent of where it trades</td><td>ISIN, CUSIP / CINS, WKN, Valor, Common Code, Share Class FIGI, PermID (Instrument), CFI, FISN</td></tr>
<tr><td><b>3 · Country composite</b></td><td>All trading of the instrument in one country, consolidated</td><td>Composite FIGI, Bloomberg composite ticker (<code>IBM US Equity</code>), SEDOL (market level)</td></tr>
<tr><td><b>4 · Listing / venue</b></td><td>Trading on one exchange or MTF</td><td>Venue FIGI, RIC, PermID (Quote), exchange ticker + MIC, Bloomberg exchange ticker (<code>IBM UN Equity</code>)</td></tr>
<tr><td><b>5 · Trading line</b></td><td>One currency or segment on a venue (for example a GBP and a USD line on the LSE)</td><td>SEDOL (per currency line), RIC variants, venue FIGI</td></tr>
</table>
</div>

<div class="notice info"><b>Rule of thumb:</b> prices, volumes and quotes belong to a <i>listing</i> (level 4–5).
Terms, corporate actions and holdings belong to the <i>instrument</i> (level 2). Store your data at the level the
identifier points to, never "up" or "down" a level.</div>

## Master comparison

| Identifier | Issuer / standard | Level | Length | Format (regex) | Check digit | Reused? | Licence | On corporate actions |
|---|---|---|---|---|---|---|---|---|
| [ISIN]({{ site.baseurl }}{% link _kb/instrument-identifiers/isin.md %}) | NNAs, ANNA · ISO 6166 | Instrument | 12 | `^[A-Z]{2}[A-Z0-9]{9}[0-9]$` | Luhn (letters → numbers) | Never | Free to use; bulk feeds licensed | New on redomicile, many mergers and reverse splits (US), and interim lines |
| [CUSIP]({{ site.baseurl }}{% link _kb/instrument-identifiers/cusip-cins.md %}) | CUSIP Global Services · ANSI X9.6 | Instrument | 9 | `^[0-9A-Z]{6}[0-9A-Z*@#]{2}[0-9]$` | Mod 10 "double-add-double" | Not reassigned | Licensed (CGS) | New on issuer name change and reverse split (US practice) |
| [CINS]({{ site.baseurl }}{% link _kb/instrument-identifiers/cusip-cins.md %}) | CGS | Instrument (non-US/CA) | 9 | `^[A-Z][0-9A-Z]{5}[0-9A-Z*@#]{2}[0-9]$` | As CUSIP | Not reassigned | Licensed | As CUSIP |
| [SEDOL]({{ site.baseurl }}{% link _kb/instrument-identifiers/sedol.md %}) | LSEG SEDOL Masterfile | Market / line | 7 | `^[0-9BCDFGHJKLMNPQRSTVWXYZ]{6}[0-9]$` | Weighted 1-3-1-7-3-9 mod 10 | Not reassigned | Licensed (LSEG) | New for new market or currency lines; usually kept on a name change |
| [WKN]({{ site.baseurl }}{% link _kb/instrument-identifiers/national-codes.md %}) | WM Datenservice (DE) | Instrument | 6 | `^[A-Z0-9]{6}$` | None | — | Licensed (WM) | Follows the DE ISIN |
| [Valor]({{ site.baseurl }}{% link _kb/instrument-identifiers/national-codes.md %}) | SIX Financial Information (CH) | Instrument | 5–9 | `^[0-9]{5,9}$` | None | — | Licensed (SIX) | Follows the CH ISIN |
| [Common Code]({{ site.baseurl }}{% link _kb/instrument-identifiers/national-codes.md %}) | Euroclear / Clearstream | Instrument | 9 | `^[0-9]{9}$` | None | — | Via the ICSDs | Basis of `XS` ISINs |
| [FIGI]({{ site.baseurl }}{% link _kb/instrument-identifiers/figi.md %}) | OMG · ANSI X9.145; Bloomberg RA | Venue | 12 | `^[B-DF-HJ-NP-TV-Z]{2}G[B-DF-HJ-NP-TV-Z0-9]{8}[0-9]$` | As CUSIP over 11 chars | Never | Free (MIT) | Usually kept on ticker or name change; new on a new listing |
| [Composite FIGI]({{ site.baseurl }}{% link _kb/instrument-identifiers/figi.md %}) | OMG; Bloomberg | Country | 12 | as FIGI | As FIGI | Never | Free | Kept across venue moves within a country |
| [Share Class FIGI]({{ site.baseurl }}{% link _kb/instrument-identifiers/figi.md %}) | OMG; Bloomberg | Instrument (global) | 12 | as FIGI | As FIGI | Never | Free | Kept while the share class exists |
| [Bloomberg ticker]({{ site.baseurl }}{% link _kb/instrument-identifiers/bloomberg-identifiers.md %}) | Bloomberg | Country or venue | var. | `TICKER EXCH YellowKey` | None | **Yes** | Bloomberg terms | Changes with the exchange ticker |
| [RIC]({{ site.baseurl }}{% link _kb/instrument-identifiers/ric-permid.md %}) | LSEG | Venue / quote | var. | `ROOT.SUFFIX` | None | **Yes** (old one gets `^`) | LSEG terms | Changes with ticker or venue; old RIC retired |
| [PermID]({{ site.baseurl }}{% link _kb/instrument-identifiers/ric-permid.md %}) | LSEG | Org / instrument / quote | numeric | `^[0-9]{1,13}$` | None | Never | Free via permid.org | Persistent |
| [Exchange ticker]({{ site.baseurl }}{% link _kb/instrument-identifiers/tickers-symbols.md %}) | Each exchange | Venue | 1–6+ | market specific | None | **Yes** | Exchange | Changes freely; recycled after delisting |
| [MIC]({{ site.baseurl }}{% link _kb/instrument-identifiers/tickers-symbols.md %}) | ISO 10383 (SWIFT RA) | Venue | 4 | `^[A-Z0-9]{4}$` | None | No | Free | — |
| [CFI]({{ site.baseurl }}{% link _kb/instrument-identifiers/derivative-identifiers.md %}) | ISO 10962, assigned by NNAs | Instrument (classification) | 6 | `^[A-Z]{6}$` | None | n/a | Free | Can change when terms change |
| [FISN]({{ site.baseurl }}{% link _kb/instrument-identifiers/derivative-identifiers.md %}) | ISO 18774, assigned by NNAs | Instrument (short name) | ≤ 35 | `^[^/]{1,15}/[^/]{1,19}$` | None | n/a | Free | Changes with the issuer name |
| [UPI]({{ site.baseurl }}{% link _kb/instrument-identifiers/derivative-identifiers.md %}) | ISO 4914, DSB | OTC product | 12 | `^QZ[A-Z0-9]{9}[0-9]$` | Yes (last character) | Never | DSB fees | n/a |
| [OTC ISIN]({{ site.baseurl }}{% link _kb/instrument-identifiers/derivative-identifiers.md %}) | DSB | OTC instrument | 12 | `^EZ[A-Z0-9]{9}[0-9]$` | As ISIN | Never | DSB fees | n/a |
| [National codes]({{ site.baseurl }}{% link _kb/instrument-identifiers/national-codes.md %}) | JPX, KRX, SSE/SZSE, HKEX, TWSE, BSE/NSE, ASX … | Instrument or listing | 3–6 | market specific | Mostly none | Varies | Exchange | See article |

Other vendor keys you will meet: **FactSet** Permanent Identifiers (6 characters plus a level suffix such as
`-S` security, `-R` regional, `-L` listing, `-E` entity), **S&P Capital IQ** company, security and
trading-item IDs, **Morningstar** SecId (10 characters, for example for funds), and **ICE Data Services** IDs.
They follow the same pattern: a permanent internal key per level, cross-referenced to the public identifiers.

## Choosing keys in a security master

* **Use your own surrogate key** for the instrument and for each listing. Every public identifier is then an
  effective-dated attribute in a cross-reference table, never the primary key. See
  [Identifier changes during corporate actions]({{ site.baseurl }}{% link _kb/instrument-identifiers/corporate-actions-impact.md %}).
* **Instrument level:** ISIN is the best global key, with share class FIGI as an open alternative. Keep CUSIP,
  SEDOL, WKN and Valor as cross-references, because downstream systems, custodians and regulators ask for them.
* **Listing level:** pair *ISIN + MIC (+ currency)*, or use the venue FIGI. Do not use tickers as keys: they are
  reused, change on corporate actions and differ between vendors.
* **Never assume one-to-one.** One ISIN has many listings, one SEDOL can cover several venues in a country, and
  depositary receipts (ADRs, GDRs) have their own ISINs, separate from the underlying share.
* **Keep retired identifiers.** Trades, positions and corporate-action messages keep arriving with old
  identifiers for months after a change.

## Sources

ANNA (ISO 6166), CUSIP Global Services, LSEG SEDOL Masterfile, OMG FIGI specification / openfigi.com,
ISO 10383 MIC list (iso20022.org), ISO 10962 / ISO 18774 / ISO 4914, Derivatives Service Bureau, permid.org.
