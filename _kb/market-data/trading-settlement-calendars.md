---
title: "Trading and settlement calendars"
section: market-data
group: Time
order: 22
summary: Exchange trading calendars vs payment and settlement calendars, half days and ad-hoc closures, TARGET closing days, joint calendars for currency pairs and cross-border instruments, holiday data sources, and a data model and tested Python example for combining calendars.
updated: 2026-11-29
tags: [calendars, holidays, settlement, business-days, market-data]
related: [market-data/timezones-dst, fx/fx-spot-value-dates, fx/currency-conventions, fx/fx-settlement-cls, regulatory/eu-t1-settlement]
---

Almost every date calculation in finance (settlement dates, coupon dates, fixing dates, option expiries,
price-staleness checks) needs a **holiday calendar**. The common mistake is to have *one* calendar per
country. In reality there are several kinds per country, and they differ.

## Kinds of calendar

| Calendar | Answers | Example |
|---|---|---|
| **Exchange trading** | Is the exchange open? Which hours? | NYSE, LSE, Xetra, JPX |
| **Exchange settlement / CSD** | Does the CSD settle securities that day? | DTC, Euroclear, CREST |
| **Payment system (currency)** | Can the currency be paid? | Fedwire (USD), T2 (EUR), CHAPS (GBP) |
| **Banking / public holidays** | Are banks in a city open? Drives FX, deposits, swaps | London, New York, Tokyo |
| **Fixing / benchmark** | Is the fixing published? | SOFR (US government securities market), €STR (T2 days), SONIA (London) |
| **Clearing house** | Does the CCP run margin calls? | LCH, CME Clearing, Eurex Clearing |

The **exchange can be open while settlement is closed**, and the other way round. Example: US equity markets
close on Good Friday, while Fedwire is open. The US bond market (SIFMA recommendation) often closes early or
fully on days the stock market is open.

## The euro: TARGET closing days

EUR payments follow the **T2 (TARGET) calendar**, not any country's holidays. T2 is closed on weekends and on:

* 1 January
* Good Friday and Easter Monday
* 1 May (Labour Day)
* 25 and 26 December

So 6 January, Ascension Day and national holidays are **normal EUR settlement days**, even though many
eurozone markets are closed. EUR interest-rate products and €STR use the T2 calendar.

## Half days and ad-hoc closures

* **Early closes:** US equity markets close at 13:00 ET on the day after Thanksgiving, and usually on
  Christmas Eve and 3 July (depending on the weekday). Many markets close early on 24 and 31 December.
* **Ad-hoc closures:** national days of mourning (for example the UK bank holiday for the State Funeral of
  Queen Elizabeth II on 19 September 2022, and the NYSE closure on 9 January 2025 for President Carter), storms
  and typhoons (Hong Kong's black rainstorm and typhoon signal 8 rules), and technical outages.
* **Moved holidays:** some countries announce moving or bridge holidays late in the year (for example in
  Asia and the Middle East). Lunar and Islamic holidays depend on announcements and moon sighting.

Holiday data needs a **process for late changes**, not a one-off load.

## Joint calendars

Many dates need **more than one** calendar to be open:

| Use | Calendars |
|---|---|
| FX spot EUR/JPY | T2 **and** Tokyo, plus the USD rule (see [spot value dates]({{ site.baseurl }}{% link _kb/fx/fx-spot-value-dates.md %})) |
| USD interest-rate swap | New York **and** London (for older LIBOR-style contracts) or the US government securities calendar (SOFR) |
| Cross-border bond | Issuer's payment calendar **and** the settlement currency's calendar, as written in the prospectus |
| Securities trade | Exchange trading day for the trade date, CSD and currency for the settlement date |

Contracts name the calendars explicitly (for example "TARGET and London" in ISDA definitions or a bond
prospectus). Store the **calendar set** with the instrument, not just a country.

```python
from datetime import date, timedelta

HOLIDAYS = {
    "TARGET": {date(2026, 1, 1), date(2026, 4, 3), date(2026, 4, 6), date(2026, 5, 1),
               date(2026, 12, 25), date(2026, 12, 26)},
    "TOKYO":  {date(2026, 1, 1), date(2026, 1, 2), date(2026, 1, 12), date(2026, 5, 4),
               date(2026, 5, 5), date(2026, 5, 6)},
}

def is_business_day(d, calendars):
    return d.weekday() < 5 and all(d not in HOLIDAYS[c] for c in calendars)

def add_business_days(d, n, calendars):
    while n > 0:
        d += timedelta(days=1)
        if is_business_day(d, calendars):
            n -= 1
    return d

# 1 May 2026 (Friday) is a TARGET holiday, 4-6 May are Golden Week holidays in Tokyo
assert add_business_days(date(2026, 4, 30), 1, ["TARGET"]) == date(2026, 5, 4)
assert add_business_days(date(2026, 4, 30), 1, ["TARGET", "TOKYO"]) == date(2026, 5, 7)
```

(The holiday lists above are illustrative extracts, not complete calendars.)

## Data model

```sql
CREATE TABLE calendar (
  calendar_code  text PRIMARY KEY,       -- 'TARGET', 'GBLO', 'USNY', 'XNYS', 'JPTO'
  kind           text NOT NULL,          -- exchange, settlement, payment, banking, fixing
  mic_or_city    text,
  weekend_days   int[] NOT NULL DEFAULT '{6,7}'   -- ISO weekdays; e.g. {5,6} for Fri-Sat weekends
);

CREATE TABLE calendar_holiday (
  calendar_code  text REFERENCES calendar,
  holiday_date   date,
  name           text,
  is_half_day    boolean DEFAULT false,
  close_time     time,                   -- for half days, local time
  source         text,                   -- vendor or official notice
  announced_on   date,
  PRIMARY KEY (calendar_code, holiday_date)
);
```

* Store **weekends per calendar**: several countries have Friday–Saturday weekends, and some have changed
  (the UAE moved to Saturday–Sunday in 2022).
* Keep **history**. Recalculating past settlement dates needs the calendar as it was.
* Use standard codes where you can: ISDA / FpML business centre codes (`GBLO`, `USNY`, `EUTA`, `JPTO`) and
  MICs for exchanges.

## Holiday data sources

| Source | Notes |
|---|---|
| **Copp Clark** (GoodBusinessDay) | Widely used commercial holiday data covering exchanges, settlement and currencies |
| **Swift** holiday data, and vendor calendars (Bloomberg `CDR`, LSEG) | Included with existing subscriptions |
| **Official sources** | Exchange notices, central banks and payment systems (for example the ECB for T2, the Federal Reserve for Fedwire, SIFMA for US bond market recommendations) |
| **Open source** | Python `holidays`, `exchange_calendars`, `pandas_market_calendars`. Good for prototypes, check before production use |

## Sources

[ECB: T2 operating days](https://www.ecb.europa.eu/paym/target/t2/html/index.en.html) ·
[NYSE: holidays and trading hours](https://www.nyse.com/markets/hours-calendars) ·
[SIFMA: holiday schedule recommendations](https://www.sifma.org/resources/general/holiday-schedule/) ·
[Federal Reserve: holiday schedules](https://www.frbservices.org/about/holiday-schedules) ·
[Copp Clark](https://www.coppclark.com/) · FpML business centre codes.
