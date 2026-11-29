---
title: "FX forwards, outrights and FX swaps"
section: fx
group: Products
order: 20
summary: Forward points as an interest-rate differential, outright forwards vs FX swaps, near and far legs, forward-forwards, LHS/RHS, why the forward market quotes everything against USD, and cross-currency forward points.
updated: 2026-11-28
tags: [fx, forwards, fx-swaps, forward-points, outright]
related: [fx/fx-forward-points-outrights, fx/fx-tenor-structure, fx/fx-contract-lifecycle, fx/fx-spot-value-dates, fx/fx-ndf-onshore-offshore, fx/fx-cross-currency-swaps-basis]
---

Summary based on [London FX: Forwards](http://www.londonfx.co.uk/forwards.html), with additional
conventions.

## Forward points

Worked examples, pip sizes and bid/offer rules are in [Pips, forward points and outright rates]({{ site.baseurl }}{% link _kb/fx/fx-forward-points-outrights.md %}).


* The FX forward market is an **interest-rate market**. A forward price reflects the **interest-rate
  differential** between the two currencies over the period, not a view on the exchange rate. Many banks run
  forward desks inside their rates business.
* Forward desks trade **forward points**: an adjustment to the spot rate, expressed in pips of the pair
  (`EUR/USD` 1 point = 0.0001). Points are usually quoted to two decimals of a point, for example `4.50`.
* Covered interest parity:
  `Forward = Spot × (1 + r_CCY2 × d/basis2) / (1 + r_CCY1 × d/basis1)`.
  **Positive points** mean CCY1 has the lower interest rate (CCY1 trades at a forward *premium*), and negative
  points mean it has the higher rate.
* The two sides are called **left-hand side (LHS)** and **right-hand side (RHS)**, not bid and offer. LHS is
  always the smaller number, even when points are negative.
* In practice, deviations from interest parity (the **cross-currency basis**) mean forward points come from
  the FX swap market itself, not from a formula.

## Trade types

| Type | What it is | Risk | Who trades it |
|---|---|---|---|
| **Outright forward** | One exchange on a single future value date at spot + forward points | Spot **and** interest-rate risk | Corporates hedging, funds |
| **FX swap** | Two legs (near and far) in opposite directions, same base spot rate, different points | Interest-rate differential only (no spot risk if the amounts match) | Interbank, funding, rolling positions |
| **Forward-forward swap** | An FX swap where both legs are after spot | Forward rate risk between the two dates | Interbank |
| **Mismatched / uneven swap** | Different amounts on the near and far legs | Residual spot risk | |
| **NDF** | Outright settled in cash against a fixing | As outright, cash settled | See [NDFs]({{ site.baseurl }}{% link _kb/fx/fx-ndf-onshore-offshore.md %}) |

* A swap is quoted as *buy/sell* or *sell/buy*, from the point of view of the **far leg**. The price maker buys
  CCY1 on the far leg at the LHS and sells at the RHS.
* Interbank, **outrights are not traded as such**. Banks hedge them as a spot trade plus an FX swap.

## Everything is quoted against USD

* In the interbank forward market, almost every currency trades **against USD** (some Balkan currencies, such
  as RSD and RON, against EUR).
* **Cross forward points** (for example `DKK/SEK`, `CHF/JPY`) are therefore derived: compute the outright of
  each USD leg (`USD/DKK`, `USD/SEK`), cross them to get the cross outright, then subtract the cross **spot**
  rate to get the cross points.
* That is why standard tenors can never fall on a USD holiday, and why non-USD broken dates on USD holidays
  are priced wide. See [value dates]({{ site.baseurl }}{% link _kb/fx/fx-spot-value-dates.md %}).

## Which side of the points applies

The side of the forward points added to the spot bid or offer depends on whether each value date is **before
or after spot**, and on whether a swap is **even or uneven** (compared on *present values*, not notionals).
London FX's forwards page has reference tables for every combination. They are worth implementing
literally, as a lookup table, in a pricing engine.

## Reference data you need

* Per currency: interest-rate curve source (OIS or deposit), day-count basis (ACT/360 for most, **ACT/365**
  for GBP, AUD, NZD, CAD, HKD, SGD and others), calendar.
* Per pair: points precision and scaling (pip size), spot lag, the tenors supported, and whether it is
  deliverable or an NDF.
* Tenor → value-date calculation (see [value dates]({{ site.baseurl }}{% link _kb/fx/fx-spot-value-dates.md %})).
* Electronic interbank forwards (for example Refinitiv Matching forwards) cover few pairs and tenors. The
  rest is quoted by voice brokers or contributed by bank forward desks.

## Sources

[London FX: Forwards](http://www.londonfx.co.uk/forwards.html) ·
[London FX: Pricing](http://www.londonfx.co.uk/pricing.html) · BIS Triennial Survey (FX swap volumes) ·
ISDA FX definitions.
