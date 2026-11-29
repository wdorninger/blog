---
title: "Fixings and benchmark rates"
section: market-data
group: Prices
order: 30
summary: The main FX fixings (WM/Reuters 4pm London, ECB reference rates), interest-rate benchmarks after LIBOR (SOFR, €STR, SONIA, TONA, SARON, EURIBOR), their publication times and the EU/UK Benchmarks Regulation.
updated: 2026-11-28
tags: [fixings, benchmarks, fx, interest-rates, bmr, libor-transition]
related: [market-data/risk-free-rates, market-data/timezones-dst, fx/fx-ndf-onshore-offshore, regulatory/mifir-emir-reference-data, market-data/price-types-and-hierarchies, fx/fx-market-structure]
---

A **fixing** is a reference price published once at a defined time by a defined methodology. Valuations,
index calculations, NDF settlements, fund NAVs and derivative resets all depend on them. Treat each fixing as
reference data in its own right: **source, time and zone, calendar, methodology, licence**.

## FX fixings

| Fixing | Administrator | Time | Use |
|---|---|---|---|
| **WM/Reuters (WMR) 4pm London fix** | LSEG (FTSE Russell / WM) | 16:00 London, from a 5-minute window around 4pm | Global standard for index providers (MSCI, FTSE …), fund valuations and portfolio benchmarks |
| WMR intraday and other fixes | LSEG | Hourly, plus Asian fixes (Tokyo, Sydney, Singapore …) | Regional valuation |
| **ECB euro foreign exchange reference rates** | ECB | ~16:00 CET, published daily for about 30 currencies | **Information only**. The ECB says they are not for transactions. Used in accounting and statistics |
| **Bloomberg BFIX** | Bloomberg | Every 30 minutes | Alternative fixing source |
| NDF fixings | Central banks and local providers | Local time | See [NDFs]({{ site.baseurl }}{% link _kb/fx/fx-ndf-onshore-offshore.md %}) |
| **CNY central parity** | CFETS / PBoC | 09:15 Beijing | Centre of the onshore `CNY` trading band |

## Interest-rate benchmarks after LIBOR

The full list of risk-free rates by currency, with administrators, links and historical data, is in
[Risk-free rates worldwide]({{ site.baseurl }}{% link _kb/market-data/risk-free-rates.md %}).


USD LIBOR ended in June 2023 (synthetic settings ran until September 2024). GBP, CHF, EUR and JPY LIBOR
ended in 2021–22.

| Currency | Risk-free rate (RFR) | Administrator | Published | Type |
|---|---|---|---|---|
| USD | **SOFR** | Federal Reserve Bank of New York | ~08:00 ET next business day | Secured overnight (repo) |
| EUR | **€STR** | ECB | 08:00 CET next business day | Unsecured overnight |
| EUR | **EURIBOR** (1W, 1M, 3M, 6M, 12M) | EMMI | 11:00 CET | Term rate (hybrid methodology). Continues alongside €STR |
| GBP | **SONIA** | Bank of England | 09:00 London next business day | Unsecured overnight |
| JPY | **TONA** | Bank of Japan | Next business day | Unsecured overnight |
| CHF | **SARON** | SIX | Real-time, closing fixing ~18:00 Zurich | Secured overnight |
| CAD | **CORRA** | Bank of Canada | Next business day | Secured overnight. CDOR ceased in June 2024 |
| AUD | **AONIA** (RBA cash rate), BBSW | RBA / ASX | | BBSW continues as a term rate |

Reference data per benchmark: **identifier** (for example the ISDA floating rate option name, such as
`USD-SOFR`), tenor, day count, calendar, publication lag, **fallbacks** (ISDA IBOR Fallbacks Protocol, spread
adjustments) and the administrator's **BMR status**.

## Regulation

* **EU Benchmarks Regulation (BMR)** and the **UK BMR**: supervised entities may only use benchmarks from
  authorised, registered or endorsed administrators (ESMA and FCA registers). Users need written **fallback
  plans**.
* **IOSCO Principles for Financial Benchmarks** (2013) are the global baseline.
* FX benchmark conduct is covered by the **FX Global Code**.

## Market data management

* Map each fixing to the **time zone** of its publication. A 4pm London fix is 15:00 UTC in summer and 16:00
  UTC in winter. See [Time zones and daylight saving]({{ site.baseurl }}{% link _kb/market-data/timezones-dst.md %}).
* Keep the **publication calendar** separate from the currency calendar, because fixings are sometimes
  published on local holidays and sometimes not.
* Expect **restatements**: some benchmarks can be corrected after first publication within a defined window.
  Store versions.
* Fixings are **licensed data**. Redistribution and "derived data" use (for example building your own index)
  usually need specific licences from the administrator.

## Sources

LSEG WM/Reuters FX benchmarks methodology · [ECB euro reference rates](https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html) ·
New York Fed (SOFR) · ECB (€STR) · EMMI (EURIBOR) · Bank of England (SONIA) · SIX (SARON) · ESMA benchmarks
register · IOSCO principles.
