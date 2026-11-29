---
title: "Credit and inflation curves"
section: market-data
group: Interest rates
order: 47
summary: CDS quoting after the 2009 standardisation (fixed coupons, upfront, IMM dates), credit curves, hazard rates and recovery, CDS reference data (RED codes, seniority, doc clauses), inflation indices and their lags, zero-coupon and year-on-year inflation swaps, seasonality, and the matching ORE market data.
updated: 2026-11-29
tags: [cds, credit-curves, hazard-rate, inflation, inflation-swaps, market-data]
related: [market-data/yield-curve-construction, market-data/risk-free-rates, data-management/open-source-risk-engine, entity-identifiers/overview]
---

Interest-rate curves give the time value of money. **Credit curves** add the probability that a borrower
defaults, and **inflation curves** give the expected path of a price index. Both are built on top of the
discount curve (see [yield curve construction]({{ site.baseurl }}{% link _kb/market-data/yield-curve-construction.md %})).

## Credit default swaps

A **CDS** pays the buyer (loss of) par if the **reference entity** has a credit event. Since the 2009 "Big
Bang" and "Small Bang" standardisation:

| Feature | Standard |
|---|---|
| **Fixed coupons** | North America: 100 or 500 bp. Europe: 25, 100, 500 or 1000 bp (and others for some sectors) |
| **Upfront payment** | Settles the difference between the market spread and the fixed coupon |
| **Maturities and coupon dates** | Quarterly **IMM-style dates**: 20 March, June, September, December. Standard maturities roll semi-annually (March and September) |
| **Quote** | Par spread (bp) or upfront (points), converted with the **ISDA CDS Standard Model** and a standard recovery assumption |
| **Credit events** | Bankruptcy, failure to pay, restructuring (depending on the doc clause), decided by the **Credit Derivatives Determinations Committees** |
| **Settlement** | Cash, with the recovery price set by a **credit event auction** |

### Hazard rates and recovery

The market spread implies a **default intensity** (hazard rate) λ. As a rule of thumb:

```
spread ≈ λ × (1 − R)        R = recovery rate
```

So a 120 bp spread with 40% recovery means λ ≈ 2% a year. A credit curve is a term structure of hazard
rates (or survival probabilities) bootstrapped from CDS quotes by tenor (6M, 1Y, 2Y, 3Y, 5Y, 7Y, 10Y, with 5Y
the most liquid). Standard recovery assumptions are **40% for senior unsecured** and 25% for subordinated
debt.

### CDS reference data

| Item | Notes |
|---|---|
| **Reference entity** | Legal entity, ideally with LEI. **RED code** (S&P Global / Markit): 6 characters for the entity, 9 characters for the entity plus reference obligation |
| **Seniority / tier** | Senior unsecured, subordinated, senior non-preferred (EU banks), and so on |
| **Currency** | Contract currency (a USD and a EUR CDS on the same name have different spreads) |
| **Doc clause** | Restructuring type: **CR14, MR14, MM14, XR14** (2014 ISDA Credit Derivatives Definitions) |
| **Indices** | CDX (North America, EM) and iTraxx (Europe, Asia): series, version (after defaults), constituents |
| **Successor events** | Mergers and demergers change the reference entity. Linked to [entity hierarchies]({{ site.baseurl }}{% link _kb/entity-identifiers/overview.md %}) |

Sources of CDS data include S&P Global (Markit) CDS pricing and RED, ICE, Bloomberg and LSEG. DTCC
publishes aggregate CDS volumes.

## Inflation curves

### Indices and lags

| Market | Index | Typical swap lag |
|---|---|---|
| Euro area | **HICPxT** (HICP excluding tobacco, Eurostat) | 3 months |
| France | French CPI ex tobacco (INSEE) | 3 months |
| United States | **CPI-U NSA** (BLS) | 3 months |
| United Kingdom | **RPI** (ONS). UK index-linked gilts and swaps use RPI. RPI will be aligned with CPIH from 2030 | 2 months for swaps |
| Japan | CPI ex fresh food (Statistics Bureau) | 3 months |

The index for a date is the published monthly index with a **lag**, often **interpolated** daily between two
months (as for inflation-linked bonds). Store the index, lag, interpolation rule and the publication
calendar. Indices are sometimes **revised or rebased**, which must be handled in fixings history.

### Instruments

* **Zero-coupon inflation swaps (ZCIS):** at maturity, fixed (1 + K)^T − 1 against the index ratio
  I(T) / I(0) − 1. The main curve instrument.
* **Year-on-year (YoY) swaps** and **caps and floors** on annual inflation.
* **Inflation-linked bonds** (TIPS, OATi / OAT€i, BTP€i, index-linked gilts): give real yields, and with
  nominal bonds the **breakeven inflation**.

### Seasonality

Monthly CPI has a strong **seasonal pattern** (for example January sales, energy). Inflation curves built from
annual ZCIS quotes add **multiplicative seasonality factors** per calendar month, estimated from history, so
that monthly forward index values are realistic.

## In ORE

ORE takes these as market data, for example:

```
CDS/CREDIT_SPREAD/JPM/SNRFOR/USD/5Y            # CDS spread: name / seniority / currency / tenor
RECOVERY_RATE/RATE/JPM/SNRFOR/USD               # recovery assumption
ZC_INFLATIONSWAP/RATE/EUHICPXT/5Y               # zero-coupon inflation swap rate
SEASONALITY/RATE/MULT/EUHICPXT/JAN              # monthly seasonality factor
```

plus fixings history for the inflation index. Check the exact keys in the market data section of the ORE
user guide (see [ORE]({{ site.baseurl }}{% link _kb/data-management/open-source-risk-engine.md %})).

## Sources

[ISDA: CDS Standard Model](https://www.cdsmodel.com/) · ISDA 2014 Credit Derivatives Definitions ·
[ISDA Credit Derivatives Determinations Committees](https://www.cdsdeterminationscommittees.org/) ·
[Eurostat: HICP](https://ec.europa.eu/eurostat/web/hicp) · [BLS: CPI](https://www.bls.gov/cpi/) ·
[ONS: RPI](https://www.ons.gov.uk/economy/inflationandpriceindices) ·
[UK Statistics Authority: RPI reform](https://uksa.statisticsauthority.gov.uk/) · ORE user guide (market data).
