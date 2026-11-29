---
title: "FX options conventions"
section: fx
group: Options
order: 42
summary: The contract conventions behind an FX option, covering expiry and delivery dates from tenors, cut times (New York, Tokyo, local fixings), premium currency and quote style, spot vs forward and premium-adjusted delta, ATM definitions, barrier and digital terms, and the reference data an options system needs.
updated: 2026-11-29
tags: [fx, options, delta, cut-times, barriers, conventions]
related: [fx/fx-volatility-surfaces, fx/fx-spot-value-dates, fx/fx-tenor-structure, fx/fx-currency-pair-reference-data, fx/fx-ndf-onshore-offshore]
---

The [volatility surface]({{ site.baseurl }}{% link _kb/fx/fx-volatility-surfaces.md %}) article covers how FX
vol is quoted (ATM, risk reversals, butterflies). This page covers the **contract conventions** that turn
"EUR/USD 3M 25-delta call" into exact dates, a strike and a premium. Each convention changes the price, so a
mismatch between two systems is a real valuation break, not a rounding difference.

## Dates: expiry and delivery

An FX option has a **trade date**, a **premium date**, an **expiry date and time (cut)** and a **delivery
(settlement) date**.

| Item | Convention |
|---|---|
| Premium date | Spot date of the trade (T+2 for most pairs) |
| Delivery date | For month and year tenors: spot date + tenor, using the forward roll rules (end-end, modified following) |
| Expiry date | The business day whose **spot date is the delivery date** (so typically delivery − 2 business days) |
| Day and week tenors | Expiry = trade date + n days, then delivery = spot date of the expiry |
| Broken dates | Quoted by expiry date directly |

Delivery is the same date a forward with that tenor would settle on, which is why option and forward systems
must share the [tenor and value-date logic]({{ site.baseurl }}{% link _kb/fx/fx-tenor-structure.md %}).

## Cut (expiry time)

| Cut | Time | Typical use |
|---|---|---|
| **New York** | 10:00 New York | Default for most G10 pairs |
| **Tokyo** | 15:00 Tokyo | JPY and many Asian pairs |
| **Local / fixing cuts** | Fixing time of a local rate | Non-deliverable options settle against the NDF fixing (for example BRL PTAX, INR RBI reference rate). Some CEE currencies use local central bank or market cuts |

The cut is part of the contract. A NY-cut and a Tokyo-cut option with the same date are different options
(about 14 hours apart, and the difference moves with DST).

## Premium

* **Premium currency:** either currency of the pair. Market default per pair: EUR/USD, GBP/USD and AUD/USD
  in USD (the quote currency); USD/JPY and USD/CHF in USD (the base currency).
* **Quote style:** quote-currency pips (for example 0.0125 USD per EUR), base-currency pips, or a **percentage**
  of the base or quote notional. Store the style with the number.
* Paid on the premium date. Forward-premium (deferred) options also exist.

## Delta conventions

Strikes are quoted by **delta** (25-delta call, 10-delta put), so the delta definition decides the strike:

| Convention | Definition | Market use |
|---|---|---|
| **Spot delta** | Sensitivity to spot (includes the foreign discount factor) | G10 pairs, tenors up to 1Y |
| **Forward delta** | Sensitivity to the forward (no discount factor) | G10 pairs beyond 1Y, most EM pairs at all tenors |
| **Premium-adjusted** (premium-included) | Delta minus the premium, used when the premium is paid in the **base (foreign)** currency | USD/JPY, USD/CHF, and EM pairs where USD is the base |
| **Unadjusted** | Pure delta | When the premium is paid in the quote (domestic) currency, for example EUR/USD |

With premium-adjusted delta the call delta is not monotonic in strike, so solving for a 10-delta call strike
needs care (a maximum exists).

## ATM definition

| ATM | Strike | Use |
|---|---|---|
| **ATM DNS** (delta-neutral straddle) | Strike where call delta = −put delta | Market default for most pairs and tenors |
| **ATMF** (at-the-money forward) | Strike = outright forward | Long-dated tenors and many EM pairs |
| ATM spot | Strike = spot | Rare in the interbank market |

DNS strikes depend on the delta convention above (premium-adjusted DNS differs from unadjusted DNS).

## Exotics: barriers and digitals

* **Barriers** (knock-in, knock-out, double, window barriers) and **touch / no-touch** options are common
  in FX.
* The **barrier event** is defined in the confirmation and the 1998 FX and Currency Option Definitions:
  observation period (continuous, or a window), source (interbank spot trades of a minimum size, as
  determined by the calculation agent) and time zone.
* **Digitals** (European binaries) pay a fixed amount if spot is above or below the strike at the cut.
* Barrier monitoring requires a **tick-level spot history** for disputes. Keep it for the life of the trade.

## Reference data for an FX options system

| Per currency pair | Per trade |
|---|---|
| Default cut, premium currency and quote style | Cut, expiry date, delivery date, premium date |
| Delta convention by tenor (spot / forward, adjusted or not) | Strike, call / put currency, notional and currency |
| ATM convention by tenor | Premium amount, currency and style |
| Calendars for expiry and delivery | Exercise style (European, American is rare), settlement (physical, cash, NDF fixing) |
| NDF fixing source for non-deliverable pairs | Barrier levels, type, monitoring window, source |

## Sources

ISDA / EMTA / FXC *1998 FX and Currency Option Definitions* ·
U. Wystup, *FX Options and Structured Products* · D. Reiswich and U. Wystup, "FX volatility smile
construction" (Wilmott, 2012) · I. Clark, *Foreign Exchange Option Pricing* ·
[EMTA: NDF and NDO templates](https://www.emta.org/).
