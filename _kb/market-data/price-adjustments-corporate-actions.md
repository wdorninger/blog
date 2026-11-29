---
title: "Price adjustments for corporate actions"
section: market-data
group: Prices
order: 27
summary: How price and volume histories are adjusted for splits, dividends, rights issues and spin-offs, covering adjustment factors, back-adjusted vs unadjusted series, total-return series, vendor differences, continuous futures series, with a tested Python example.
updated: 2026-11-29
tags: [market-data, corporate-actions, adjustment-factors, total-return, time-series]
related: [corporate-actions/mt564, instrument-identifiers/corporate-actions-impact, market-data/price-types-and-hierarchies, market-data/market-data-quality]
---

A stock that splits 2-for-1 halves its price overnight. Nothing economic happened, but an unadjusted price
chart shows a 50% crash, a return calculation shows −50%, and a spike filter raises an alert. **Adjustment
factors** make price histories comparable across corporate actions.

## Unadjusted, adjusted and total return

| Series | What it is | Use |
|---|---|---|
| **Unadjusted** (raw) | Prices as traded on each day | Trade reconciliation, settlement, legal records, position valuation on the day |
| **Price-adjusted** (back-adjusted) | History rescaled so that capital events (splits, rights, spin-offs) don't create jumps | Charts, technical analysis, volatility and beta |
| **Total-return adjusted** | Also adjusted for **cash dividends** (reinvested) | Performance and return analysis, backtests |
| **Total-return index** | Index level including reinvested dividends | Benchmarks (net or gross total return) |

Store the **raw prices and the factors**, and derive adjusted series on the fly. Storing only adjusted prices
loses information, because every new event changes the whole history.

## Adjustment factors

Factors apply to all prices **before the ex-date**. The cumulative factor is the product of all event factors
after a given date.

| Event | Price factor (multiply earlier prices) | Volume / shares |
|---|---|---|
| Split n-for-1 (for example 2-for-1) | 1 / n | × n |
| Reverse split 1-for-n | n | ÷ n |
| Stock dividend / bonus issue of x% | 1 / (1 + x) | × (1 + x) |
| Rights issue | TERP / cum-rights close (TERP = theoretical ex-rights price) | Factor inverse |
| Spin-off | (cum close − value of the spun-off shares) / cum close | — |
| Cash dividend D (total return only) | (cum close − D) / cum close, using the close before the ex-date | — |
| Special dividend | Same formula. Many providers apply it in price-adjusted series too | — |

**Rights issue TERP:** for a 1-for-4 rights issue at 8.00 with a cum-rights close of 10.00:
TERP = (4 × 10.00 + 1 × 8.00) / 5 = 9.60, so the factor = 0.96.

```python
from datetime import date

prices = {  # raw closes
    date(2026, 3, 2): 100.0, date(2026, 3, 3): 102.0,   # before the split
    date(2026, 3, 4): 51.5,  date(2026, 3, 5): 52.0,    # 2-for-1 split, ex-date 4 Mar
    date(2026, 3, 6): 51.0,  date(2026, 3, 9): 50.0,    # 1.00 dividend, ex-date 9 Mar
}
events = [  # (ex_date, factor)
    (date(2026, 3, 4), 1 / 2),                       # split
    (date(2026, 3, 9), (51.0 - 1.0) / 51.0),         # dividend, using the close before ex-date
]

def adjusted(prices, events):
    out = {}
    for d, p in prices.items():
        f = 1.0
        for ex, factor in events:
            if d < ex:
                f *= factor
        out[d] = p * f
    return out

adj = adjusted(prices, events)
assert abs(adj[date(2026, 3, 3)] - 102.0 * 0.5 * 50 / 51) < 1e-12
assert adj[date(2026, 3, 9)] == 50.0                  # prices on/after the last ex-date are unchanged
# total return from 3 Mar to 9 Mar: adjusted 50.0 vs 50.0 -> 0%, i.e. split and dividend are neutral
assert abs(adj[date(2026, 3, 9)] / adj[date(2026, 3, 3)] - 50.0 / (51.0 * 50 / 51)) < 1e-12
```

## Vendor differences

* Providers differ in **which events** they adjust for (splits only, splits plus special dividends, all
  dividends), in **which close** they use (official close, last trade), and in **when** they apply the factor.
* Bloomberg, LSEG, CRSP, exchanges and free sources (for example Yahoo-style data) can all give slightly
  different adjusted histories for the same stock. Record the provider and adjustment type with any adjusted
  series.
* Dividend adjustments need **gross vs net** treatment (withholding tax) for net total-return indices.

## Continuous futures series

Futures expire, so a long history needs **rolling** from one contract to the next:

| Method | How | Effect |
|---|---|---|
| Unadjusted (spliced) | Join contracts at the roll date | Jumps at each roll |
| Difference (Panama) adjustment | Shift earlier contracts by the price gap at each roll | Keeps point changes, can create negative prices |
| Ratio adjustment | Scale earlier contracts by the price ratio at each roll | Keeps percentage changes |
| Roll rule | Fixed days before expiry, first notice day, or volume / open-interest switch | Must be documented |

See [FX contract lifecycle]({{ site.baseurl }}{% link _kb/fx/fx-contract-lifecycle.md %}) for rolling futures
and forwards.

## Data model

```sql
CREATE TABLE price_adjustment (
  listing_id     bigint,          -- instrument + venue
  ex_date        date,
  event_type     text,            -- SPLIT, RSPLIT, BONUS, RIGHTS, SPINOFF, CASH_DIV, SPECIAL_DIV
  price_factor   numeric(20,12),
  volume_factor  numeric(20,12),
  ca_event_id    text,            -- link to the corporate action (for example from MT564 / ISO 20022 seev)
  source         text,
  PRIMARY KEY (listing_id, ex_date, event_type)
);
```

Link each factor to its corporate action event (see [MT564]({{ site.baseurl }}{% link _kb/corporate-actions/mt564.md %})),
so a corrected event automatically corrects the factor.

## Sources

CRSP and index-provider methodology documents (for example S&P Dow Jones Indices *Index Mathematics*,
FTSE Russell corporate actions and events guide, MSCI corporate events methodology) · exchange
corporate-action notices.
