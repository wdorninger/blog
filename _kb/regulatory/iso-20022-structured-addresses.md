---
title: "ISO 20022 structured addresses (November 2026)"
section: regulatory
group: Data standards
order: 52
summary: "Why cross-border payments (Swift CBPR+) stop accepting unstructured postal addresses from November 2026, the structured and hybrid address formats (town and country mandatory), how the change spreads to Fedwire, CHAPS and T2, and how to clean party address data, including mapping from LEI records."
updated: 2026-11-29
tags: [iso-20022, swift, cbpr, payments, address, party-data]
related: [reference-data/gleif-lei-csv-fields, reference-data/countries-iso-3166, data-management/fuzzy-matching, regulatory/eu-amlr-amla, regulatory/regulatory-calendar]
---

Payment messages carry the **name and address** of the debtor, creditor and their agents, so sanctions and
AML screening can work. Under ISO 20022, addresses are **structured**: separate fields for street, building
number, postcode, town and country. From **November 2026**, Swift's cross-border payments standard
(**CBPR+**) **rejects unstructured addresses**. That makes the address quality in client and counterparty
master data a payments problem.

<div class="notice warn"><b>Check the exact date.</b> The cut-off was set for 14 November 2026 (Swift standards
release SR2026). In August 2026 Swift announced a revised implementation after community requests. Confirm the
date for each message type on swift.com and with your payment schemes.</div>

## Why it changes

* The **FATF Recommendation 16** (wire transfers, revised in 2025) and the EU **Transfer of Funds
  Regulation** require complete originator and beneficiary information.
* **Screening** works better with a separate country and town than with free text in four 35-character lines
  (the old MT format).
* The **CPMI harmonised ISO 20022 data requirements** for cross-border payments (G20 roadmap) adopt the same
  rules.

## The three address formats

| Format | Content | After Nov 2026 |
|---|---|---|
| **Unstructured** | Only `AdrLine` (up to 7 lines of 70 characters in CBPR+) | **Rejected** |
| **Hybrid** | **Town name and country mandatory**, plus up to **2 address lines** of 70 characters for the rest | Accepted |
| **Fully structured** | Town name and country as a minimum, plus street, building number, postcode and so on. No `AdrLine` | Accepted (target state) |

### The ISO 20022 postal address elements

| Element | Meaning | Element | Meaning |
|---|---|---|---|
| `Dept`, `SubDept` | Department | `PstCd` | Postcode |
| `StrtNm` | Street name | `TwnNm` | **Town name (mandatory)** |
| `BldgNb`, `BldgNm` | Building number and name | `TwnLctnNm`, `DstrctNm` | Town location, district |
| `Flr`, `Room`, `PstBx` | Floor, room, PO box | `CtrySubDvsn` | State, region, province |
| `Ctry` | **ISO 3166 alpha-2 country (mandatory)** | `AdrLine` | Free text (hybrid only) |

## Other payment systems

* **Fedwire Funds** migrated to ISO 20022 on 14 July 2025.
* **CHAPS** (Bank of England) and **T2** (Eurosystem) use ISO 20022 and are moving to the same structured
  and hybrid rules. Check each scheme's timeline.
* About 65 market infrastructures had not planned to align when Swift last reported. A payment that starts in
  a domestic system that still allows unstructured addresses can be rejected when it goes cross-border.

## Cleaning address data

1. **Profile** the client and counterparty master: share of records with a separate town and an ISO country,
   and free-text address lines.
2. **Parse** free text into components with address libraries (for example libpostal) or vendor tools. Use
   country-specific postcode patterns to validate.
3. **Use the LEI record** for legal entities. GLEIF data already has a structured **legal address** and
   **headquarters address** (first address line, additional lines, city, region (ISO 3166-2), country,
   postal code). See [GLEIF LEI CSV fields]({{ site.baseurl }}{% link _kb/reference-data/gleif-lei-csv-fields.md %}).
4. **Agents** (banks) are identified by **BIC**, which removes the need for their full address in most cases.
5. Keep the **country** as an ISO 3166 code, never a country name. See
   [countries]({{ site.baseurl }}{% link _kb/reference-data/countries-iso-3166.md %}).
6. **Fall back to hybrid** (town plus country plus up to two lines) where full parsing is not reliable.

## Sources

[Swift: removal of unstructured addresses (FAQ)](https://www.swift.com/standards/iso-20022/iso-20022-faqs/iso-20022-removal-unstructured-address) ·
[Swift: removal of unstructured address](https://www.swift.com/standards/iso-20022/removal-unstructured-address) ·
[BNY: hybrid postal address industry requirement](https://www.bny.com/content/dam/bnymellon/documents/pdf/iso-20022/hybrid-postal-address-industry-requirement.pdf) ·
[CPMI: harmonised ISO 20022 data requirements](https://www.bis.org/cpmi/publ/d218.htm) ·
[FATF Recommendations](https://www.fatf-gafi.org/en/publications/Fatfrecommendations/Fatf-recommendations.html).
