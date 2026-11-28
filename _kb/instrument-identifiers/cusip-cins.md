---
title: "CUSIP and CINS"
section: instrument-identifiers
group: National numbers
order: 20
summary: 9-character North American security identifier (6 issuer + 2 issue + check digit) from CUSIP Global Services, its international form CINS, and how it changes on corporate actions.
updated: 2026-11-28
tags: [cusip, cins, north-america, check-digit, licensing]
related: [instrument-identifiers/isin, instrument-identifiers/overview, instrument-identifiers/corporate-actions-impact]
---

**CUSIP** (Committee on Uniform Securities Identification Procedures) identifies US and Canadian securities.
**CINS** (CUSIP International Numbering System) uses the same structure for non-North-American securities.
US and Canadian ISINs are built directly from the CUSIP.

## At a glance

| Property | Value |
|---|---|
| Standard | ANSI X9.6 |
| Issued by | CUSIP Global Services (CGS), operated by FactSet on behalf of the American Bankers Association |
| Scope | Instrument / issue (level 2). Equities, munis, corporates, governments, agencies, MBS pools, CDs, syndicated loans, funds |
| Length | 9 characters |
| Character set | `0–9`, `A–Z`, plus `*`, `@`, `#` (private placements) |
| Check digit | Yes: modulus 10 "double-add-double" |
| Reused? | Not reassigned |
| Licence | **Licensed.** Storing and distributing CUSIPs in bulk needs a CGS licence, which in practice is often bundled into vendor feeds |
| ISIN | `US` / `CA` + CUSIP + ISIN check digit |

## Format

```
 0 3 7 8 3 3   1 0   0
 └────┬────┘   └┬┘   └ check digit
      │         └ issue number (2)
      └ issuer number (6), assigned alphabetically by issuer name
```

Regex: `^[0-9A-Z]{6}[0-9A-Z*@#]{2}[0-9]$`

* **Issuer number** (positions 1–6): identifies the issuer, and is allocated roughly in alphabetical order of
  the issuer's **name**. That is why a name change often produces a new CUSIP.
* **Issue number** (positions 7–8):
  * Equities use numeric issue numbers. `10` is typically the first common stock. Other classes, preferreds,
    rights and warrants take other numbers.
  * Fixed income uses alphanumeric issue numbers, for example `AA`, `AB` …
  * `90`–`99` and some issuer ranges (for example issuer numbers beginning `99`) are reserved for **internal
    use**. Firms create their own "CUSIP-like" numbers there for unlisted or in-house instruments.
* **Private placements (PPN):** a `*`, `@` or `#` in positions 6–8 marks a private placement number.
* **CINS:** the first character is a **letter** that identifies the country or region of the issuer (for
  example `G` = United Kingdom, `F` = France, `D` = Germany). Regex:
  `^[A-Z][0-9A-Z]{5}[0-9A-Z*@#]{2}[0-9]$`.

## Check digit

1. Convert each of the first 8 characters to a value: digits as they are, `A` = 10 … `Z` = 35,
   `*` = 36, `@` = 37, `#` = 38.
2. Multiply the values in **even** positions (2, 4, 6, 8) by 2.
3. Add up the **digits** of every product (so 16 counts as 1 + 6).
4. Check digit = `(10 − sum mod 10) mod 10`.

<div class="notice info"><b>Worked example:</b> <code>03783310</code> → values 0,3,7,8,3,3,1,0 → the even
positions doubled give 0,6,7,16,3,6,1,0 → digit sum 0+6+7+1+6+3+6+1+0 = 30 → check digit
<code>0</code> → <code>037833100</code>.</div>

```python
def cusip_check(s8: str) -> int:
    def val(c):
        if c.isdigit(): return int(c)
        if c.isalpha(): return ord(c.upper()) - 55        # A=10 … Z=35
        return {'*': 36, '@': 37, '#': 38}[c]
    total = 0
    for i, c in enumerate(s8):
        n = val(c) * (2 if i % 2 == 1 else 1)              # double positions 2,4,6,8
        total += n // 10 + n % 10
    return (10 - total % 10) % 10

def cusip_ok(s: str) -> bool:
    return len(s) == 9 and s[8].isdigit() and cusip_check(s[:8]) == int(s[8])

assert cusip_ok("037833100") and cusip_ok("38259P508") and not cusip_ok("037833101")
```

## Scope and mapping

* One CUSIP per issue, regardless of how many US venues trade it. CUSIP doesn't identify a listing.
* **Share classes** have separate CUSIPs: Berkshire A `084670108`, B `084670702`.
* **ADRs** have their own CUSIP (and therefore their own `US` ISIN), separate from the underlying share.
* **Municipal bonds:** each maturity of a muni serial issue has its own CUSIP. A single deal can produce dozens.
* **TBA MBS** and pools have CUSIPs too, with specific issuer prefixes per agency.

## Corporate actions

| Event | CUSIP behaviour (US practice) |
|---|---|
| Ticker change only | Unchanged |
| Name change | **Usually new** CUSIP (new issuer number in the alphabetical scheme), so the ISIN changes too |
| Forward split | Usually unchanged |
| Reverse split | **New** CUSIP, as standard practice |
| Merger | The target's CUSIP is retired. Exchange-offer and tender lines can get temporary CUSIPs |
| Spin-off | The new entity gets a new CUSIP. "When-issued" trading uses temporary CUSIPs |
| Rights / warrants | New CUSIPs, which expire |
| Bankruptcy / delisting | The CUSIP usually stays. The ticker changes (for example a `Q` suffix on OTC markets) |

## Gotchas for reference data

<div class="notice warn"><b>CUSIPs can look like numbers or dates.</b> <code>38259P508</code> survives, but
values such as <code>00206R102</code> or <code>…E…</code> patterns get mangled by spreadsheets (lost leading
zeros, scientific notation). Treat them as text everywhere.</div>

<div class="notice warn"><b>Internal CUSIPs collide.</b> Every firm uses the reserved internal ranges
differently. Never merge "CUSIPs" from two firms' systems without checking for internal-range values.</div>

<div class="notice warn"><b>Licensing.</b> Redistributing CUSIP-keyed data (even internally to other legal
entities) can need a CGS licence. Check before you build CUSIP into published datasets or APIs.</div>

## Sources

CUSIP Global Services (cusip.com) · ANSI X9.6 · ANNA (CGS is the NNA for the US and Canada).
