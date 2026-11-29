---
title: "Price types, sources and price hierarchies"
section: market-data
group: Prices
order: 25
summary: The price types a market data system stores (bid, ask, mid, last, official close, settlement, NAV, evaluated prices), where each comes from, how to build a price hierarchy (waterfall) per asset class, stale and proxy prices, and independent price verification.
updated: 2026-11-29
tags: [market-data, prices, evaluated-pricing, price-hierarchy, ipv]
related: [market-data/level-1-vs-level-2, market-data/fixings-benchmarks, market-data/trading-settlement-calendars, regulatory/bcbs-239]
---

"The price" of an instrument does not exist. A security master holds many prices per instrument and day, from
different sources and of different types. Each consumer (valuation, risk, client reporting, accounting) needs
a documented rule that picks one.

## Price types

| Type | Meaning | Typical source |
|---|---|---|
| **Bid / ask** | Best price to sell / buy | Exchange or dealer quotes. Composite quotes from vendors |
| **Mid** | (bid + ask) / 2 | Calculated. Standard for valuing OTC derivatives and FX |
| **Last / trade** | Price of the most recent trade | Exchange. Can be stale for illiquid lines |
| **Official close** | The exchange's closing price, usually from a **closing auction** | Exchange (for example Xetra, LSE, Euronext closing auctions) |
| **Settlement price** | Price set by the exchange or clearing house for margining futures and options | Exchange / CCP (for example CME daily settlement) |
| **Open / high / low / VWAP** | Session statistics | Exchange, vendor |
| **NAV** | Net asset value per fund share class | Fund administrator, published daily or less often |
| **Evaluated price** | Model or matrix price for instruments that rarely trade (most bonds, structured products) | Evaluated pricing services: ICE Data Services, Bloomberg BVAL, LSEG Pricing Service, S&P |
| **Contributed price** | A dealer's indicative quote | Dealer pages, vendor composites (Bloomberg CBBT, LSEG composite) |
| **Fixing** | A benchmark at a defined time | Administrators. See [fixings and benchmarks]({{ site.baseurl }}{% link _kb/market-data/fixings-benchmarks.md %}) |

Bonds add **clean vs dirty** (with or without accrued interest) and quotes in **price, yield or spread**.
Store the quote convention with the value.

## The price record

| Field | Why |
|---|---|
| Instrument + listing (ISIN + MIC, or FIGI) | Prices belong to a listing, not to the ISIN |
| Price date and **time** (UTC) | Close in Tokyo and close in New York are different moments |
| Price type | See the table above |
| Value, currency, **quote unit** | Pence vs pounds (GBX vs GBP), percentage of par, per unit |
| Source and source-specific identifier | Vendor, exchange or model |
| Status | Firm, indicative, stale, proxy, manual override |
| Load timestamp and user (for overrides) | Audit |

## Price hierarchies (waterfalls)

A hierarchy says, per asset class and use, **which source and type to take first** and what to fall back to.

| Asset class | Typical end-of-day hierarchy |
|---|---|
| Listed equity | Official close on primary market → last trade on primary → composite close → previous close (flag stale) |
| Government bond | Evaluated mid (vendor A) → evaluated mid (vendor B) → composite dealer mid → previous price |
| Corporate bond | Evaluated bid (for funds) or mid → second evaluated source → broker quote → model / matrix |
| Listed future / option | Exchange settlement price → last trade |
| Fund | NAV for the date → last NAV (flag) |
| OTC derivative | Model price from curves and surfaces (market data per [ORE-style inputs]({{ site.baseurl }}{% link _kb/data-management/open-source-risk-engine.md %})) |
| FX | WM/R 4pm closing spot, or your own snap at a defined time |

* Hierarchies differ by **use**: fund NAVs often use bid prices for long bond positions (per prospectus),
  risk uses mid, and accounting follows IFRS 13 / ASC 820 fair-value rules.
* Make the hierarchy **data, not code**: a table of (asset class, use, rank, source, price type, max age).

## Stale, missing and proxy prices

* **Stale:** unchanged for N days, or older than the allowed age. Report the count. Stale prices are a
  common audit finding.
* **Missing:** apply the next rank in the hierarchy, then a **proxy** (a related instrument, index move or
  curve shift), and flag it.
* **Manual overrides:** need a reason, an approver and an expiry.
* **Time alignment:** for a global portfolio, prices are taken at different local closes. Fair-value
  adjustments for funds (for example Asian equities valued at the US close) correct for this.

## Independent price verification (IPV)

Banks must check front-office marks against independent sources (Basel / CRR prudent valuation, IFRS 13
fair-value hierarchy):

* **IPV:** compare trader marks to independent sources, investigate differences above tolerance.
* **Fair-value levels:** Level 1 (quoted price in an active market), Level 2 (observable inputs), Level 3
  (unobservable inputs). The level is driven by the price source and its liquidity, so store the evidence.
* **Prudent valuation (EU):** additional valuation adjustments (AVAs) for price uncertainty, close-out costs
  and model risk.

## Sources

IFRS 13 *Fair Value Measurement* · EBA RTS on prudent valuation (Delegated Regulation (EU) 2016/101) ·
evaluated-pricing methodology documents from ICE Data Services, Bloomberg (BVAL) and LSEG ·
exchange rules on closing auctions and daily settlement prices (for example CME Group's daily settlement
procedures).
