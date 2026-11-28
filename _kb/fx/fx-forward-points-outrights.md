---
title: "Pips, forward points and outright rates"
section: fx
group: Products
order: 15
summary: What a pip is per currency pair, how forward points express the interest-rate differential between spot and a forward date, how to turn points into outright rates (bid and offer, before and after spot, broken dates), with worked examples.
updated: 2026-11-28
tags: [fx, pips, forward-points, outright, interest-rate-parity]
related: [fx/fx-forwards-swaps, fx/fx-tenor-structure, fx/fx-spot-value-dates, fx/fx-quoting-conventions, fx/fx-contract-lifecycle]
---

## Pips

A **pip** (or *point*) is the standard smallest quoted increment of an FX rate. It is a property of the
**currency pair**, not of either currency.

| Pair | Example spot | Spot decimals | 1 pip | Forward points → rate |
|---|---|---|---|---|
| `EUR/USD` | 1.0800 | 4 (+ fractional 5th) | 0.0001 | ÷ 10,000 |
| `GBP/USD` | 1.2700 | 4 (+ 5th) | 0.0001 | ÷ 10,000 |
| `EUR/GBP` | 0.8500 | 4 (+ half-pip 5th) | 0.0001 | ÷ 10,000 |
| `USD/CHF` | 0.8800 | 4 | 0.0001 | ÷ 10,000 |
| `USD/JPY` | 150.00 | 2 (+ 3rd) | 0.01 | ÷ 100 |
| `EUR/JPY` | 162.00 | 2 (+ 3rd) | 0.01 | ÷ 100 |
| `USD/MXN` | 18.0000 | 4 | 0.0001 | ÷ 10,000 |

* The **big figure** is the part of the rate before the pips (`1.08` in `1.0800`). Traders quote only the
  pips, for example "98–00".
* Most platforms show a **fractional pip** (the 5th decimal, or 3rd for JPY pairs). It does not change the
  pip size used for forward points.
* Store per pair: `pip_size`, `points_scale` (10,000 or 100), `spot_decimals`, `outright_decimals`
  (usually spot decimals + 2).

## Forward points

Forward points are the **difference between the forward (outright) rate and the spot rate, expressed in
pips**:

```
forward points = (outright − spot) / pip_size
outright       = spot + forward points × pip_size
```

They come from the **interest-rate differential** between the two currencies over the period from spot to
the forward date (covered interest parity):

```
outright = spot × (1 + r_ccy2 × d / basis_ccy2) / (1 + r_ccy1 × d / basis_ccy1)
```

* `d` = days from the **spot date** to the forward value date. Day-count basis is 360 for most currencies, and
  365 for GBP, JPY, AUD, NZD, CAD, HKD, SGD, ZAR and some others.
* If CCY1's interest rate is **lower** than CCY2's, points are **positive** (CCY1 at a forward *premium*). If
  it is higher, points are **negative** (forward *discount*).
* In practice, quoted points also reflect the **cross-currency basis**, so they come from the FX swap market
  rather than from deposit rates. The formula shows the mechanics, not the market price.

### Worked example: EUR/USD 3M

Spot `1.0800`, USD rate 4.30% (ACT/360), EUR rate 2.00% (ACT/360), 92 days from spot to 3M:

```
outright = 1.0800 × (1 + 0.043 × 92/360) / (1 + 0.020 × 92/360) = 1.086316
points   = (1.086316 − 1.0800) × 10,000 = +63.16
```

EUR has the lower rate, so the points are positive.

### Worked example: USD/JPY 3M

Spot `150.00`, JPY rate 0.50% (ACT/365), USD rate 4.30% (ACT/360), 92 days:

```
outright = 150.00 × (1 + 0.005 × 92/365) / (1 + 0.043 × 92/360) = 148.5566
points   = (148.5566 − 150.00) × 100 = −144.34
```

USD (CCY1) has the higher rate, so the points are negative.

## From points to a two-way outright

Forward points are quoted two-way as **LHS / RHS** (left-hand side / right-hand side). As signed numbers,
LHS is always the smaller value.

### Value date after spot

```
outright bid   = spot bid   + LHS × pip_size
outright offer = spot offer + RHS × pip_size
```

Spot `1.0798 / 1.0800`, 3M points `62.96 / 63.36` → outright **`1.086096 / 1.086336`**.

<div class="notice warn"><b>Negative points on screens.</b> Many screens show negative points without a minus
sign, with the larger number first (for example <code>144.54 / 144.14</code>). "High/low" means subtract.
Store points as signed numbers internally, and never rely on display order.</div>

### Value date before spot (TOD, TOM)

For pre-spot dates the points are applied **backwards**, so the sides swap and the sign is reversed:

```
TOM outright bid   = spot bid   − TN RHS × pip_size
TOM outright offer = spot offer − TN LHS × pip_size
TOD outright       = spot − (ON + TN) points        (same side-swapping)
```

### Swaps, forward-forwards and uneven amounts

* An **FX swap** is quoted directly in points (far leg minus near leg). Both legs use the same spot rate,
  so only the points carry risk.
* **Forward-forward** points (both dates after spot) = far-tenor points − near-tenor points, with sides
  crossed (bid = far LHS − near RHS, offer = far RHS − near LHS).
* London FX's [forwards page](http://www.londonfx.co.uk/forwards.html) has tables of which side applies for
  pre-spot, post-spot, even and uneven swaps. Uneven swaps are compared on present values, not notionals.

## Broken dates

A **broken date** lies between two standard tenors. Points are interpolated, most simply **linearly in days**
between the surrounding tenors:

```
points(d) = p1 + (p2 − p1) × (d − d1) / (d2 − d1)
```

Better engines interpolate implied **interest rates or discount factors** (often log-linear) and recompute the
points. That matters for long or steep curves, and around month-end, quarter-end and year-end, where
short-date points jump ("turn of year" effect).

## Reference data for forward pricing

* Per pair: pip size, points scale, decimals, spot lag, calendars, deliverable vs NDF.
* Per currency: day-count basis, interest-rate or OIS curve, calendar.
* Points curve: the standard tenors (see [tenor structure]({{ site.baseurl }}{% link _kb/fx/fx-tenor-structure.md %})), source
  (broker, bank contribution, vendor), timestamp and pricing snapshot.
* Cross pairs: points are derived through the USD legs. See
  [FX forwards and swaps]({{ site.baseurl }}{% link _kb/fx/fx-forwards-swaps.md %}).

## Sources

[London FX: Forwards](http://www.londonfx.co.uk/forwards.html) ·
[London FX: Spot](http://www.londonfx.co.uk/trading.html) · BIS papers on covered interest parity and the
cross-currency basis.
