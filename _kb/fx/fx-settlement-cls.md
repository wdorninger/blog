---
title: "FX settlement, CLS and SSIs"
section: fx
group: Lifecycle
order: 55
summary: How FX trades settle covering settlement (Herstatt) risk, CLS payment-versus-payment for 18 currencies and its daily timeline, CLSNet bilateral netting for 120+ currencies, standard settlement instructions, confirmations (MT300, MT304, ISO 20022), payment cut-offs, and the reference data each step needs.
updated: 2026-11-29
tags: [fx, settlement, cls, pvp, ssi, swift, confirmations]
related: [fx/fx-contract-lifecycle, fx/fx-spot-value-dates, fx/fx-currency-pair-reference-data, market-data/trading-settlement-calendars, regulatory/eu-t1-settlement]
---

An FX trade settles by **two payments** in two currencies, usually through two different payment systems in
two time zones. Until both have happened, one side can have paid without having been paid.

## Settlement risk

**Settlement risk** (or *Herstatt risk*) is the risk of paying away one currency and not receiving the other.
It is named after Bankhaus Herstatt, which was closed by German regulators on 26 June 1974 after it had
received Deutsche Mark payments but before it paid the US dollars due in New York. Supervisors (BIS / CPMI,
the FX Global Code) expect firms to reduce it by **payment-versus-payment (PvP)** settlement or netting
wherever possible.

## CLS: payment versus payment

**CLS Bank International** (operating since 2002, owned by its member banks, supervised by the Federal
Reserve) settles both legs of an FX trade **simultaneously** across its accounts at the issuing central banks.
If one side's funding is missing, neither leg settles.

### Eligible currencies (18)

| | | | | | |
|---|---|---|---|---|---|
| AUD | CAD | CHF | DKK | EUR | GBP |
| HKD | HUF | ILS | JPY | KRW | MXN |
| NOK | NZD | SEK | SGD | USD | ZAR |

Both currencies of the trade must be on the list. EUR/PLN, USD/CNH, USD/TRY and all NDF currencies settle
outside CLSSettlement.

### How it works

* **Members** (settlement members) hold accounts at CLS. Other banks, funds and corporates use CLS as
  **third parties** through a member.
* Both counterparties submit the trade, and CLS **matches** the instructions.
* Each member pays in only its **net** position per currency (multilateral netting of funding). This
  typically cuts the liquidity needed by more than 95% while each trade still settles gross on CLS's books.
* Settlement happens in one daily cycle in the CET morning, when the RTGS systems of all 18 currencies are
  open at the same time.

### Daily timeline (CET, simplified)

| Time (CET) | Event |
|---|---|
| 00:00 | Deadline for instructions for that value date. CLS issues the **initial pay-in schedule** (IPIS) |
| 07:00 | Settlement window opens. Trades settle as funding arrives |
| 09:00 | Target for completing settlement |
| 10:00 | Pay-in target for early-closing (Asia-Pacific) currencies |
| 12:00 | Pay-in target for late-closing currencies. Pay-outs complete |

The exact times are in CLS's operational documentation and have changed over time, for example with the
US move to T+1 securities settlement in 2024. Check the current CLS timeline before building cut-offs on it.

### Related CLS services

* **CLSNet**: a bilateral **netting calculation** service for FX trades in **more than 120 currencies**,
  including those not settled in CLS (for example CNH, THB, PLN, CZK, TRY). It calculates and agrees the net,
  but the payment still settles outside CLS.
* **CLSClearedFX** (settlement of cleared FX for CCPs) and settlement of cross-currency swap payments.

## Outside CLS

| Route | When |
|---|---|
| Gross bilateral payments | Default for non-CLS currencies and counterparties outside CLS. Full settlement risk |
| Bilateral netting | Under an ISDA or IFEMA netting agreement. Agreed by phone or CLSNet / platform |
| On-us settlement | Both accounts at the same bank (custodian or correspondent) |
| Local PvP systems | Some markets run their own PvP links between RTGS systems (for example in Hong Kong) |
| NDFs | Only the net difference in the settlement currency (usually USD) is paid |

## Standard settlement instructions (SSIs)

An SSI tells the counterparty where to pay each currency: the **beneficiary institution**, its
**correspondent / nostro agent** (by BIC), and the account, per currency and often per product.

* Store SSIs **per counterparty (LEI), currency, product and settlement method**, with an effective date.
* Source them from SSI utilities (for example Swift SSI and DTCC ALERT) or from authenticated
  counterparty messages. **Never** accept SSI changes by email alone. SSI fraud is a common attack.
* Keep your own nostro list per currency (BIC, account, cut-off time).

## Confirmations and messages

| Message | Use |
|---|---|
| **MT300** | FX confirmation between banks (spot, forward, swap legs, NDF) |
| **MT304** | Advice or instruction of a third-party deal, used by fund managers and their custodians |
| **MT305 / MT306** | FX option confirmations |
| **MT202 / pacs.009** | Bank-to-bank payment of the settlement amount |
| **MT210 / camt.057** | Notice to receive, so the nostro agent expects the funds |
| **ISO 20022 FX** (`fxtr` messages) | Trade capture and confirmation messages in ISO 20022 |

Cross-border payments moved from MT to **ISO 20022** (CBPR+) in November 2025. The confirmation messages are
migrating more slowly. Many platforms (FXall, 360T, Bloomberg, MarkitSERV) confirm electronically instead.

## Payment cut-offs

Settlement happens only on days and at times the payment systems are open. Examples:

| Currency | System | Typical close (local time) |
|---|---|---|
| USD | Fedwire Funds | 19:00 ET (customer transfers close earlier) |
| EUR | T2 (TARGET) | 18:00 CET |
| GBP | CHAPS | 18:00 London (moving later under the RTGS renewal) |
| JPY | BOJ-NET | core hours end in the late afternoon Tokyo time, with extended evening hours |

Banks set **internal cut-offs** before these, and correspondents set their own. A trade executed after the
cut-off for its value date cannot settle that day, which is why same-day (T+0) FX in Asian currencies is
limited.

## Reference data checklist

1. Currency: CLS-eligible flag, payment system, cut-off times, settlement calendar.
2. Counterparty: LEI, BIC, CLS membership (member, third party, none), netting agreement flag.
3. SSIs per counterparty / currency / product, effective-dated, with source and approval.
4. Own nostros per currency.
5. Settlement method per trade: CLS, net, gross, NDF cash.

## Sources

[CLS: CLSSettlement](https://www.cls-group.com/products/settlement/clssettlement/) and
[eligible currencies](https://www.cls-group.com/products/settlement/clssettlement/currencies/) ·
[CLS: CLSNet](https://www.cls-group.com/products/processing/clsnet/) ·
[BIS / CPMI: FX settlement risk](https://www.bis.org/cpmi/publ/d199.htm) ·
[Global Foreign Exchange Committee: FX Global Code](https://www.globalfxc.org/fx_global_code.htm) ·
Swift MT category 3 and ISO 20022 documentation.
