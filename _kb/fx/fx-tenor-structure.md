---
title: "Tenor structure and date generation"
section: fx
group: Conventions
order: 12
summary: The tenor grammar (ON, TN, SN, SW, nD/nW/nM/nY, IMM, broken dates), how each tenor becomes a value date, how option tenors become expiry and delivery dates, the standard tenor grids for forward curves and volatility surfaces, and how to model tenors.
updated: 2026-11-28
tags: [fx, tenors, value-dates, date-generation, curves]
related: [fx/fx-spot-value-dates, fx/fx-forward-points-outrights, fx/fx-volatility-surfaces, fx/fx-contract-lifecycle]
---

A **tenor** is a relative period ("3M") that has to be turned into an absolute date for a given trade date,
currency pair and calendar set. Curves and surfaces are quoted by tenor, while trades and cash flows live on
dates. Converting between the two consistently is the core of FX reference data.

## Tenor grammar

| Tenor | Meaning | Start → end |
|---|---|---|
| `TOD` | Today | Value today |
| `TOM` | Tomorrow | Value next business day |
| `SPOT` / `SP` | Spot | T+2 (or T+1 / T+0 for some pairs) |
| `ON` | Overnight | Today → tomorrow |
| `TN` | Tom-next | Tomorrow → spot |
| `SN` | Spot-next | Spot → spot + 1 business day |
| `SW` / `1W` | Spot-week | Spot → spot + 7 calendar days |
| `nD` | n days | Spot + n days (some systems count calendar days, others business days. Define it) |
| `nW` | n weeks | Spot + 7n calendar days |
| `nM` | n months | Spot + n months |
| `nY` | n years | Spot + n years (`1Y` = `12M`) |
| `IMM1`…`IMM4`, `H6`, `M6` … | IMM dates | Third Wednesday of March, June, September, December |
| `BD` / broken | Broken date | Any explicit date |
| `END`, `MEND` (system specific) | Month-end | Last business day of the month |

Parsing regex for the regular part: `^(ON|TN|SN|SW|TOD|TOM|SPOT|(\d+)([DWMY]))$`.
**Normalise** on load: `12M` → `1Y`, `SW` → `1W`, `18M` stays `18M`.

Standard representations: **FpML** `Period` (`periodMultiplier` + `period` D/W/M/Y) and **ISO 8601 durations**
(`P1M`, `P2W`, `P1Y`).

## From tenor to value date

1. **Start date.** Pre-spot tenors (`ON`, `TN`, `TOD`, `TOM`) count from the **trade date**. All post-spot
   tenors count from the **spot date**, not the trade date.
2. **Add the period** to the start date (calendar days, weeks, months or years).
3. **Adjust** for holidays and weekends using the joint calendar of both currencies, plus USD rules:
   * Days and weeks: **following** business day.
   * Months and years: **modified following**, so you never roll into the next month.
   * **End-to-end rule:** if spot is the last business day of its month, month and year tenors land on the
     last business day of the target month.
4. Apply the pair's special rules: no standard tenor on a USD holiday, T+1 holiday rules and so on. See
   [Spot lag and value dates]({{ site.baseurl }}{% link _kb/fx/fx-spot-value-dates.md %}).

Example: trade Wednesday 28 January 2026, `EUR/USD` (T+2). Spot is Friday 30 January, the last business day
of January. By the end-to-end rule, `1M` = Friday 27 February 2026 (the last business day of February), not
28 February (a Saturday) or 2 March.

<div class="notice warn"><b>Tenor dates move every day.</b> "3M" today and "3M" tomorrow are different value
dates. Curves stored by tenor label must also store the generated dates (or the trade date they belong to),
otherwise interpolation and P&L explain will be wrong.</div>

## Option tenors: expiry vs delivery

FX options have two dates per tenor:

| Tenor type | Expiry date | Delivery (settlement) date |
|---|---|---|
| Days / weeks (`ON`, `1W`, `2W` …) | Trade date + n calendar days, adjusted to a valid expiry day | Expiry + spot lag |
| Months / years (`1M`, `1Y` …) | Delivery date − spot lag (business days) | Same as the forward value date for that tenor (spot + n months) |

* Expiry happens at a **cut**: **New York cut 10:00 New York time** (the market standard) or **Tokyo cut
  15:00 Tokyo time**, plus others for some EM currencies. The UTC time of the NY cut changes with US daylight
  saving. See [time zones]({{ site.baseurl }}{% link _kb/market-data/timezones-dst.md %}).
* **Vol time** is measured to **expiry**. **Discounting** is measured to **delivery**.

## Standard tenor grids

| Use | Typical grid |
|---|---|
| FX forward points curve | ON, TN, SN, SW, 2W, 3W, 1M, 2M, 3M, 4M, 5M, 6M, 9M, 1Y, 15M, 18M, 2Y, 3Y, 4Y, 5Y, 7Y, 10Y |
| FX volatility surface | ON, 1W, 2W, 3W, 1M, 2M, 3M, 4M, 6M, 9M, 1Y, 18M, 2Y, 3Y, 5Y (+ 7Y, 10Y for majors) |
| Money market / OIS curve | ON, TN, SN, 1W, 1M … 12M, then swap tenors 2Y … 50Y |
| FX futures (CME) | Quarterly IMM contracts (March, June, September, December), plus serial months for some pairs |
| NDF curve | 1W, 1M, 2M, 3M, 6M, 9M, 1Y (+ IMM dates for some currencies) |

## Year fractions

* **Interest calculations:** money-market day count of each currency (ACT/360, or ACT/365F for GBP, JPY,
  AUD, NZD, CAD, HKD, SGD …).
* **Volatility time:** usually ACT/365F calendar time to expiry, or **business-day / event-weighted time**
  where weekends and holidays count less and data-release days count more. See
  [volatility surfaces]({{ site.baseurl }}{% link _kb/fx/fx-volatility-surfaces.md %}).

## Modelling tenors

```sql
CREATE TABLE tenor (
    code        TEXT PRIMARY KEY,      -- 'ON','TN','SN','1W','1M','1Y','IMM1'...
    unit        CHAR(1),               -- D W M Y, or NULL for special
    multiplier  INT,
    start_rule  TEXT,                  -- TRADE_DATE | SPOT
    adjust_rule TEXT,                  -- FOLLOWING | MOD_FOLLOWING
    sort_key    INT                    -- approximate days, for ordering
);

-- generated once per trade date and pair; used by curves, surfaces and trade capture
CREATE TABLE tenor_date (
    trade_date    DATE,
    ccy_pair      CHAR(7),             -- 'EUR/USD'
    tenor_code    TEXT REFERENCES tenor,
    value_date    DATE,                -- forward value / option delivery
    expiry_date   DATE,                -- options only
    PRIMARY KEY (trade_date, ccy_pair, tenor_code)
);
```

## Sources

[London FX: value dates](http://www.londonfx.co.uk/valdates.html) · ISDA 1998 FX and Currency Option
Definitions (expiry, cut and settlement conventions) · FpML `Period` schema · CME FX futures contract specs.
