---
title: "FX contract lifecycle: pricing, maturity, settlement and rolls"
section: fx
group: Lifecycle
order: 50
summary: How each FX contract type (spot, outright, swap, NDF, option, future) is priced, what happens at maturity and settlement, and how positions are rolled (tom-next rolls, forward rolls, historical-rate rollovers, futures rolls).
updated: 2026-11-28
tags: [fx, lifecycle, settlement, roll, cls, futures]
related: [fx/fx-forward-points-outrights, fx/fx-tenor-structure, fx/fx-volatility-surfaces, fx/fx-ndf-onshore-offshore, fx/fx-spot-value-dates, fx/fx-settlement-cls]
---

## Overview by contract

| Contract | Priced from | Matures / settles | Typical roll |
|---|---|---|---|
| **Spot** | Spot rate | Both currencies paid on the spot date (T+2, or T+1 for some pairs) | Tom-next swap each day to avoid delivery |
| **Outright forward** | Spot + forward points to the value date | Both currencies paid on the value date | FX swap: close the maturing date, reopen at a later date |
| **FX swap** | Points between near and far date (same spot) | Two exchanges, on the near and far dates | Repeat the swap at the far date |
| **NDF** | NDF points / NDF curve | **Fixing date:** rate observed. **Value date:** net USD amount paid | New NDF, often 1M |
| **Vanilla option** | Garman-Kohlhagen with the vol surface | **Expiry** at the cut. If exercised, it becomes a spot trade settling on the **delivery date** | Close and open a new expiry, or roll strikes |
| **Exchange-traded future** (for example CME) | Forward-equivalent price, marked to market daily | Physically delivered on the IMM date (third Wednesday), unless closed before | Calendar spread before expiry ("the roll") |

## Spot and tom-next rolls

* A spot trade settles on the spot date. A trader or fund that wants to keep a position **without delivery**
  rolls it each day with a **tom-next swap**: sell for value tomorrow and buy back for value spot (or the
  reverse).
* The TN points are the **carry** (interest differential) for one day, so they become the daily financing
  cost or gain. That is the "swap" or "rollover" charge retail platforms show.
* Rolls happen **before the value-date roll** at 5pm New York time. See
  [Spot lag and value dates]({{ site.baseurl }}{% link _kb/fx/fx-spot-value-dates.md %}).

## Outright forwards: maturity and rolling

* **At maturity**, both currency amounts are exchanged. Most interbank flows settle **payment-versus-payment
  through CLS** (18 currencies). Others settle gross through correspondent banks.
* **Rolling a hedge:** before maturity, the hedger does an FX swap. The near leg offsets the maturing forward
  at the **current** spot-based rate, and the far leg sets a new forward. The difference between the old
  contract rate and the current rate is a **cash settlement** on the near date.
* **Historical-rate rollover (HRR):** rolling at the *old* contract rate instead of the current one defers the
  gain or loss into the new forward rate. It hides losses and creates credit exposure, so many banks restrict
  it and regulators treat it as a conduct risk (FX Global Code).
* **Early take-up / extension:** a forward can be settled early (with a swap back to the earlier date) or
  extended. Both are priced with forward points between the two dates.

## FX swaps

* Both legs are fixed at trade time. Only the points carry risk.
* Swaps are the main **funding** instrument. Short-dated swap points spike around **quarter-end and year-end**
  (balance-sheet "turns"), which matters for reference curves.

## NDFs

1. **Trade date:** agree the NDF rate, notional, fixing source and dates.
2. **Fixing date** (value date minus the spot lag in the fixing calendar): the official fixing is published.
   See [NDFs and onshore/offshore]({{ site.baseurl }}{% link _kb/fx/fx-ndf-onshore-offshore.md %}).
3. **Value date:** net settlement in USD = notional × (fixing − NDF rate) / fixing.
4. **Disruption:** if the fixing isn't published, the EMTA template fallbacks apply (alternative source,
  postponement, dealer poll).

## Options: expiry, exercise and delivery

* **Expiry** at the cut (NY 10:00 New York time or Tokyo 15:00). The UTC time depends on DST. See
  [time zones]({{ site.baseurl }}{% link _kb/market-data/timezones-dst.md %}).
* European vanillas are exercised if in the money at expiry. Many platforms use **automatic exercise** above a
  threshold.
* **Physical delivery:** exercise creates a spot trade at the strike that settles on the **delivery date**.
  **Cash-settled** options (common for NDF currencies) pay the intrinsic value against a fixing.
* Before expiry, the option is valued daily from the [volatility surface]({{ site.baseurl }}{% link _kb/fx/fx-volatility-surfaces.md %}).
  Position aging moves it down the term structure (theta).

## Exchange-traded FX futures

* **CME FX futures:** quarterly contracts (March, June, September, December), delivery on the **third
  Wednesday** (the IMM date). Trading normally stops two business days before (one day for some pairs, for
  example CAD).
* Prices are **forward-equivalent** (spot + points to the IMM date), marked to market daily with variation
  margin.
* **The roll:** most positions are rolled to the next quarter during the week or so before expiry, using
  calendar spreads. Open interest moves from the front to the next contract.
* **Continuous price series** for analytics must handle the roll: switch on a defined rule (volume, open
  interest or a fixed number of days before expiry), and decide whether to **back-adjust** history (ratio or
  difference) or leave the jumps.

## Reference data per lifecycle event

| Event | Data needed |
|---|---|
| Trade capture | Pair conventions, tenor → date, calendars, spot lag |
| Daily valuation | Spot, points curve, discount curves, vol surface, fixings |
| Fixing / expiry | Fixing source and time zone, cut time, exercise rules |
| Settlement | SSIs, CLS eligibility, cut-off times per currency, netting agreements |
| Roll | Roll policy (TN for spot positions, rolling dates for hedges, futures roll schedule) |

## Sources

[London FX: forwards](http://www.londonfx.co.uk/forwards.html) ·
[London FX: value dates](http://www.londonfx.co.uk/valdates.html) · CLS Group · FX Global Code · EMTA NDF
templates · CME Group FX futures contract specifications.
