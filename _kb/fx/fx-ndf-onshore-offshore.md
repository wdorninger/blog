---
title: "NDFs, deliverable vs non-deliverable, onshore vs offshore currencies"
section: fx
group: Products
order: 30
summary: How non-deliverable forwards work (fixing date, fixing source, cash settlement), which currencies trade as NDFs, and onshore vs offshore markets such as CNY/CNH, INR, KRW, TWD and BRL.
updated: 2026-11-28
tags: [fx, ndf, cnh, onshore, offshore, fixings, emerging-markets]
related: [fx/fx-forwards-swaps, fx/fx-spot-value-dates, market-data/fixings-benchmarks, reference-data/currencies-iso-4217, fx/fx-pegs-regimes-currency-events]
---

## Deliverable vs non-deliverable

| | Deliverable forward | Non-deliverable forward (NDF) |
|---|---|---|
| Settlement | Both currencies are paid in full | Only the **difference** is paid, in a convertible currency (almost always USD) |
| Rate used | The agreed forward rate | Agreed rate vs an official **fixing** on the fixing date |
| Why | Freely convertible currency | Capital controls: offshore parties can't hold or deliver the currency |
| Example | `EUR/USD` 3M outright | `USD/KRW` 1M NDF |

Settlement amount (USD-settled NDF on `USD/XXX`):
`Notional_USD × (Fixing − NDF rate) / Fixing`, paid by one counterparty to the other.

## NDF dates

* The **fixing date** is calculated **backwards from the value date** using the spot rules of the pair. For a
  T+2 currency the fixing is two business days before value. For a T+1 currency (PHP, KZT) it is one.
  ([London FX: value dates](http://www.londonfx.co.uk/valdates.html))
* The most common interbank NDF tenor is **1M**. EMTA / ISDA templates define the standard tenors, holiday
  treatment and **disruption fallbacks** (what happens if the fixing is not published).
* Store per NDF currency: **fixing source**, fixing time and time zone, fixing calendar, settlement currency,
  and the date-adjustment rules.

## Common NDF currencies and fixings

| Currency | Typical fixing source | Notes |
|---|---|---|
| `KRW` | KFTC18 (Seoul Money Brokerage) | Onshore market hours extended in 2024 (to 02:00 KST); offshore access liberalised |
| `TWD` | TAIFX1 (Taipei Forex) | |
| `INR` | FBIL reference rate (formerly RBI) | Onshore deliverable for residents. Offshore NDF in Singapore, Dubai, London and GIFT City |
| `IDR` | JISDOR (Bank Indonesia) | |
| `PHP` | BAP / PDS reference rate | T+1 |
| `MYR` | Kuala Lumpur reference rate | Offshore NDF trading is discouraged by Bank Negara Malaysia |
| `BRL` | PTAX (Banco Central do Brasil) | |
| `CLP` | Dólar Observado (Banco Central de Chile) | |
| `COP` | TRM (Superintendencia Financiera) | |
| `PEN` | Official fixing (SBS) | |
| `KZT` | KASE | T+1 |
| `EGP`, `NGN`, `ARS` | Central bank or exchange fixings | Volatile regimes. Check current EMTA templates |
| `CNY` | SAEC / CFETS fixing | Mostly replaced by deliverable offshore CNH |

<div class="notice warn"><b>Check fixing codes against the current EMTA/ISDA templates.</b> Fixing sources and
page codes change (for example when central banks change methodology, or after market disruptions). Treat
this table as a starting point, not a golden source.</div>

## Onshore vs offshore

Several currencies have **two markets with different rates**: the onshore market (under local rules) and an
offshore market (outside the jurisdiction).

| Currency | Onshore | Offshore | Reference data impact |
|---|---|---|---|
| Chinese renminbi | **CNY**: Shanghai CFETS, daily central parity, trading band | **CNH**: deliverable offshore renminbi (Hong Kong, since 2010), freely traded | Two rate series and two curves for one ISO currency (`CNY`). Model `CNH` as a separate market currency mapped to ISO `CNY` |
| Indian rupee | Deliverable onshore (RBI rules) | NDF | Separate onshore forward and NDF curves |
| Korean won | Onshore deliverable | NDF (KFTC18) | Onshore/offshore basis |
| Taiwan dollar | Onshore | NDF | |
| Brazilian real | Onshore (cupom cambial) | NDF (PTAX) | |
| Russian rouble | Onshore MOEX | Offshore (sanctions-affected) | Sanctions screening on instruments and counterparties |

* Onshore and offshore rates can diverge a lot in stress. Never substitute one for the other in valuations
  without flagging it.
* Settlement currency, holiday calendars (for example Hong Kong for CNH vs mainland China for CNY) and
  conventions differ between the two.

## Sources

[London FX: value dates and NDFs](http://www.londonfx.co.uk/valdates.html) · EMTA NDF templates (emta.org) ·
ISDA 1998 FX and Currency Option Definitions, Annex A (rate source definitions) · central bank websites ·
BIS papers on offshore currency markets.
