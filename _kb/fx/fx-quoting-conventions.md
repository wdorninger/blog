---
title: "FX quoting conventions"
section: fx
group: Conventions
order: 5
summary: Currency pair order (CCY1/CCY2 precedence), base vs terms, big figures and pips, decimal places, half pips, amounts in CCY1, triangulation of cross rates, market nicknames and electronic trading venues.
updated: 2026-11-28
tags: [fx, quoting, currency-pairs, pips, cross-rates]
related: [fx/fx-spot-value-dates, fx/fx-forwards-swaps, reference-data/currencies-iso-4217, fx/fx-currency-pair-reference-data, fx/fx-market-structure]
---

Based on London FX's [currency precedence](http://www.londonfx.co.uk/quoting.html),
[spot trading](http://www.londonfx.co.uk/trading.html) and [pricing](http://www.londonfx.co.uk/pricing.html)
pages, with reference-data notes.

## Pair order: CCY1/CCY2

A rate `CCY1/CCY2 = X` means **1 unit of CCY1 = X units of CCY2**. CCY1 is also called the *base* currency
and CCY2 the *terms* (or quote) currency.

No body sets the order. It is market convention:

1. These currencies are **always CCY1**, in this order of priority:
   **EUR › GBP › AUD › NZD** (› FJD, TOP, WST, PGK, BWP, SBD) **› USD**.
   So: `EUR/GBP`, `GBP/AUD`, `AUD/USD`, `EUR/USD`, `NZD/USD`.
2. Otherwise **USD is CCY1** (`USD/JPY`, `USD/CHF`, `USD/CAD`).
3. Between two other currencies, the **more valuable one is CCY1**, so the rate is above 1 (`CHF/JPY`, `SGD/JPY`).
4. A few pairs quote below 1 because of the value of the currency, for example `USD/KWD` and `USD/BHD`.

<div class="notice info"><b>History:</b> before 1999, GBP was always CCY1. When the euro launched, both
<code>EUR/GBP</code> and <code>GBP/EUR</code> were offered on the brokers and the market settled on
<code>EUR/GBP</code>. Local corporate practice can differ (Swiss corporates may ask for <code>JPY/CHF</code>),
but systems should store the market convention and invert for display.</div>

<div class="notice warn"><b>"Base currency" is ambiguous.</b> It means CCY1 of a pair, but also a firm's
accounting currency. Use explicit field names: <code>ccy1</code>, <code>ccy2</code>,
<code>reporting_ccy</code>.</div>

## Big figure, pips and precision

* Prices are quoted to **4–6 significant figures**, with an even number of decimals: `EUR/USD 1.0345`,
  `USD/JPY 151.23`.
* The leading part (`1.03`) is the **big figure**, and the last two digits are the **pips** (`45`). Traders
  quote "45–47".
* **Fractional pips:** an extra digit (for example the 5th decimal on `EUR/GBP`, originally only 0 or 5) is
  added on top of the standard precision.
* Exceptions: most `CZK` pairs use 3 decimals. `USD/BHD`, `USD/KWD` and `USD/OMR` use 5. Pairs between 10–100
  or 1,000–10,000 (`USD/MXN`, `USD/KRW`) may use 6 significant figures.
* **Rate precision ≠ amount precision.** `JPY` amounts have 0 decimals (ISO 4217 minor unit) but `EUR/JPY`
  rates have 2–3.

Reference data per pair: `ccy1`, `ccy2`, pip size, display decimals, fractional-pip digits, points scale for
forwards, spot lag, and deliverable vs NDF.

## Amounts and direction

* Interbank trades are always in **CCY1 amounts**. Customers can deal in CCY2, in which case
  `CCY1 = CCY2 amount ÷ rate`.
* "Buying `USD/JPY`" means buying USD (CCY1) and selling JPY.
* Bid = where the price maker buys CCY1. Offer = where it sells CCY1.
* Market amounts: "ten dollars" = USD 10 million, a **yard** = 1 billion.

## Triangulation (cross rates)

Cross rates are derived from two USD (or EUR) pairs, and their spreads compound. Example with a common CCY1:

```
GBP/CHF bid   = EUR/CHF bid   ÷ EUR/GBP offer
GBP/CHF offer = EUR/CHF offer ÷ EUR/GBP bid
```

The general rules are as follows:

* Common **CCY1** (`EUR/GBP`, `EUR/CHF`): divide.
* Common **CCY2** (`EUR/USD`, `GBP/USD` → `EUR/GBP`): divide.
* CCY2 of one = CCY1 of the other (`EUR/USD` × `USD/JPY` → `EUR/JPY`): multiply.
* Always pair the bid with the offer correctly so the cross spread **widens**, never narrows.

## Market nicknames

`GBP/USD` = **cable** · `EUR/USD` = **fibre** · AUD = **Aussie** · NZD = **Kiwi** · CHF = **Swissy** ·
CAD = **loonie** · SEK = **Stocky** · NOK = **Nocky**. Useful when reading chat or voice-broker data.

## Trading venues

* Interbank spot trades mainly on electronic brokers: **EBS** (CME Group) and **Refinitiv / LSEG Matching**.
  Pairs with `+0` / `+1` suffixes trade for value before spot.
  ([London FX: electronic brokers](http://www.londonfx.co.uk/autobrok.html))
* Customers trade on multi-bank platforms (ECNs), for example **FXall**, **360T**, **Currenex** and
  **FX Connect**, and on single-bank platforms.
  ([London FX: multi-bank platforms](http://www.londonfx.co.uk/ecn.html))
* Settlement of most interbank trades goes through **CLS** (payment-versus-payment for 18 currencies).

## Sources

[London FX: currency precedence](http://www.londonfx.co.uk/quoting.html) ·
[London FX: spot](http://www.londonfx.co.uk/trading.html) ·
[London FX: pricing](http://www.londonfx.co.uk/pricing.html) ·
[London FX: exchange rates](http://www.londonfx.co.uk/exchrate.html) · CLS Group (cls-group.com).
