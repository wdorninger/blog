---
title: "Time zones, daylight saving and UTC in market data"
section: market-data
group: Time
order: 20
summary: UTC vs GMT vs local time, the IANA time-zone database, daylight-saving rules and the weeks when the US and Europe are out of step, trade date vs calendar date, timestamp precision rules (MiFID II RTS 25, CAT) and how to store times safely.
updated: 2026-11-28
tags: [time-zones, dst, utc, timestamps, market-data, iana-tz]
related: [market-data/level-1-vs-level-2, market-data/fixings-benchmarks, fx/fx-spot-value-dates, reference-data/mic-iso-10383, market-data/trading-settlement-calendars]
---

Markets open in **local time**, regulators want timestamps in **UTC**, and FX trade dates roll in **New York
time**. Most market-data bugs around time come from mixing these up, especially in the weeks when the US and
Europe change their clocks on different dates.

## Time scales

| Term | Meaning |
|---|---|
| **UTC** | Coordinated Universal Time. The reference for all timestamps. It never has daylight saving |
| **GMT** | Greenwich Mean Time. Equal to UTC for practical purposes, but also used loosely as "UK time", which is wrong in summer (BST = UTC+1) |
| **Offset** | Difference to UTC at a moment in time, for example `+01:00`. **An offset is not a time zone** |
| **Time zone** | A region with rules for offsets over time, including DST and history, for example `Europe/London` |
| **Leap second** | Occasional one-second adjustment to UTC. Feeds and OSs handle them differently (step, smear). The CGPM decided to stop adding leap seconds by 2035 |

### The IANA time zone database

* Use **IANA tz IDs** (`America/New_York`, `Europe/London`, `Asia/Tokyo`, `Australia/Sydney`), never
  abbreviations. `EST`, `IST` and `CST` are ambiguous (IST can be India, Israel or Irish Standard Time;
  CST can be US Central or China Standard Time).
* The database (**tzdata**) is updated several times a year when governments change rules: Mexico abolished
  most DST in 2022, Brazil in 2019, and Egypt reinstated DST in 2023. Keep tzdata current in **every**
  runtime: JVM, OS, database and Python.
* Windows uses its own zone names. Map them with Unicode CLDR's `windowsZones` table.

## Daylight-saving rules for the main financial centres

| Region | DST starts | DST ends | Offset (winter → summer) |
|---|---|---|---|
| **US / Canada** (New York, Chicago, Toronto) | 2nd Sunday of March, 02:00 local | 1st Sunday of November, 02:00 local | NY: UTC−5 → UTC−4 |
| **EU / UK** (London, Frankfurt, Paris) | Last Sunday of March, **01:00 UTC** | Last Sunday of October, 01:00 UTC | London: UTC+0 → +1. CET: +1 → +2 |
| **Australia** (Sydney, Melbourne) | 1st Sunday of October | 1st Sunday of April | Sydney: UTC+10 → +11 |
| **New Zealand** | Last Sunday of September | 1st Sunday of April | Auckland: UTC+12 → +13 |
| **No DST** | Japan, China, Hong Kong, Singapore, India, Korea, Taiwan, UAE, Saudi Arabia, most of Africa, Brisbane (Queensland), Arizona | | Fixed offsets |
| **Changed recently** | Mexico (most of it stopped in 2022), Brazil (stopped in 2019), Egypt (restarted 2023), Kazakhstan (unified to UTC+5 in 2024) | | Check tzdata |

<div class="notice warn"><b>The "out of step" weeks.</b> For about <b>three weeks in March</b> (between the US and
EU spring changes) and <b>one week in late October / early November</b>, New York is only 4 hours behind
London instead of 5. During those weeks the US cash open (09:30 NY) is at 13:30 London instead of 14:30. The
5pm NY FX roll, US data releases and the London–New York overlap all shift by an hour for European users.
Southern-hemisphere changes run the other way, so Sydney–London differs by 9, 10 or 11 hours depending on
the season.</div>

## Consequences for market data

* **Exchange hours are defined in local time.** Store trading sessions per venue (MIC) as local times with an
  IANA zone, and compute the UTC times per date. Never store "opens at 14:30 UTC".
* **Trade date ≠ calendar date.**
  * FX trade dates roll at **17:00 New York**, so Asian Monday-morning trading belongs to the **Monday** trade
    date, while late New York Friday trades are already in the next value-date cycle.
    See [FX value dates]({{ site.baseurl }}{% link _kb/fx/fx-spot-value-dates.md %}).
  * CME Globex sessions start on the **previous evening** (Chicago time). A trade at 18:00 CT on Sunday has
    Monday's trade date.
  * Exchanges publish a **business date** or trading-session date field. Use it, rather than deriving the date
    from the timestamp.
* **End-of-day prices** are snapshots at local market closes, so "close" happens 14 times around the
  globe. A global portfolio valuation mixes closes taken at different UTC times, unless you use a single
  snapshot (for example 4pm London for FX).
  See [Fixings and benchmarks]({{ site.baseurl }}{% link _kb/market-data/fixings-benchmarks.md %}).
* **DST transition nights:** local times like 02:30 on the US spring-forward Sunday **don't exist**, and times
  between 01:00 and 02:00 on the autumn-back Sunday **happen twice**. Schedulers and parsers must handle both.
* **Holiday calendars and DST interact.** Early closes ("half days") and sessions that change their UTC
  times on DST dates need date-specific session tables.

## Timestamps: precision and regulation

| Rule | Requirement |
|---|---|
| **MiFID II RTS 25** (EU) | Business clocks traceable to **UTC**. Maximum divergence and granularity depend on activity. High-frequency trading: 100 µs divergence, 1 µs granularity. Other electronic trading: 1 ms. Voice: 1 s |
| **US CAT / FINRA** | Clocks synchronised to NIST. Industry members within **50 ms** (100 ms for some manual events). Timestamps at the granularity the system captures, at least milliseconds |
| **FIX protocol** | `UTCTimestamp` fields such as `TransactTime` (60), `SendingTime` (52) are in UTC, with up to nanosecond precision in newer versions |
| **Exchange feeds** | Native feeds carry nanosecond timestamps (for example ITCH: nanoseconds since midnight in local exchange time). Know the epoch and zone for each feed |

## How to store time

1. **Store instants in UTC** (`TIMESTAMP WITH TIME ZONE` in Postgres, `Instant` in Java, aware `datetime`
   in Python), at the highest precision you receive. Postgres stores microseconds, so keep nanoseconds in a
   separate integer column if you need them.
2. **Store the zone separately** where local meaning matters (venue time zone ID on the MIC, user's zone).
   Don't store only an offset, because offsets can't tell you future DST behaviour.
3. **Store dates as dates.** Trade date, value date and business date are calendar dates in a specific
   market convention, not midnight timestamps.
4. **Convert at the edges** (ingestion and display), never in the middle of calculations.
5. Record the **source clock** (exchange, vendor, capture server) and its synchronisation status.

```sql
-- Postgres: venue local session → UTC for a given date
SELECT (DATE '2026-03-16' + TIME '09:30') AT TIME ZONE 'America/New_York' AS open_utc;  -- 13:30 UTC (US already on DST)
SELECT (DATE '2026-03-16' + TIME '08:00') AT TIME ZONE 'Europe/London'    AS open_utc;  -- 08:00 UTC (UK not yet on DST)
```

## Sources

[IANA tz database](https://www.iana.org/time-zones) · Unicode CLDR windowsZones · ESMA RTS 25 (Commission
Delegated Regulation (EU) 2017/574) · FINRA CAT clock synchronisation rule · FIX Trading Community ·
[London FX: value-date roll times](http://www.londonfx.co.uk/valdates.html).
