---
title: "Currency pegs, regimes and currency events"
section: fx
group: Currencies
order: 35
summary: Exchange-rate regimes (free float to currency board), the major pegs and their rates (HKD band, Gulf pegs, DKK in ERM II, CFA francs), managed currencies such as CNY, and currency events (euro adoptions, redenominations, new ISO codes), with what each one does to reference and market data.
updated: 2026-11-29
tags: [fx, pegs, currency-board, redenomination, euro-adoption, iso-4217]
related: [reference-data/currencies-iso-4217, fx/fx-ndf-onshore-offshore, fx/fx-currency-pair-reference-data, fx/currency-conventions]
---

Not every currency floats. Pegs, bands and capital controls change how a currency trades, which rates are
meaningful, and what happens when a regime breaks. Currencies also **disappear, get new codes or lose zeros**,
and each event needs a planned change in reference data.

## Regimes

The IMF classifies every country's regime each year in its **Annual Report on Exchange Arrangements and
Exchange Restrictions (AREAER)**. The main types:

| Regime | Meaning | Examples |
|---|---|---|
| Free floating | Market-determined, intervention rare | USD, EUR, JPY, GBP |
| Floating | Market-determined with some intervention | many EM currencies |
| Crawling peg / band | Pegged rate adjusted in steps | |
| Managed / stabilised | Central bank guides the rate (often against a fixing) | CNY, VND |
| Conventional peg | Fixed rate against an anchor, held by intervention | SAR, AED, QAR, OMR, BHD, JOD, DKK |
| Currency board | Fixed rate backed by law and full reserve cover | HKD, BAM |
| No separate legal tender | Uses another country's currency | Ecuador, El Salvador, Panama (USD), Montenegro, Kosovo (EUR) |

## Major pegs

| Currency | Anchor | Rate | Notes |
|---|---|---|---|
| **HKD** | USD | band **7.75 – 7.85** HKD per USD | Linked Exchange Rate System since 1983, convertibility band since 2005. HKMA intervenes at the edges |
| **SAR** | USD | 3.75 | |
| **AED** | USD | 3.6725 | |
| **QAR** | USD | 3.64 | |
| **OMR** | USD | 0.3845 OMR per USD | |
| **BHD** | USD | 0.376 BHD per USD | |
| **JOD** | USD | 0.709 JOD per USD | |
| **KWD** | basket | undisclosed basket | Pegged to a basket since 2007 |
| **DKK** | EUR | central rate **7.46038** in ERM II, ±2.25% band | Danmarks Nationalbank holds it much tighter in practice |
| **XOF / XAF** | EUR | **655.957** per EUR | CFA francs (West and Central Africa), guaranteed by France |
| **BAM** | EUR | 1.95583 per EUR | Bosnian currency board (the rate of the old Deutsche Mark) |
| **CNY** | managed | daily band ±2% around the PBOC **central parity** (CFETS fixing, 09:15 Beijing) | Offshore **CNH** trades freely in Hong Kong. Two pairs, two rates |

<div class="notice info"><b>Pegged ≠ constant in data.</b> Pegged currencies still have bid/ask spreads and
forward points (driven by the interest-rate differential), and pegs can break (CHF floor in January 2015,
GBP in ERM 1992, ARS, EGP, NGN and others). Validation rules that flag "big moves" need per-currency
thresholds, and a pegged currency moving is an event in itself.</div>

## Currency events

| Date | Event | Code change | Conversion |
|---|---|---|---|
| 1 Jan 2026 | **Bulgaria adopts the euro** | BGN → EUR | 1.95583 BGN = 1 EUR |
| 25 Jun 2024 | Zimbabwe introduces ZiG (Zimbabwe Gold) | ZWL → **ZWG** (924) | New currency, ZWL withdrawn 31 Aug 2024 |
| 1 Jan 2023 | **Croatia adopts the euro** | HRK → EUR | 7.53450 HRK = 1 EUR |
| 1 Apr 2022 | Sierra Leone redenominates | SLL → **SLE** (925) | 1,000 SLL = 1 SLE |
| 1 Oct 2021 | Venezuela redenominates (bolívar digital) | VES → **VED** (926) | 1,000,000 : 1 |
| 2018 | Mauritania redenominates | MRO → **MRU** | 10 : 1 |
| 2018 | São Tomé and Príncipe redenominates | STD → **STN** | 1,000 : 1 |
| 2016 | Belarus redenominates | BYR → **BYN** | 10,000 : 1 |
| 2005 | Turkey redenominates | TRL → **TRY** | 1,000,000 : 1 |

ISO 4217 changes are announced as **amendments** by the maintenance agency (SIX). The numeric code also
changes when the alphabetic code does. The Venezuelan case is messy: ISO introduced VED for the
redenomination while VES remained listed. Check the current list.

## What an event does to your data

1. **Currency master:** add the new code and keep the old one with an end date. Never reuse or overwrite.
2. **Currency pairs:** close old pairs (`USDHRK`), open new ones. For euro adoptions the pair simply ends.
3. **Rates and prices:** historical series stop. Divide old prices by the conversion factor when building a
   continuous series, and flag the break.
4. **Positions and balances:** convert at the official rate on the effective date, with the rounding rules set
   by law (euro conversion rates have six significant figures and must not be rounded or inverted).
5. **Instruments:** bonds and shares may be **redenominated** (nominal and currency change). Some issuers get
   new ISINs. Index providers rebase.
6. **Calendars, conventions and payment routes:** a euro adopter's settlements move to T2. Its holiday
   calendar no longer drives EUR settlement.
7. **Downstream mappings:** country → currency mapping (BG → EUR from 2026) and any hard-coded lists.

## Sources

[IMF: AREAER](https://www.elibrary-areaer.imf.org/) ·
[HKMA: Linked Exchange Rate System](https://www.hkma.gov.hk/eng/key-functions/money/linked-exchange-rate-system/) ·
[Danmarks Nationalbank](https://www.nationalbanken.dk/en) (fixed exchange rate policy) ·
[ECB: Bulgaria changeover](https://www.ecb.europa.eu/euro/changeover/bulgaria/html/index.en.html) ·
[ECB: Croatia changeover](https://www.ecb.europa.eu/euro/changeover/croatia/html/index.en.html) ·
[SIX: ISO 4217 amendments](https://www.six-group.com/en/products-services/financial-information/data-standards.html) ·
[CFETS: RMB central parity](https://www.chinamoney.com.cn/english/).
