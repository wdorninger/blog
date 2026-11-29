---
title: "Currencies and currency codes (ISO 4217)"
section: reference-data
group: Code lists
order: 3
summary: ISO 4217 alphabetic and numeric codes, minor units, funds and precious-metal codes, recent redenominations, non-ISO market codes such as CNH, and where to get the official list.
updated: 2026-11-28
tags: [iso-4217, currencies, code-lists, fx]
related: [fx/currency-conventions, reference-data/countries-iso-3166, fx/fx-quoting-conventions, fx/fx-ndf-onshore-offshore, fx/fx-pegs-regimes-currency-events]
---

## ISO 4217 at a glance

| Element | Description | Example |
|---|---|---|
| Alphabetic code | 3 letters. Usually the ISO 3166 alpha-2 country code + the first letter of the currency name | `USD`, `GBP`, `JPY`, `CHF` |
| Numeric code | 3 digits. Usually equal to the country's ISO 3166 numeric code | `840`, `826`, `392`, `756` |
| Minor unit | Number of decimals for **amounts**, not for exchange rates | `JPY` 0, `USD` 2, `BHD`/`KWD`/`OMR`/`JOD`/`TND`/`LYD`/`IQD` 3, `CLF` 4 |
| Entity | Countries using the currency (one currency, many entities: `EUR`, `XOF`, `XCD`) | |

**Official list and maintenance agency:** **SIX Financial Information** maintains ISO 4217 and publishes the
lists free as XML and XLS: [List one (current)](https://www.six-group.com/en/products-services/financial-information/data-standards.html),
list two (funds codes) and list three (historic denominations). Amendments are published as numbered notes.

## Special codes

| Code | Meaning |
|---|---|
| `XAU`, `XAG`, `XPT`, `XPD` | Gold, silver, platinum, palladium (troy ounce). No minor unit. Traded like currencies (`XAU/USD`) |
| `XDR` | IMF Special Drawing Right |
| `XOF`, `XAF`, `XPF`, `XCD` | CFA franc BCEAO, CFA franc BEAC, CFP franc, East Caribbean dollar: shared regional currencies |
| `XTS` | Reserved for testing |
| `XXX` | No currency involved |
| `XBA`–`XBD`, `XSU`, `XUA` | Bond market units and other units of account |
| **Funds codes** (`BOV`, `CLF`, `COU`, `MXV`, `UYI`, `CHE`, `CHW`, `USN`) | Indexed or settlement units. `CLF` = Chilean Unidad de Fomento, `USN` = US dollar next day |

## Codes that are not ISO but appear in market data

| Code | Meaning | Note |
|---|---|---|
| `CNH` | Offshore Chinese renminbi (Hong Kong) | The ISO code is `CNY`. `CNH` is a market convention for the offshore deliverable market. See [Onshore and offshore currencies]({{ site.baseurl }}{% link _kb/fx/fx-ndf-onshore-offshore.md %}) |
| `CNT` | Offshore renminbi in Taiwan (some platforms) | Non-standard |
| `GBX` / `GBp` | Pence sterling | Prices of UK shares are often quoted in **pence**. Divide by 100 to get `GBP`. Same idea for `ZAc` (cents, Johannesburg) and `ILA` (agorot, Tel Aviv) |
| `USX`, `EUX` | Cents (some vendors) | Vendor specific |

<div class="notice warn"><b>Price currency ≠ settlement currency.</b> An LSE share priced in <code>GBX</code>
settles in <code>GBP</code>. Store the quote unit / multiplier explicitly instead of guessing from the
code.</div>

## Recent changes (keep your table effective-dated)

| Change | Date |
|---|---|
| `BGN` → `EUR` (Bulgaria joins the euro area, fixed rate EUR 1 = BGN 1.95583) | 1 January 2026 |
| `HRK` → `EUR` (Croatia) | 1 January 2023 |
| `ZWL` → `ZWG` (Zimbabwe Gold) | 2024 |
| `SLL` → `SLE` (Sierra Leone redenomination) | 2022 |
| `VES` (2018), then `VED` digital bolívar (2021); `VEF` withdrawn | Venezuela |
| `CUC` withdrawn (Cuba currency unification) | 2021 |
| `MRO` → `MRU`, `STD` → `STN` (redenominations) | 2018 |
| `BYR` → `BYN` (Belarus) | 2016 |

A redenomination usually means a **new code and a conversion factor**, for example 1 `SLE` = 1,000 `SLL`.
Historic prices and amounts must keep the old code.

## Using currency data

* Store **ISO alpha code** as the key, plus numeric code, minor units, name and validity dates.
* Keep **minor units** separate from **rate precision**: `JPY` amounts have 0 decimals, but `EUR/JPY` rates
  have 2 or 3. FX quote precision is a property of the currency **pair**. See
  [FX quoting conventions]({{ site.baseurl }}{% link _kb/fx/fx-quoting-conventions.md %}).
* Link currencies to **settlement calendars** (holidays per currency), not just per country. Shared currencies
  (EUR) use **TARGET2** days for settlement.
* London FX keeps a readable [currency code list](http://www.londonfx.co.uk/ccylist.html) with decimals, and
  points out common naming mistakes (for example "British Pound" instead of "Pound Sterling").

## Sources

[SIX ISO 4217 lists](https://www.six-group.com/en/products-services/financial-information/data-standards.html) ·
ISO 4217:2015 · [London FX currency codes](http://www.londonfx.co.uk/ccylist.html) · ECB TARGET2 calendar.
