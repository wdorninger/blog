---
title: "Yield curve construction"
section: market-data
group: Interest rates
order: 45
summary: How interest-rate curves are built from market quotes, covering curve instruments by segment, OIS discounting and the multi-curve setup after LIBOR, bootstrapping (with a tested Python example), interpolation choices, turn-of-year and central-bank-date effects, futures convexity, and what to store for each curve.
updated: 2026-11-29
tags: [yield-curve, bootstrapping, ois, multi-curve, interest-rates, market-data]
related: [market-data/risk-free-rates, market-data/credit-inflation-curves, fx/fx-cross-currency-swaps-basis, data-management/open-source-risk-engine, fx/currency-conventions]
---

A **yield curve** turns a handful of market quotes into a discount factor (and forward rate) for every date.
Every swap, bond, FX forward and option valuation depends on one. The curve is not observed; it is
**constructed**, and the construction choices are part of the market data.

## Curve instruments by segment

| Segment | Instruments | Example quotes |
|---|---|---|
| Overnight to 1 week | Overnight rate (fixing), tom-next, spot-next deposits | SOFR, €STR, SONIA fixings |
| Short end (to 1–2 years) | OIS, deposits, FRAs, **interest-rate futures**, central-bank-meeting OIS | SOFR futures (CME), €STR / EURIBOR futures (Eurex, ICE), SONIA futures |
| Medium and long end | **OIS** and IRS (fixed vs floating), basis swaps | 2Y–50Y par swap rates |
| Government curves | Bills and bonds (prices or yields) | Treasury, Bund, Gilt curves |

Each instrument needs its **conventions**: day count, payment frequency, business-day rule, calendars, spot
lag, fixing lag and compounding (see [currency conventions]({{ site.baseurl }}{% link _kb/fx/currency-conventions.md %})).

## OIS discounting and the multi-curve setup

Before 2008 a single LIBOR curve did everything. Today:

* **Discount curve:** the **OIS curve of the collateral rate** (SOFR, €STR, SONIA …), because collateralised
  derivatives earn the overnight rate on cash collateral. Uncollateralised trades may use a funding curve.
* **Projection (forward) curves:** one per **index and tenor** still in use, for example EURIBOR 3M and 6M,
  built from IRS quoted against that index and discounted on €STR. After the end of LIBOR, most USD, GBP,
  CHF and JPY derivatives reference the RFR itself, so the projection and discount curves are the same.
* **Basis curves:** tenor basis (EURIBOR 3M vs 6M) and **cross-currency basis** for discounting trades
  collateralised in another currency (see
  [cross-currency swaps]({{ site.baseurl }}{% link _kb/fx/fx-cross-currency-swaps-basis.md %})).

The CSA (collateral agreement) decides which curve discounts which trade. Store the **CSA currency and
collateral rate** with the netting set.

## Bootstrapping

Curves are solved **one instrument at a time**, from short to long: each new quote adds one unknown discount
factor, solved so that the instrument prices at par given all earlier points. A simplified example with
annual fixed-vs-floating par swaps:

```python
def bootstrap_par_swaps(par_rates):
    """par_rates[i] = par rate of an annual-pay swap maturing in year i+1 (year fraction 1).
    Returns discount factors D(1..n). Par condition: S_n * sum(D_1..D_n) = 1 - D_n."""
    dfs = []
    for s in par_rates:
        annuity = sum(dfs)
        dfs.append((1 - s * annuity) / (1 + s))
    return dfs

par = [0.030, 0.032, 0.034, 0.035, 0.036]
dfs = bootstrap_par_swaps(par)

# check: every input swap reprices to par
for n, s in enumerate(par, 1):
    fixed_leg = s * sum(dfs[:n])
    float_leg = 1 - dfs[n - 1]
    assert abs(fixed_leg - float_leg) < 1e-12
assert all(a > b for a, b in zip(dfs, dfs[1:]))   # discount factors decrease
```

Real curve builders (QuantLib, ORE, vendor libraries) add exact schedules and conventions, solve all
instruments together when they overlap, and handle intermediate dates through the interpolation.

## Interpolation

| Method | On what | Properties |
|---|---|---|
| Linear | Zero rates | Simple, but forward rates have kinks |
| Log-linear | Discount factors | Piecewise-flat forwards. Standard for short ends and OIS |
| Cubic spline | Zero rates or discount factors | Smooth, but can oscillate and create negative forwards |
| Monotone convex (Hagan–West) | Forwards | Positive, continuous forwards. Popular for production curves |

Interpolation and extrapolation settings are **part of the curve definition**. Two systems with the same
quotes but different interpolation give different prices for broken dates.

## Effects to model

* **Central bank meeting dates:** short-end overnight forwards move in steps on policy dates. Many builders
  use meeting-date OIS (MPC-dated swaps) and piecewise-flat forwards between meetings.
* **Turn of year (and quarter / month ends):** rates jump over balance-sheet dates. Add a turn-of-year spread
  as a separate input.
* **Futures convexity adjustment:** futures are margined daily, so futures rates are higher than the forward
  rates. Apply a convexity adjustment (from a model or as a quoted input).
* **Negative rates:** allowed (EUR, CHF, JPY were negative for years). Don't validate curves for positivity.

## What to store

| Item | Contents |
|---|---|
| Curve definition | Name, currency, index, instrument list with conventions, interpolation, extrapolation, day count of the output, version |
| Quotes | Instrument quote, source, snap time, quote type (rate, price, spread) |
| Output | Pillar dates with discount factors and zero rates (and the conventions they are expressed in) |
| Audit | Build time, inputs used, overrides, failures |

Curve definitions map almost one-to-one onto ORE's `curveconfig.xml` and quote keys such as
`IR_SWAP/RATE/EUR/2D/6M/10Y` (see [ORE]({{ site.baseurl }}{% link _kb/data-management/open-source-risk-engine.md %})).

## Sources

P. Hagan and G. West, "Interpolation methods for curve construction" (Applied Mathematical Finance, 2006) ·
M. Henrard, *Interest Rate Modelling in the Multi-Curve Framework* ·
[QuantLib documentation](https://www.quantlib.org/docs.shtml) · ORE user guide (curve configuration) ·
[ARRC](https://www.newyorkfed.org/arrc), [Bank of England RFR working group](https://www.bankofengland.co.uk/markets/transition-to-sterling-risk-free-rates-from-libor) (RFR transition).
