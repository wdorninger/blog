---
title: "Volatility curves and surfaces"
section: fx
group: Options
order: 40
summary: How FX option volatility is quoted (ATM, risk reversals, butterflies by delta and tenor), how a smile and a surface are built and interpolated, how options are priced (Garman-Kohlhagen), and how equity, rates and commodity volatility differ.
updated: 2026-11-28
tags: [fx, options, volatility, vol-surface, smile, garman-kohlhagen]
related: [fx/fx-tenor-structure, fx/fx-forward-points-outrights, fx/fx-contract-lifecycle, market-data/timezones-dst, fx/fx-options-conventions]
---

Option prices are quoted in **implied volatility**, not in currency. A **volatility curve** gives at-the-money
vol by maturity (term structure). A **volatility surface** adds the strike dimension (the smile) and gives a
vol for every expiry and strike. The surface is market data that has to be stored, snapshotted and versioned
like any curve.

## How FX volatility is quoted

FX is quoted by **tenor × delta** instead of by absolute strike, so the quotes stay comparable as spot moves.

| Quote | Meaning | Example (EUR/USD 1M) |
|---|---|---|
| **ATM** | At-the-money vol. Standard: **delta-neutral straddle** (DNS), where call and put deltas cancel. Long-dated EM pairs often use ATM forward | 7.50% |
| **25D RR** (risk reversal) | Vol of 25-delta call − vol of 25-delta put. The skew: positive means calls are more expensive | +0.30% |
| **25D BF** (butterfly / strangle) | Average of 25D call and put vols − ATM. The convexity or curvature of the smile | 0.20% |
| **10D RR, 10D BF** | The same at 10 delta (the wings) | |

Approximate pillar vols (smile-strangle convention):

```
σ(25D call) ≈ ATM + BF + RR/2 = 7.50 + 0.20 + 0.15 = 7.85%
σ(25D put)  ≈ ATM + BF − RR/2 = 7.50 + 0.20 − 0.15 = 7.55%
```

<div class="notice warn"><b>Conventions decide the numbers.</b> To interpret a quote set you must know, per pair
and tenor: the <b>ATM definition</b> (DNS, ATMF or spot), the <b>delta type</b> (spot delta for short tenors in
G10, <b>forward</b> delta for long tenors and many EM pairs), whether delta is <b>premium-adjusted</b> (when the
premium is paid in CCY1, for example USD/JPY), and whether the butterfly is a <b>market strangle</b> or a
<b>smile strangle</b>. These are reference data, so store them per pair.</div>

## Building the surface

1. **Pillars:** for each tenor, convert ATM, 25D and 10D quotes into five (strike, vol) points by solving the
   delta equations.
2. **Smile interpolation in strike or delta:** common methods are **Vanna-Volga** (FX market standard for
   pricing exotics off the three or five pillars), **SABR**, **SVI**, or polynomial-in-delta fits.
   Extrapolate the wings flat or with controlled slope.
3. **Term interpolation in time:** interpolate **total variance** `σ² × T`, usually linearly in (weighted)
   time, never vol directly.
   * **Event / business-day weighting:** weekends and holidays get low weight (for example 0–0.3 of a day),
     and central-bank meetings and data releases get extra weight. That is why short-dated vols jump over
     weekends.
4. **Arbitrage checks:** total variance must not decrease with expiry (calendar arbitrage), and call prices
   must be convex in strike (butterfly arbitrage). Reject or repair snapshots that fail.

Tenor grid and dates: ON, 1W, 2W, 3W, 1M, 2M, 3M, 6M, 9M, 1Y, 18M, 2Y … Each tenor has an **expiry date**
(vol time) and a **delivery date** (discounting). See
[tenor structure]({{ site.baseurl }}{% link _kb/fx/fx-tenor-structure.md %}).

## Pricing: Garman-Kohlhagen

FX vanilla options are priced with **Garman-Kohlhagen** (Black-Scholes with two interest rates):

```
call = DF_d × [F × N(d1) − K × N(d2)]
put  = DF_d × [K × N(−d2) − F × N(−d1)]

d1 = [ln(F/K) + ½ σ² T_exp] / (σ √T_exp)      d2 = d1 − σ √T_exp
F  = outright forward to the delivery date      DF_d = CCY2 discount factor to delivery
```

* `σ` is read from the surface at the option's expiry and strike. `T_exp` is the time to **expiry**.
* `F` comes from spot + forward points. See [Pips, forward points and outrights]({{ site.baseurl }}{% link _kb/fx/fx-forward-points-outrights.md %}).
* **Worked example:** EUR/USD, spot 1.0800, 3M forward 1.08632, strike 1.0870, vol 7.5%, 91 days to expiry
  and 92 to delivery, USD 4.3% → EUR call / USD put premium ≈ **0.01572 USD per EUR** (157 USD pips, about
  1.46% of the EUR notional).
* **Premium conventions:** the premium can be quoted in CCY2 pips, CCY1 pips, %CCY1 or %CCY2. That choice
  also drives premium-adjusted delta.
* Exotics (barriers, touches, TARFs) use **local-vol**, **stochastic-vol** or **local-stochastic vol** models
  calibrated to the same surface.

## Volatility in other asset classes

| Asset class | Quoted by | Notes |
|---|---|---|
| **Equity and index** | Expiry (listed option dates such as the third Friday) × strike or moneyness (% of spot or forward) | Strong downside skew. Dividends and borrow affect the forward. Listed option prices are the source, and the surface is fitted from them (SVI, SSVI) |
| **Interest rates: caps and floors** | Tenor × strike. Normal (bp) vol, or shifted-lognormal vol | Stripped into caplet vols by forward period |
| **Interest rates: swaptions** | **Cube**: option expiry × underlying swap tenor × strike | Normal vol is standard since negative rates. SABR per expiry/tenor |
| **Commodities** | Per futures contract expiry × strike | Each futures month has its own smile. Seasonality |

## Data management

* **Snapshot** surfaces at defined times (for example NY 5pm or London close), with quote source, conventions
  and all pillar quotes as well as the fitted parameters.
* Store **quotes** (ATM, RR, BF by tenor) separately from the **derived surface** (strike × expiry grid or
  model parameters), and version the construction method.
* Monitor for **stale pillars** (illiquid wings and long tenors), and for jumps around holidays and DST.

## Sources

Clark, *Foreign Exchange Option Pricing* (2011) · Reiswich and Wystup, "FX volatility smile construction"
(2010) · Garman and Kohlhagen (1983) · Gatheral, *The Volatility Surface* (2006) · ISDA FX and Currency Option
Definitions.
