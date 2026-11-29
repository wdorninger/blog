---
title: "Currency pair reference data"
section: fx
group: Conventions
order: 6
summary: What a currency-pair master record needs (base/quote order, pip size and precision, spot lag, calendars, cut-offs, NDF and fixing attributes), how the market orders currencies, and how to invert and triangulate rates correctly, with bid/ask handling and a tested Python example.
updated: 2026-11-29
tags: [fx, currency-pairs, reference-data, cross-rates, pips]
related: [fx/fx-quoting-conventions, fx/fx-spot-value-dates, fx/currency-conventions, fx/fx-ndf-onshore-offshore, reference-data/currencies-iso-4217]
---

Most FX errors in downstream systems come from bad **pair** reference data rather than bad rates: a pair stored
the wrong way round, the wrong number of decimals, a missing holiday calendar, or a cross calculated from
the wrong side of the bid/ask. This page lists what a currency-pair master should hold.

## The currency-pair record

| Attribute | Example (EUR/USD) | Example (USD/JPY) | Example (USD/BRL) | Notes |
|---|---|---|---|---|
| Pair code | `EURUSD` | `USDJPY` | `USDBRL` | Base first. Store both ISO codes as separate fields too |
| Base / quote (term) currency | EUR / USD | USD / JPY | USD / BRL | "1 base = x quote" |
| Market-convention flag | yes | yes | yes | Is this the direction the interbank market quotes? The inverse (`USDEUR`) is not a market pair |
| Pip (point) size | 0.0001 | 0.01 | 0.0001 | One pip = smallest standard increment of the big figure |
| Rate precision | 5 dp (4 + fractional pip) | 3 dp | 4 dp | Store the precision used for display and for rounding |
| Forward points scale | 10⁴ | 10² | 10⁴ | Points ÷ scale = outright difference |
| Spot lag | T+2 | T+2 | T+2 | Exceptions: USD/CAD, USD/TRY, USD/RUB, USD/PHP are T+1. See [spot value dates]({{ site.baseurl }}{% link _kb/fx/fx-spot-value-dates.md %}) |
| Settlement calendars | TARGET + US | Tokyo + US | Brazil + US | Plus the USD rule for the day between trade and spot |
| Deliverable | yes | yes | **no (NDF offshore)** | See [NDFs]({{ site.baseurl }}{% link _kb/fx/fx-ndf-onshore-offshore.md %}) |
| Fixing source (NDF) | — | — | BRL PTAX (BRL09) | Fixing name, publication time, fixing lag |
| CLS eligible | yes | yes | no | Drives settlement route. See [FX settlement]({{ site.baseurl }}{% link _kb/fx/fx-settlement-cls.md %}) |
| Option cut | NY 10:00 | NY 10:00 / Tokyo 15:00 | BRL PTAX | Default expiry cut for options |

Each currency also needs its own record (ISO code, minor units, day count, calendar, deliverability, CLS
eligibility, peg). See [currency conventions]({{ site.baseurl }}{% link _kb/fx/currency-conventions.md %})
and [ISO 4217]({{ site.baseurl }}{% link _kb/reference-data/currencies-iso-4217.md %}).

## Which currency is the base?

The interbank market follows a priority order. The higher-priority currency is the base:

```
EUR > GBP > AUD > NZD > USD > CAD > CHF > NOK > SEK > JPY …
```

So: `EURUSD`, `GBPUSD`, `AUDUSD`, `NZDUSD`, but `USDJPY`, `USDCHF`, `USDCAD`, and USD is the base against
almost every emerging-market currency (`USDMXN`, `USDCNH`, `USDINR`). Crosses follow the same order:
`EURGBP`, `EURJPY`, `GBPJPY`, `AUDNZD`, `EURCHF`. Some local markets have their own conventions (for
example Scandinavian crosses), so store the convention per pair rather than computing it from the list.

## Pips, points and precision

* A **pip** is 0.0001 for most pairs and **0.01 for JPY pairs**. Pairs with large unit values (for example
  USD/HUF, USD/KRW, USD/IDR) use their own scales, so store the pip size per pair.
* Electronic venues quote a **fractional pip** (a fifth decimal for EUR/USD, a third for USD/JPY).
* The **big figure** is the part of the rate that dealers leave out in voice quotes (`1.08`|`45`).
* Store **precision per pair**, never derive it from the currency's minor units: JPY has 0 minor units but
  USD/JPY is quoted to 2–3 decimals.

## Inverting a rate

For a pair quoted `bid / ask`, the inverse swaps and inverts the sides:

```
inverse bid = 1 / ask
inverse ask = 1 / bid
```

Then round to the **inverse pair's** precision. This is only needed for display or for calculations in the
non-market direction. Store rates in market convention.

## Triangulating a cross

When a cross is not quoted directly, derive it through a common currency (usually USD). There are two
cases:

| Case | Example | Mid | Bid | Ask |
|---|---|---|---|---|
| Common currency is base of one leg and quote of the other | EUR/JPY = EUR/USD × USD/JPY | mid × mid | bid × bid | ask × ask |
| Common currency is the quote of both legs | EUR/GBP = EUR/USD ÷ GBP/USD | mid ÷ mid | bid₁ ÷ ask₂ | ask₁ ÷ bid₂ |
| Common currency is the base of both legs | CAD/JPY = USD/JPY ÷ USD/CAD | mid ÷ mid | bid₁ ÷ ask₂ | ask₁ ÷ bid₂ |

Taking the "wrong" sides makes the cross spread too narrow and creates arbitrage against the quoted
market.

```python
from decimal import Decimal as D, ROUND_HALF_UP

def cross(leg1, leg2, how, dp):
    """leg = (bid, ask). how: 'mul' (A/USD x USD/B) or 'div' (A/USD / B/USD, or USD/B / USD/A)."""
    b1, a1 = map(D, leg1); b2, a2 = map(D, leg2)
    if how == "mul":
        bid, ask = b1 * b2, a1 * a2
    else:
        bid, ask = b1 / a2, a1 / b2
    q = D(1).scaleb(-dp)
    return bid.quantize(q, ROUND_HALF_UP), ask.quantize(q, ROUND_HALF_UP)

eurusd = ("1.08450", "1.08460")
usdjpy = ("151.230", "151.240")
gbpusd = ("1.27100", "1.27115")

eurjpy = cross(eurusd, usdjpy, "mul", 3)
eurgbp = cross(eurusd, gbpusd, "div", 5)
assert eurjpy == (D("164.009"), D("164.035"))
assert eurgbp == (D("0.85316"), D("0.85334"))
assert eurjpy[0] < eurjpy[1] and eurgbp[0] < eurgbp[1]
```

## Gotchas

<div class="notice warn"><ul>
<li><b>Direction bugs.</b> A rate stored as "EUR per USD" in one system and "USD per EUR" in another is the most common FX data defect. Always store the pair code with the rate, never a bare number with a currency.</li>
<li><b>Rounding twice.</b> Triangulate at full precision, round once at the end.</li>
<li><b>Onshore vs offshore.</b> CNY and CNH are different pairs with different rates and calendars. The same applies to NDF vs onshore deliverable rates (INR, KRW, TWD).</li>
<li><b>Pegs and events.</b> Pairs disappear (HRK, BGN into EUR) and codes change (VES, ZWG, SLE). Keep pairs effective-dated. See <a href="{{ site.baseurl }}{% link _kb/fx/fx-pegs-regimes-currency-events.md %}">pegs and currency events</a>.</li>
</ul></div>

## Sources

Market convention as used by the interbank market and documented by trading platforms ·
[London FX: quoting conventions](http://www.londonfx.co.uk/) · ISDA / EMTA definitions for NDF fixings ·
[ISO 4217 (SIX, maintenance agency)](https://www.six-group.com/en/products-services/financial-information/data-standards.html).
