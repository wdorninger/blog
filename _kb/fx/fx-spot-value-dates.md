---
title: "FX spot lag, value dates and tenors"
section: fx
group: Conventions
order: 10
summary: How FX value dates are calculated (T+2, the T+1 and T+0 exceptions, holiday rules, USD holidays, the 5pm New York roll), the standard tenors (ON, TN, SN, SW, 1M …), end-of-month and IMM dates.
updated: 2026-11-28
tags: [fx, value-dates, spot, tenors, calendars, holidays]
related: [fx/fx-tenor-structure, fx/fx-forward-points-outrights, fx/fx-forwards-swaps, fx/fx-ndf-onshore-offshore, fx/fx-quoting-conventions, market-data/timezones-dst]
---

The **value date** is the day both currencies of an FX trade are actually paid. Value-date logic is the core
of any FX reference data and pricing system: it decides which calendars apply, which forward points are used
and when a trade settles.

This page builds on the market-practice notes at London FX:
[Value dates](http://www.londonfx.co.uk/valdates.html) ·
[Spot trading](http://www.londonfx.co.uk/trading.html) ·
[Forwards](http://www.londonfx.co.uk/forwards.html).

## Spot lag

| Spot lag | Currencies / pairs |
|---|---|
| **T+2** | The default for almost all pairs (`EUR/USD`, `GBP/USD`, `USD/JPY`, `EUR/GBP` …) |
| **T+1** | `USD/CAD`, `USD/TRY`, `USD/RUB`, `USD/PHP`, `USD/KZT`, and pairs made only of these currencies and USD (for example `CAD/TRY`) |
| **T+0** for calculation | `USD` and `UAH` are treated as T+0 currencies, so `USD/UAH` is T+0 |

* **Cross pairs use the later spot date** of their two currencies: `GBP/CAD` is T+2, because GBP is T+2 even
  though CAD is T+1.
* **Earlier than spot.** Trading platforms list some pairs with `+0` / `+1` suffixes (for example
  `USD/TRY+0`, `EUR/TRY+1`) for value dates before the normal spot date.
* `USD/TRY` used to be T+0. It is now T+1 with the normal New York roll, although same-day value is still
  possible in the morning, Istanbul time.

## Holiday rules

1. **Spot must be a business day in both currencies.** If T+2 falls on a holiday of either currency, move to
   the next common business day.
2. **Spot (and standard tenors) cannot fall on a USD holiday**, even for pairs without USD (for example
   `EUR/GBP` on 4 July). That's because the interbank forward market quotes every currency against USD. A
   non-USD pair can still settle on a USD holiday as a **broken date**, but the price will be poor.
   * Exception: **EUR/RSD**, whose forwards trade against EUR, can have spot and tenors on USD holidays.
3. **Holidays on T+1.** For T+2 pairs, a **USD** (or **ILS**) holiday on T+1 does *not* push spot out. A
   holiday in the other (non-USD) currency on T+1 **does** push spot to T+3 or later.
   * Exception: for **ARS, CLP and MXN**, a USD holiday on T+1 also pushes spot out. If Monday is the trade
     date and Tuesday is a US holiday, `EUR/USD` is spot Wednesday, but `USD/MXN` is spot Thursday.
4. **Weekends differ.** Several Middle-East markets have (or had) Friday–Saturday weekends, and some changed
   to Saturday–Sunday in recent years (UAE in 2022). Model weekends per currency calendar, not globally.

<div class="notice warn"><b>Calendars are per currency, not per country.</b> EUR uses the TARGET2 calendar,
not a German or French one. USD settlement uses the Federal Reserve / New York calendar. Keep a calendar
table per currency with its source and update it at least annually.</div>

## When does "today" end? The value-date roll

* Value dates **roll forward at 5pm New York time** (Monday to Thursday, and on Saturday for the Monday
  open), for almost all pairs.
* **NZD/USD** rolls at **7am Auckland time**. **USD/SAR** rolls at midday, Riyadh time.
* The 5pm NY roll falls at **different London and Asian local times** through the year, because the US,
  UK/EU and New Zealand change clocks on different dates. London FX publishes a table of these offsets. See
  [Time zones and daylight saving]({{ site.baseurl }}{% link _kb/market-data/timezones-dst.md %}).
* Practical consequence: a trade done in Sydney on Tuesday morning local time is still on **Monday's trade
  date** in New York, until the NY 5pm roll.

## Standard tenors

| Tenor | Name | Near date → far date |
|---|---|---|
| `ON` | Overnight | Today → tomorrow |
| `TN` | Tom-next | Tomorrow → spot |
| `SN` | Spot-next | Spot → spot + 1 day |
| `SW` / `1W` | Spot-week | Spot → spot + 7 days |
| `2W`, `3W` | | Spot + 14 / 21 days |
| `1M` … `12M`, `18M`, `2Y` … | Months / years | Spot + n months / years |
| `TOD`, `TOM` | Today, tomorrow | Value dates before spot |
| Broken date | | Any business date that is not a standard tenor |
| `IMM` dates | | Third Wednesday of March, June, September, December |

The full tenor grammar, option expiry/delivery dates and standard grids are in [Tenor structure and date generation]({{ site.baseurl }}{% link _kb/fx/fx-tenor-structure.md %}).

**Month and year tenors are calculated from the spot date, not the trade date.** Two adjustment rules:

* **Modified following:** if the date is a holiday, move to the next business day, unless that crosses into
  the next month. In that case move back to the previous business day.
* **End-to-end (end-of-month) rule:** if spot is the **last business day of a month**, every month tenor is
  the last business day of its month. For example, spot 28 February (last business day) → 1M = the last
  business day of March, not 28 March.

## Model checklist

* Per pair: spot lag (with overrides), the calendars used (each currency + USD), roll time and time zone.
* Per currency: holiday calendar (effective-dated) and weekend days.
* Rules: USD-holiday treatment, T+1-holiday rule (with LatAm exceptions), end-to-end rule, IMM dates.
* For NDFs: the **fixing date** derived backwards from the value date. See
  [NDFs and onshore/offshore]({{ site.baseurl }}{% link _kb/fx/fx-ndf-onshore-offshore.md %}).

## Sources

[London FX: value dates](http://www.londonfx.co.uk/valdates.html) ·
[London FX: spot](http://www.londonfx.co.uk/trading.html) · ISDA 1998 FX and Currency Option Definitions ·
ECB TARGET2 calendar · CLS settlement calendars.
