---
title: "Currency conventions: day count, business days, spot lag"
section: fx
group: Conventions
order: 8
summary: Reference table per currency (money-market day count, spot lag, holiday calendar, weekend, CLS eligibility, overnight risk-free rate), plus definitions of day-count and business-day conventions and typical bond and swap conventions.
updated: 2026-11-28
tags: [fx, day-count, business-day-convention, spot-lag, calendars, conventions]
related: [market-data/risk-free-rates, fx/fx-spot-value-dates, fx/fx-tenor-structure, fx/fx-forward-points-outrights, reference-data/currencies-iso-4217, market-data/fixings-benchmarks]
---

Every currency carries a set of conventions that pricing, settlement and reference data systems need. Many of
them are market practice, not law, and differ by product (deposit, FX, bond, swap). The table gives the
**money-market and FX defaults**. Product-specific conventions are further down.

<div class="notice warn"><b>Check before use.</b> These are typical conventions as of 2026. Benchmark reforms,
holiday changes and local practice change them. Confirm against ISDA definitions, the benchmark
administrator and your counterparties before you hard-code anything.</div>

## Per-currency reference table

Spot lag is shown **against USD**. Cross pairs take the later spot date of their two currencies.

Details on each overnight rate (administrator, publication, history, links): [Risk-free rates worldwide]({{ site.baseurl }}{% link _kb/market-data/risk-free-rates.md %}).

| Currency | MM day count | Spot lag vs USD | Holiday calendar (settlement) | Weekend | CLS | Overnight RFR |
|---|---|---|---|---|---|---|
| `USD` | ACT/360 | — (T+0 for calculation) | New York (Federal Reserve) | Sat–Sun | Yes | SOFR |
| `EUR` | ACT/360 | T+2 | TARGET2 | Sat–Sun | Yes | €STR |
| `GBP` | ACT/365F | T+2 | London | Sat–Sun | Yes | SONIA |
| `JPY` | ACT/365F | T+2 | Tokyo | Sat–Sun | Yes | TONA |
| `CHF` | ACT/360 | T+2 | Zurich | Sat–Sun | Yes | SARON |
| `CAD` | ACT/365F | **T+1** | Toronto | Sat–Sun | Yes | CORRA |
| `AUD` | ACT/365F | T+2 | Sydney | Sat–Sun | Yes | AONIA |
| `NZD` | ACT/365F | T+2 | Wellington and Auckland | Sat–Sun | Yes | NZ OCR / overnight rate |
| `SEK` | ACT/360 | T+2 | Stockholm | Sat–Sun | Yes | SWESTR |
| `NOK` | ACT/360 | T+2 | Oslo | Sat–Sun | Yes | NOWA |
| `DKK` | ACT/360 | T+2 | Copenhagen | Sat–Sun | Yes | DESTR |
| `HKD` | ACT/365F | T+2 | Hong Kong | Sat–Sun | Yes | HONIA |
| `SGD` | ACT/365F | T+2 | Singapore | Sat–Sun | Yes | SORA |
| `ZAR` | ACT/365F | T+2 | Johannesburg | Sat–Sun | Yes | ZARONIA |
| `ILS` | ACT/365F | T+2 | Tel Aviv | Fri–Sat (FX settles Mon–Fri) | Yes | SHIR |
| `KRW` | ACT/365F | T+2 | Seoul | Sat–Sun | Yes | KOFR |
| `MXN` | ACT/360 | T+2 | Mexico City | Sat–Sun | Yes | TIIE de Fondeo |
| `HUF` | ACT/360 | T+2 | Budapest | Sat–Sun | Yes | HUFONIA |
| `CZK` | ACT/360 | T+2 | Prague | Sat–Sun | No | CZEONIA |
| `PLN` | ACT/365F | T+2 | Warsaw | Sat–Sun | No | (reform in progress) |
| `TRY` | ACT/360 | **T+1** | Istanbul | Sat–Sun | No | TLREF |
| `RUB` | ACT/365F | **T+1** | Moscow | Sat–Sun | No | RUONIA |
| `CNY` / `CNH` | ACT/360 | T+2 | Beijing (CNY) / Hong Kong + Beijing (CNH) | Sat–Sun (with weekend working days in China) | No | (onshore: SHIBOR / repo rates) |
| `INR` | ACT/365F | T+2 | Mumbai | Sat–Sun | No | MIBOR (overnight) |
| `BRL` | **BUS/252** | T+2 | São Paulo (B3) | Sat–Sun | No | CDI |
| `PHP` | ACT/360 | **T+1** | Manila | Sat–Sun | No | — |
| `KZT` | ACT/365F | **T+1** | Almaty | Sat–Sun | No | TONIA |
| `UAH` | ACT/365F | T+0 for calculation | Kyiv | Sat–Sun | No | UONIA |
| `SAR` | ACT/360 | T+2 | Riyadh | Fri–Sat | No | SAIBOR (term) |
| `AED` | ACT/360 | T+2 | Dubai / Abu Dhabi | Sat–Sun (since 2022) | No | EIBOR (term) |

**CLS** settles 18 currencies payment-versus-payment: AUD, CAD, CHF, DKK, EUR, GBP, HKD, HUF, ILS, JPY, KRW,
MXN, NOK, NZD, SEK, SGD, USD, ZAR.

<div class="notice info"><b>Spot lag exceptions recap</b> (from <a href="http://www.londonfx.co.uk/valdates.html">London FX</a>):
CAD, TRY, RUB, PHP and KZT are T+1 against USD. USD and UAH count as T+0. A USD or ILS holiday on T+1 does not
push a T+2 spot, except for ARS, CLP and MXN. Standard tenors never fall on a USD holiday, except EUR/RSD. See
<a href="{{ site.baseurl }}{% link _kb/fx/fx-spot-value-dates.md %}">Spot lag and value dates</a>.</div>

## Day-count conventions

| Convention | Year fraction | Used for |
|---|---|---|
| **ACT/360** | Actual days ÷ 360 | Money markets in USD, EUR, CHF, SEK, NOK, DKK, MXN, CNY. Floating legs (SOFR, €STR) |
| **ACT/365F** (fixed) | Actual days ÷ 365, even in leap years | Money markets in GBP, JPY, AUD, NZD, CAD, HKD, SGD, ZAR, INR, KRW, ILS. GBP swaps. JGBs |
| **ACT/ACT ICMA** | Actual days ÷ (days in coupon period × coupons per year) | Government bonds: US Treasuries (semi-annual), Gilts, Bunds, OATs, BTPs (annual or semi-annual) |
| **ACT/ACT ISDA** | Days in a leap year ÷ 366 + days in a non-leap year ÷ 365 | Some swaps and legacy contracts |
| **30/360** (bond basis, 30U/360) | ((Y2−Y1)×360 + (M2−M1)×30 + (D2−D1)) ÷ 360, with US day-31 rules | US corporate and agency bonds, USD fixed swap legs (legacy LIBOR) |
| **30E/360** (Eurobond basis) | As 30/360, but day 31 is always treated as 30 | Eurobonds, EUR fixed swap legs |
| **ACT/365L** | ACT/365, or 366 if the period contains 29 February | Some sterling and Eurobond contracts |
| **BUS/252** | Business days ÷ 252 | Brazil (DI, CDI, NTN bonds) |

## Business-day conventions

When a calculated date falls on a non-business day:

| Convention | Rule | Typical use |
|---|---|---|
| **Following** | Move to the next business day | Day and week tenors, many coupon dates |
| **Modified following** | Next business day, unless that is in the next month; then the previous business day | FX forwards (month and year tenors), deposits, swaps. The market default |
| **Preceding** | Move to the previous business day | Rare (some fixing dates) |
| **Modified preceding** | Previous business day, unless that is in the previous month; then the next | Rare |
| **Unadjusted** | Leave the date as it is (accrual), and pay on the next business day | Bond coupon accrual (many government bonds) |
| **End-of-month (end-to-end)** | If the start date is the last business day of a month, the end date is the last business day of its month | FX forwards, deposits, swaps, bonds with month-end coupons |
| **IMM** | Third Wednesday of March, June, September, December | Futures, IMM-dated swaps and FX |

Holidays are always taken from the **joint calendar** of every relevant currency (for FX: both currencies,
plus USD rules for standard tenors).

## Typical product conventions

| Product | Day count / frequency | Business day | Notes |
|---|---|---|---|
| USD SOFR OIS swap | ACT/360 annual on both legs | Modified following | 2-day payment lag |
| EUR €STR OIS swap | ACT/360 annual on both legs | Modified following, TARGET2 | |
| EUR fixed vs EURIBOR 6M swap | Fixed 30E/360 annual · floating ACT/360 semi-annual | Modified following | |
| GBP SONIA OIS swap | ACT/365F annual on both legs | Modified following, London | |
| JPY TONA OIS swap | ACT/365F annual | Modified following, Tokyo | |
| US Treasury note / bond | ACT/ACT ICMA, semi-annual | Following (payment) | T+1 settlement |
| Gilt | ACT/ACT ICMA, semi-annual | Following | T+1 settlement |
| Bund | ACT/ACT ICMA, annual | Following | T+2 settlement |
| US corporate bond | 30/360, semi-annual | Following | T+1 settlement (since May 2024) |
| Eurobond | 30E/360 or ACT/ACT, annual | Following | T+2 |
| FX forward | Points from deposit or OIS rates in each currency's MM basis | Modified following + end-to-end | |

## Modelling conventions

* Store conventions as **reference data**, not code: `currency_convention` (MM day count, spot lag, calendar
  IDs, weekend days, RFR, CLS flag) and `product_convention` (day count, frequency, business-day rule,
  calendars, payment lag, settlement lag), both effective-dated.
* Keep **calendars** in their own table per centre (TARGET2, New York, London …), with a source and update
  process (at least annually, plus ad-hoc holidays such as coronations, funerals and elections).
* Use the **ISDA / FpML names** for day counts (`ACT/360`, `ACT/365.FIXED`, `ACT/ACT.ICMA`, `30/360`,
  `30E/360`, `BUS/252`) and business-day conventions (`FOLLOWING`, `MODFOLLOWING`, `PRECEDING`, `NONE`) so
  that mappings to trade messages are one-to-one.

## Sources

ISDA 2006 Definitions and ISDA 2021 Interest Rate Derivatives Definitions · FpML coding schemes
(day count, business-day convention) · [London FX: value dates](http://www.londonfx.co.uk/valdates.html) ·
CLS Group currency list · benchmark administrators (New York Fed, ECB, Bank of England, BoJ, SIX …) ·
OpenGamma "Interest rate instruments and market conventions guide".
