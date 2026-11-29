---
title: "Cross-currency swaps and the cross-currency basis"
section: fx
group: Products
order: 25
summary: How cross-currency swaps differ from FX swaps, constant-notional vs mark-to-market resetting swaps, RFR legs after LIBOR, what the cross-currency basis is and why it exists, how basis links FX forward points to interest rates, and the conventions and reference data a CCS needs.
updated: 2026-11-29
tags: [fx, cross-currency-swap, basis, xccy, rfr, derivatives]
related: [fx/fx-forwards-swaps, fx/fx-forward-points-outrights, market-data/yield-curve-construction, market-data/risk-free-rates, data-management/open-source-risk-engine]
---

A **cross-currency swap** (CCS, XCCY) exchanges principal and interest in two currencies over several years.
It is the long-dated counterpart of the [FX swap]({{ site.baseurl }}{% link _kb/fx/fx-forwards-swaps.md %}),
used by issuers to swap foreign-currency bonds back to home currency, by banks to fund in another currency,
and as the market for the **cross-currency basis**.

## FX swap vs cross-currency swap

| | FX swap | Cross-currency swap |
|---|---|---|
| Typical tenor | Overnight to 1 year (most under 3 months) | 1 to 30 years |
| Principal exchange | At start (near leg) and end (far leg) | At start and end (initial exchange sometimes omitted) |
| Interest | Implicit in the forward points | **Explicit periodic coupons** in both currencies |
| Quote | Forward points | **Basis spread** (bp) on one leg |
| Market | FX desks | Rates / XCCY desks |

## Structure

A standard interbank CCS, for example EUR/USD 5Y:

* **Start:** exchange notionals at the spot rate (EUR 100m against USD 108.5m).
* **Each period:** pay €STR compounded **+ basis** on the EUR leg, receive SOFR compounded on the USD leg
  (quarterly).
* **Maturity:** re-exchange the notionals at the **original** rate.

### Constant notional vs mark-to-market (resetting)

| Type | How it works | Use |
|---|---|---|
| **Constant notional** | Both notionals fixed for the life of the swap | Corporate and issuer hedges of a bond |
| **Mark-to-market (MtM) / resetting** | The notional of one leg (usually USD) **resets** each period to the current FX rate, with the difference paid at each reset | **Interbank standard**. Reduces FX exposure in the swap, similar to rolling FX swaps |

### Legs after LIBOR

Interbank CCS moved from LIBOR legs to **RFR legs** (SOFR, €STR, SONIA, TONA, SARON) compounded in arrears,
with a lookback or payment delay. Some EM pairs use local IBOR-style indices or fixed rates. Store the
**index, compounding method, lookback / lockout and payment lag** per leg.

## The cross-currency basis

Covered interest parity says the FX forward is fully determined by spot and the two interest rates. In
practice, borrowing USD through FX swaps or CCS often costs **more** than the USD interest rate implies. The
gap is the **cross-currency basis**:

* Quoted as a spread (in bp) on the **non-USD leg**. A negative EUR/USD basis (for example −15 bp) means the
  EUR payer receives €STR **minus** 15 bp: paying for USD funding.
* It reflects **demand for USD funding**, bank balance-sheet costs and regulation. It widens in stress (2008,
  2011–12, March 2020) and around quarter and year ends.
* It feeds directly into **FX forward points**: forward points implied from the two OIS curves differ from
  market points by the basis. For short tenors the FX swap market *is* the basis market.

## Curves and valuation

* Collateralised trades are discounted on the curve of the **collateral currency**. A EUR cash flow under a
  USD CSA is discounted with the EUR curve **adjusted for the EUR/USD basis**.
* So the basis curve is a standard input to multi-curve construction (see
  [yield curve construction]({{ site.baseurl }}{% link _kb/market-data/yield-curve-construction.md %})).
* In ORE, cross-currency (including resetting) swaps are supported products, and the basis is supplied as
  cross-currency basis swap quotes.

## Reference data per currency pair

| Item | Example (EUR/USD) |
|---|---|
| Basis leg | EUR (spread on the non-USD leg) |
| Resetting leg | USD (for MtM swaps) |
| Indices and compounding | €STR vs SOFR, compounded in arrears, payment delay |
| Payment frequency, day counts, calendars | Quarterly, ACT/360 both legs, TARGET + New York |
| Spot lag and FX fixing for resets | T+2, fixing source and time for the reset FX rate |
| Quote type | Basis spread in bp per tenor (1Y–30Y) |

## Sources

BIS Quarterly Review: C. Borio, R. McCauley, P. McGuire, V. Sushko, "Covered interest parity lost:
understanding the cross-currency basis" (September 2016) ·
[BIS: CIP deviations](https://www.bis.org/publ/qtrpdf/r_qt1609e.htm) ·
ISDA 2021 definitions and RFR conventions · ORE user guide (product coverage).
