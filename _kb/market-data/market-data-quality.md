---
title: "Market data quality and validation"
section: market-data
group: Quality
order: 70
summary: Validation rules for prices, FX rates, curves and volatility surfaces (spikes, stale values, crossed quotes, cross-source and no-arbitrage checks), tolerance setting, the exception workflow and quality metrics, linked to BCBS 239 and price verification, with SQL examples.
updated: 2026-11-29
tags: [market-data, data-quality, validation, exceptions, bcbs-239]
related: [market-data/price-types-and-hierarchies, market-data/price-adjustments-corporate-actions, regulatory/bcbs-239, market-data/yield-curve-construction]
---

Bad market data produces wrong valuations, wrong risk and wrong client statements, often silently. A
validation layer between the sources and the consumers catches most problems if the rules match the data
type.

## Rules by data type

| Data | Checks |
|---|---|
| **Prices (all)** | Missing, zero, negative (where not allowed), **stale** (unchanged N days), **spike** vs previous value, vs index / sector move, vs peers |
| **Quotes** | **Crossed** (bid > ask), locked (bid = ask), spread wider than a limit, quote size zero |
| **Cross-source** | Difference between two vendors above tolerance. Primary vs secondary source in the [price hierarchy]({{ site.baseurl }}{% link _kb/market-data/price-types-and-hierarchies.md %}) |
| **Corporate actions** | Expected jump on an ex-date with no adjustment factor, or a factor with no jump (see [price adjustments]({{ site.baseurl }}{% link _kb/market-data/price-adjustments-corporate-actions.md %})) |
| **FX** | **Triangular consistency** (EUR/JPY vs EUR/USD × USD/JPY), pegs moving outside their band, inverted pairs (direction bugs) |
| **Bonds** | Price vs yield consistency, clean vs dirty, price far from par for a near-maturity bond |
| **Curves** | Missing pillars, jumps vs previous day, **negative or wildly oscillating forwards**, failed bootstrap |
| **Vol surfaces** | Calendar arbitrage (total variance must increase with tenor), butterfly arbitrage (convexity in strike), extreme risk reversals |
| **Funds** | NAV not updated, NAV move vs benchmark |
| **Reference data** | Identifier checksums (ISIN, CUSIP, SEDOL), mandatory fields, identifier conflicts |

## Setting tolerances

* **Per asset class and liquidity**: a 5% move is noise for a small-cap stock and an alarm for a government
  bond or a pegged currency.
* **Relative to market moves**: compare the instrument's return with its index or sector, using a beta or a
  z-score over a rolling window, rather than a fixed percentage.
* **Event-aware**: suppress spike alerts on known ex-dates, earnings days and index rebalances. Raise them
  for a **pegged** currency at any move.
* Review tolerances regularly: too tight floods the team, too loose lets errors through.

## Examples in SQL

```sql
-- Spike vs 20-day volatility of returns (z-score)
WITH r AS (
  SELECT listing_id, price_date, close,
         close / LAG(close) OVER w - 1 AS ret
  FROM price_eod
  WINDOW w AS (PARTITION BY listing_id ORDER BY price_date)
), s AS (
  SELECT *, STDDEV_SAMP(ret) OVER (PARTITION BY listing_id ORDER BY price_date
                                   ROWS BETWEEN 20 PRECEDING AND 1 PRECEDING) AS vol20
  FROM r
)
SELECT listing_id, price_date, close, ret, ret / NULLIF(vol20, 0) AS z
FROM s
WHERE price_date = CURRENT_DATE AND ABS(ret / NULLIF(vol20, 0)) > 5;

-- Stale: unchanged for 5 or more business days
SELECT listing_id, MAX(price_date) AS last_date, close
FROM (
  SELECT listing_id, price_date, close,
         COUNT(*) OVER (PARTITION BY listing_id, close ORDER BY price_date
                        ROWS BETWEEN 4 PRECEDING AND CURRENT ROW) AS same5
  FROM price_eod
  WHERE price_date > CURRENT_DATE - 14
) t
WHERE same5 = 5
GROUP BY listing_id, close;

-- Crossed quotes
SELECT * FROM quote_eod WHERE bid > ask;
```

(The stale query is a simplification: it counts five identical closes within the window.)

## Exception workflow

1. **Detect**: rules run after each load and before the cut-off for downstream consumers (risk run,
   NAV, end-of-day snap).
2. **Triage**: an exception queue with the rule, the value, the comparison value and the source.
3. **Resolve**: accept the value (with a reason), switch to the next source in the hierarchy, or override
   manually (with an approver and expiry).
4. **Release**: publish validated data to consumers, with a status per value (validated, overridden, proxy,
   stale).
5. **Root cause**: recurring exceptions per source or instrument go back to the vendor or the
   configuration.

## Quality metrics

Report daily and trend monthly: number of exceptions per rule and source, time to resolve, overrides
outstanding, stale prices by asset class, coverage (instruments with no valid price), and late data against
the SLA. These are the evidence supervisors ask for under
[BCBS 239]({{ site.baseurl }}{% link _kb/regulatory/bcbs-239.md %}) (accuracy, completeness, timeliness) and in
price verification reviews.

## Sources

[BCBS 239 principles](https://www.bis.org/publ/bcbs239.htm) · ECB guide on effective risk data aggregation and
risk reporting (2024) · EBA RTS on prudent valuation · J. Gatheral and A. Jacquier, "Arbitrage-free SVI
volatility surfaces" (2014), for surface no-arbitrage conditions.
