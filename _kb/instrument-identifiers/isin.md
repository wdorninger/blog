---
title: "ISIN"
section: instrument-identifiers
group: Global standards
order: 10
summary: ISO 6166 12-character securities identifier made of a country prefix, a 9-character national number (NSIN) and a Luhn check digit, at instrument level.
updated: 2026-11-28
tags: [isin, iso-6166, anna, check-digit]
related: [instrument-identifiers/overview, instrument-identifiers/cusip-cins, instrument-identifiers/sedol, instrument-identifiers/national-codes, instrument-identifiers/corporate-actions-impact]
---

The **International Securities Identification Number** (ISO 6166) is the global identifier for a security
at **instrument level**: one share class, one bond issue, one fund share class, one warrant. It identifies a
security, not a listing. One ISIN can trade on many venues and in many currencies, so you need a venue
(MIC) or ticker as well to identify a listing.

## At a glance

| Property | Value |
|---|---|
| Standard | ISO 6166 (current edition 2021) |
| Issued by | National Numbering Agencies (NNAs). ANNA coordinates them and runs the ANNA Service Bureau (ASB) |
| Scope | Instrument / issue (level 2). Equities, debt, funds, warrants, listed derivatives, OTC derivatives (DSB), rights, indices, and more |
| Length | 12 characters |
| Character set | `A–Z`, `0–9`. The first 2 are letters, the last is a digit |
| Check digit | Yes: Luhn (mod 10) after converting letters to numbers |
| Reused? | Never. A retired ISIN is not reassigned |
| Licence | The code may be used freely. Bulk files and services from NNAs, ANNA and vendors are licensed |
| Related data | CFI and FISN are assigned with the ISIN by the same NNA |

## Format

```
 U S 0 3 7 8 3 3 1 0 0 5
 └┬┘ └───────┬───────┘ └ check digit (Luhn)
  │          └ NSIN: 9 alphanumeric characters, left-padded with zeros
  └ prefix: ISO 3166-1 country code of the NNA, or a special prefix
```

Regex: `^[A-Z]{2}[A-Z0-9]{9}[0-9]$`

### Prefixes

| Prefix | Meaning |
|---|---|
| ISO 3166 country code (`US`, `GB`, `DE` …) | Assigned by that country's NNA. Usually the **issuer's** country (for debt, often where the issue is deposited), **not** the listing country |
| `XS` | International securities (Eurobonds and others) deposited in Euroclear / Clearstream. The NSIN is the **Common Code** |
| `EU` | Securities issued by EU institutions (European Union, EIB …) |
| `EZ` | OTC derivatives, assigned by the **Derivatives Service Bureau** (DSB) |
| Others | ANNA maintains further special-purpose prefixes. Validate against ANNA's prefix list instead of hard-coding a list of countries |

### Where the NSIN comes from

Many NNAs simply embed their national number:

| Prefix | NSIN | Example |
|---|---|---|
| `US`, `CA` | CUSIP (9) | `US0378331005` → CUSIP `037833100` (Apple) |
| `GB`, `IE` | `00` + SEDOL (7) | `GB00BH4HKS39` → SEDOL `BH4HKS3` (Vodafone) |
| `DE` | `000` + WKN (6) | `DE0007164600` → WKN `716460` (SAP) |
| `CH` | Valor, zero-padded | `CH0012032048` → Valor `1203204` (Roche) |
| `XS` | Common Code (9) | `XS` + Common Code + check digit |
| `FR` | Legacy Sicovam code, zero-padded | `FR0000131104` (BNP Paribas) |
| `AU` | ASX code, zero-padded | `AU000000BHP4` (BHP) |
| `KR` | `7` + 6-digit KRX code + `00` | `KR7005930003` (Samsung Electronics, `005930`) |
| `TW` | 4-digit TWSE code, padded | `TW0002330008` (TSMC, `2330`) |

Other NNAs (for example `JP`, `CN` = `CNE…`, `IN` = `INE…`, `BR`) assign NSINs that you **cannot**
derive from the local trading code. Always look the code up instead of constructing it.

## Check digit

1. Convert each letter to two digits: `A` = 10, `B` = 11 … `Z` = 35. Digits stay as they are.
2. Starting from the **rightmost** digit of the resulting string, double every second digit (the rightmost,
   the third from the right, and so on).
3. Add up all the individual digits.
4. Check digit = `(10 − sum mod 10) mod 10`.

<div class="notice info"><b>Worked example:</b> <code>US037833100</code> → <code>30 28 0 3 7 8 3 3 1 0 0</code>
→ <code>3028037833100</code> → doubling and summing gives 45 → check digit <code>(10 − 5) mod 10 = 5</code>
→ <code>US0378331005</code>.</div>

```python
def isin_ok(s: str) -> bool:
    if len(s) != 12 or not s[:2].isalpha() or not s[-1].isdigit():
        return False
    digits = ''.join(str(int(c, 36)) for c in s[:-1])   # A=10 … Z=35
    total = 0
    for i, d in enumerate(reversed(digits)):
        n = int(d) * (2 if i % 2 == 0 else 1)
        total += n // 10 + n % 10
    return (10 - total % 10) % 10 == int(s[-1])

assert isin_ok("US0378331005") and isin_ok("GB00BH4HKS39") and not isin_ok("US0378331006")
```

<div class="notice warn"><b>Limitation:</b> the Luhn check catches every single-character error, but not every
transposition: the "09 ↔ 90" swap and some letter swaps go undetected. A passing check digit does not mean the
ISIN exists. Validate against a reference file.</div>

## Scope and mapping

* **One ISIN, many listings.** Apple `US0378331005` trades on Nasdaq, NYSE Arca, Xetra, SIX and others. Each
  listing has its own ticker, RIC, venue FIGI and often its own SEDOL.
* **Depositary receipts are separate.** An ADR has a `US` ISIN of its own, separate from the underlying share's
  home-market ISIN.
* **Share classes are separate.** Berkshire Hathaway A `US0846701086` and B `US0846707026`, Alphabet A
  `US02079K3059` and C `US02079K1079`.
* **Fund share classes** each have their own ISIN (accumulating vs distributing, currency-hedged classes …).
* **Bonds:** one ISIN per issue, but 144A and Reg S tranches of the same deal get **different** ISINs.
* **Listed derivatives:** some exchanges (such as Eurex) assign an ISIN per contract, others don't. OTC
  derivatives get `EZ` ISINs from the DSB.

## Corporate actions

| Event | Typical ISIN behaviour |
|---|---|
| Ticker change | Unchanged |
| Name change | Unchanged in most markets. In the **US/CA it usually changes**, because the CUSIP issuer number is tied to the name |
| Forward split | Usually unchanged |
| Reverse split / consolidation | Often new: standard US practice (new CUSIP), and common in many European markets |
| Redenomination, nominal change | Often new |
| Redomicile / change of incorporation | New: the prefix NNA changes (for example `GB` → `JE`, `NL` → `US`) |
| Merger | The target's ISIN is retired. The acquirer's is unchanged. A newly formed company gets a new ISIN |
| Spin-off | The new company gets a new ISIN. The parent's is usually unchanged |
| Rights issue | Temporary ISINs for nil-paid rights (and sometimes interim or fully-paid lines). They expire |
| Bond tap | Fungible taps keep the ISIN. Non-fungible taps get a temporary ISIN until they become fungible |

See [Identifier changes during corporate actions]({{ site.baseurl }}{% link _kb/instrument-identifiers/corporate-actions-impact.md %}).

## Gotchas for reference data

<div class="notice warn"><b>Don't infer the country from the prefix.</b> The prefix is the NNA's country, not
the country of risk, incorporation or listing. <code>XS</code>, <code>EU</code> and <code>EZ</code> are not
countries at all.</div>

<div class="notice warn"><b>Excel strips leading zeros and turns some ISINs into numbers.</b> Always load
ISINs as text. Watch out for <code>…E…</code> patterns being read as scientific notation in CSV tools.</div>

## Sources

ISO 6166:2021 · ANNA (anna-web.org) and the ANNA Service Bureau · Derivatives Service Bureau (anna-dsb.com) ·
national NNA websites.
