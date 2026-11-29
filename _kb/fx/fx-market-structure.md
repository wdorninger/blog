---
title: "FX market structure, venues and the WM/R fix"
section: fx
group: Market
order: 3
summary: "How the FX market is organised, covering turnover (BIS 2025 Triennial: $9.6 trillion a day), dealers and trading centres, primary interdealer venues (EBS, LSEG Matching), multi-dealer platforms, last look and the FX Global Code, and the WM/R 4pm London fix and other FX benchmarks used for end-of-day rates."
updated: 2026-11-29
tags: [fx, market-structure, venues, wmr, fixings, fx-global-code]
related: [fx/fx-quoting-conventions, market-data/fixings-benchmarks, fx/fx-settlement-cls, market-data/price-types-and-hierarchies]
---

FX is an **over-the-counter**, decentralised market. There is no single exchange and no official closing
price, so "the EUR/USD rate" always means *a* rate from *a* source at *a* time. Knowing the venues and
benchmarks explains why FX rates in two systems differ.

## Size and shape

The **BIS Triennial Survey** (April 2025) measured average daily turnover of **$9.6 trillion** (net-net,
later revised to $9.5 trillion), up from $7.5 trillion in 2022.

* **FX swaps** are the largest instrument (about $4 trillion a day), then spot and outright forwards.
* Interdealer trading is about 46% of turnover.
* **London** is by far the largest centre (UK turnover about $4.7 trillion a day), followed by New York,
  Singapore and Hong Kong. Trading follows the sun from Wellington and Sydney through Tokyo, Singapore,
  London and New York.
* USD is on one side of almost 90% of trades, which is why crosses are often derived via USD.

## Who trades where

| Segment | Venues and channels |
|---|---|
| **Interdealer, primary venues** (central limit order books) | **EBS Market** (CME Group): primary for EUR/USD, USD/JPY, USD/CHF, EUR/JPY. **LSEG FX Matching** (formerly Reuters Matching): primary for GBP, AUD, NZD, CAD and many EM pairs |
| **Multi-dealer platforms** (RFQ and streaming) | LSEG FXall, 360T (Deutsche Börse), Bloomberg FXGO, Cboe FX, Euronext FX, Currenex |
| **Single-dealer platforms** | Banks' own e-trading apps and APIs |
| **Prime brokerage** | Funds and non-bank market makers trade in the name of a prime broker |
| **Voice brokers** | Still important for forwards, swaps, NDFs and options |
| **Exchange-traded** | CME FX futures and options, and small volumes on other exchanges |

Non-bank liquidity providers (XTX, Citadel Securities, Jump and others) now stream prices to many of these
venues.

## Last look and the FX Global Code

* **Last look** lets a liquidity provider reject a trade request in a short window after the client hits the
  price. It is common on streaming platforms.
* The **FX Global Code** (Global Foreign Exchange Committee, first published 2017, updated since) sets
  principles for ethics, execution, information sharing, risk management and settlement. Market participants
  sign a **Statement of Commitment**. It expects transparency on last look and forbids using last-look
  information for trading.
* The Code was a response to the **FX benchmark scandal** (2013–2015), in which banks were fined for
  colluding around fixes.

## The WM/R 4pm London fix

The **WM/Reuters (now LSEG WMR) closing spot rates** are the de facto end-of-day FX rates for index
providers, fund valuations and many performance and accounting systems.

* Calculated around **16:00 London time** for over 150 currencies (trade and order data for liquid pairs,
  quotes for others). Hourly and intraday rates are published too.
* After the FSB's 2014 recommendations, the calculation window was widened from **one minute to five
  minutes** (2.5 minutes either side of 16:00) in 2015.
* Administered by LSEG (FTSE Russell) under the UK Benchmarks Regulation. Licensed.

### Other FX reference rates

| Rate | Time | Notes |
|---|---|---|
| **ECB euro foreign exchange reference rates** | Concertation around 14:10 CET, published around 16:00 CET | Informational only, free. Used for accounting and statistics, not for trading |
| **Bloomberg BFIX** | Every 30 minutes | Licensed. Used by some funds and in index methodologies |
| **Central bank fixings** | Local times | For example the Bank of Canada, Bank of England statistical rates, and NDF fixings (PTAX, RBI, KFTC) |

## What it means for data

* **Rates differ by source and time**: a 16:00 London WM/R rate, a 17:00 New York close, and an ECB
  reference rate for the same day are all different. Store the **source and time** with every FX rate.
* **Tradable vs indicative**: venue prices are tradable, composites and reference rates are not.
* **End-of-day FX for valuation** should match the price convention of the assets (for example WM/R 4pm for
  funds valued at London close).

## Sources

[BIS: Triennial Survey 2025, FX turnover](https://www.bis.org/statistics/rpfx25_fx.htm) ·
[Bank of England: UK results of the 2025 survey](https://www.bankofengland.co.uk/statistics/bis-survey/2025) ·
[Global Foreign Exchange Committee: FX Global Code](https://www.globalfxc.org/fx_global_code.htm) ·
[FSB: Foreign Exchange Benchmarks final report (2014)](https://www.fsb.org/2014/09/r_140930/) ·
[LSEG: WMR FX benchmarks](https://www.lseg.com/en/ftse-russell/benchmarks/wmr-fx-benchmarks) ·
[ECB: euro foreign exchange reference rates](https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html).
