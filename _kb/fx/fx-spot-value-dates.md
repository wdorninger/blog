---
title: "FX spot lag, value dates and tenors"
section: fx
group: Conventions
order: 10
summary: How FX value dates are calculated (T+2, T+1 and T+0 exceptions, holiday rules, USD holidays, Arab-currency weekends and split settlement, the 5pm New York roll and its local times through the year), trade date vs value date, holiday data sources, and the standard tenors.
updated: 2026-11-28
tags: [fx, value-dates, spot, tenors, calendars, holidays]
related: [fx/fx-tenor-structure, fx/fx-forward-points-outrights, fx/fx-forwards-swaps, fx/fx-ndf-onshore-offshore, fx/fx-quoting-conventions, market-data/timezones-dst, fx/fx-currency-pair-reference-data, market-data/trading-settlement-calendars]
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
4. **Weekends differ.** Most Arab currencies can't settle on Friday and Saturday, which changes the spot date
   for USD/Arab-currency pairs. See [Arab currencies](#arab-currencies-weekends-and-split-settlement) below.
   Model weekends per currency calendar, not globally.

<div class="notice warn"><b>Calendars are per currency, not per country.</b> EUR uses the TARGET2 calendar,
not a German or French one. USD settlement uses the Federal Reserve / New York calendar. Keep a calendar
table per currency with its source and update it at least annually.</div>

## When does "today" end? The value-date roll

* Value dates **roll forward at 5pm New York time** (Monday to Thursday, and on Saturday for the Monday
  open), for almost all pairs.
* **NZD/USD** rolls at **7am Auckland time**. **USD/SAR** rolls at midday, Riyadh time.
* The roll is fixed in New York (or Auckland) local time, so its **UTC and London time moves** through the
  year, as the US, UK/EU and New Zealand change clocks on different dates. Computed for 2026 (the same
  pattern every year; London FX publishes an equivalent table):

| Period (2026) | US | UK | NZ | 5pm NY roll in UTC | … in London | … in Auckland | NZD 7am Auckland roll in UTC (previous evening) | … in London | … in New York |
|---|---|---|---|---|---|---|---|---|---|
| 1 Nov → 8 Mar | EST | GMT | NZDT | 22:00 | 22:00 | 11:00 | 18:00 | 18:00 | 13:00 |
| 8 Mar → 29 Mar (US moved first) | EDT | GMT | NZDT | 21:00 | 21:00 | 10:00 | 18:00 | 18:00 | 14:00 |
| 29 Mar → 5 Apr | EDT | BST | NZDT | 21:00 | 22:00 | 10:00 | 18:00 | 19:00 | 14:00 |
| 5 Apr → 27 Sep (NZ winter) | EDT | BST | NZST | 21:00 | 22:00 | 09:00 | 19:00 | 20:00 | 15:00 |
| 27 Sep → 25 Oct | EDT | BST | NZDT | 21:00 | 22:00 | 10:00 | 18:00 | 19:00 | 14:00 |
| 25 Oct → 1 Nov (EU moved first) | EDT | GMT | NZDT | 21:00 | 21:00 | 10:00 | 18:00 | 18:00 | 14:00 |

* Practical consequence: until the 5pm NY roll, a trade done early on Tuesday morning in Sydney or Auckland
  is still in **Monday's** value-date cycle. Compute rolls from IANA time zones, never from fixed UTC offsets.
  See [Time zones and daylight saving]({{ site.baseurl }}{% link _kb/market-data/timezones-dst.md %}).

## Arab currencies: weekends and split settlement

Most Arab currencies can't settle on **Friday and Saturday** (USD can't settle on Saturday and Sunday). For
USD/Arab-currency pairs this creates two spot conventions
([London FX](http://www.londonfx.co.uk/valdates.html)):

* **"Spot 1"** (AED, BHD, EGP, KWD, OMR, QAR): each currency gets two of its own working days. For a Thursday
  trade that's Friday and Monday for USD, and Sunday and Monday for the Arab currency, so spot is Monday.
* **"Spot 2"** (SAR, JOD): Friday, Saturday and Sunday are all treated as non-value days, an effective
  three-day weekend. So a Thursday trade is spot Tuesday.

| Trade date | TOD | TOM | Spot (Spot 1 group) | Spot (Spot 2 group: SAR, JOD) |
|---|---|---|---|---|
| Monday | Mon | Tue | Wed | Wed |
| Tuesday | Tue | Wed | Thu | Thu |
| Wednesday | Wed | Thu | Mon | Mon |
| Thursday | Thu | Mon | Mon | Tue |
| Friday | — | Mon | Tue | Tue |

* **Split settlement:** some banks (mostly Arab banks dealing with their customers) settle the USD leg on
  Friday or Monday and the Arab-currency leg on Sunday. The USD leg is then arranged in the bank's favour
  (it receives USD on the Friday and pays on the Monday). A trade model that assumes one value date per trade
  can't represent this, so allow a value date per leg.
* **USD/SAR** also rolls value dates at midday Riyadh time instead of 5pm New York.

<div class="notice warn"><b>Weekend changes.</b> The UAE moved its official weekend to Saturday–Sunday in
January 2022, but London FX still lists AED in the Friday–Saturday group. Confirm the current AED settlement
convention with your banks and CLS/correspondent cut-offs, and keep weekend days effective-dated per
currency.</div>

## Trade date vs value date

* The **trade date/time** is a timestamp of execution. Store it in **UTC**, and show it either labelled UTC or
  converted to the user's time zone. It does **not** change at the value-date roll.
* So the spot date can look "wrong" relative to the local calendar date. At 22:30 UTC a New York customer
  (still on the same evening locally) sees `EUR/USD` spot as **T+3**, because the roll has already happened.
  At 20:30 UTC a New Zealand customer (already the next morning) sees it as **T+1**.
* Many systems therefore keep a separate **effective trade date** (a date only, no time), aligned to the
  value-date roll, so that "trade date + spot lag = spot date" always holds. It is used for value-date
  calculation and reporting, and is not usually shown to price takers.

## Holiday data sources

* Value-date engines need **settlement holidays per currency**, not public holidays per country.
* The traditional interbank reference is the **Copp Clark** holiday calendar (paper calendars on forward
  desks). Its electronic version, **GoodBusinessDay**, matches what interbank traders use and is the most
  reliable feed for FX value dates.
* Alternatives: **Swift** holiday data, vendor calendars (Bloomberg `CDR`, LSEG), TARGET2 (ECB) and Federal
  Reserve calendars, and CLS's published settlement calendars.
* Load at least 2–3 years ahead, and handle **ad-hoc holidays** (state funerals, coronations, elections,
  weather closures) with same-day updates.

## Verifying conventions

London FX notes that many client-facing systems, including large multi-dealer and single-dealer platforms,
get some of these conventions wrong. The most reliable check is to ask a **voice broker** who specialises in
the currency. Brokers need every price maker and taker to trade on the same spot and forward dates, so they
keep conventions current. Build conventions as **configurable reference data** (spot lag overrides, T+1
holiday rules, weekend days, roll time and zone per pair) so corrections don't need code changes.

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
