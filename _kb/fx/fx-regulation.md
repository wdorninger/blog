---
title: "FX regulation for reference data"
section: fx
group: Market
order: 4
summary: Where FX spot ends and regulated derivatives begin (MiFID II spot definition and the means-of-payment exclusion), EMIR and CFTC treatment of FX forwards, swaps, NDFs and options (reporting, clearing, margin), benchmark rules, the FX Global Code, and the reference data flags these rules need.
updated: 2026-11-29
tags: [fx, regulation, mifid-ii, emir, cftc, umr, reporting]
related: [regulatory/mifir-emir-reference-data, fx/fx-market-structure, fx/fx-ndf-onshore-offshore, fx/fx-settlement-cls, instrument-identifiers/derivative-identifiers]
---

FX spot is largely unregulated as a product, while FX forwards, swaps, NDFs and options are derivatives under
most regimes. The line between the two, and the exemptions for physically settled FX, decide which trades a
firm must report, clear and margin. That makes the classification a **reference data question**.

## When is FX "spot"? (EU, MiFID II)

Commission Delegated Regulation (EU) **2017/565, Article 10** defines a spot FX contract as one settled:

* within **T+2** for a pair of **major currencies** (or where at least one currency is a major currency);
* otherwise within the **standard delivery period** for the pair (for example T+1 for USD/CAD, longer for
  some currencies);
* or, where the FX is bought to pay for a **securities** purchase, within the securities' settlement period
  (up to 5 trading days).

Anything settling later is an **FX forward**, which is a financial instrument (a derivative) under MiFID II.

* **Means-of-payment exclusion:** physically settled FX forwards entered into to pay for **identifiable goods,
  services or direct investment** are not financial instruments (Article 10(2) of the same regulation).
  Corporate hedging of trade flows is often outside MiFID.
* The UK onshored the same definitions.

## Treatment by product and regime

| Product | EU / UK EMIR reporting | Clearing obligation | Uncleared margin (UMR) | US (CFTC) |
|---|---|---|---|---|
| **Spot** | No | No | No | Not a swap |
| **Deliverable forward / FX swap** | **Yes** | No | **No initial margin**. EU: variation margin only between institutions (banks and investment firms) | Excluded from the swap definition by the US Treasury (2012), but **reporting and business conduct rules still apply** |
| **NDF** | Yes | No (EU proposals not adopted) | IM and VM apply | A **swap**: reported, margined, can be traded on SEFs |
| **FX option** | Yes | No | IM and VM apply | A swap |
| **Cross-currency swap** | Yes | No | IM on the interest part; principal exchanges exempt | A swap |

The EU EMIR Refit (2024) report requires the **UPI**, **UTI**, and FX-specific fields (exchange rate, delivery
type, the two notional currencies).

## Benchmarks and conduct

* **Benchmarks:** WM/R and other FX benchmarks are administered under the **UK and EU Benchmarks
  Regulations**. EU users can use non-EU benchmarks only under the third-country regime (equivalence,
  recognition or endorsement). Check the current regime and transition dates.
* **FX Global Code:** voluntary, but expected by supervisors (for example in the UK under the Senior Managers
  and Certification Regime). Covers last look, pre-hedging, information sharing and settlement.
* **Market abuse:** FX spot is not a MAR financial instrument, but FX derivatives are, and conduct in spot is
  supervised through codes and firm-level rules (the FX benchmark fines of 2014–2015 were imposed under
  conduct rules).

## Reference data flags

| Flag | Drives |
|---|---|
| Product type (spot, forward, swap, NDF, option, CCS) | Reporting and margin |
| Standard delivery period per currency pair | Spot vs forward classification |
| Purpose (means of payment, securities settlement) | MiFID exclusion |
| Deliverable / non-deliverable per pair | NDF treatment |
| Counterparty classification (FC, NFC+, NFC−, third-country entity), LEI | EMIR reporting and margin obligations |
| UPI and UTI | Reporting |
| CLS / PvP settlement flag | Settlement risk management (see [FX settlement]({{ site.baseurl }}{% link _kb/fx/fx-settlement-cls.md %})) |

## Sources

[Delegated Regulation (EU) 2017/565 (MiFID II organisational requirements, Article 10)](https://eur-lex.europa.eu/eli/reg_del/2017/565/oj/eng) ·
[ESMA: EMIR reporting](https://www.esma.europa.eu/data-reporting/emir-reporting) ·
US Treasury determination on FX swaps and forwards (November 2012) ·
BCBS–IOSCO *Margin requirements for non-centrally cleared derivatives* ·
[FX Global Code](https://www.globalfxc.org/fx_global_code.htm).
