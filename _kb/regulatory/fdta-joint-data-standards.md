---
title: "FDTA joint data standards (US)"
section: regulatory
group: Data standards
order: 50
summary: "The US Financial Data Transparency Act joint rule (final June 2026, effective 1 October 2026): LEI, UPI, CFI, ISO 8601, ISO 4217, GENC and USPS codes as common standards for data sent to nine federal agencies, why FIGI was dropped, and what the agency-specific rules will mean for filers."
updated: 2026-11-29
tags: [fdta, lei, upi, cfi, figi, sec, data-standards, us]
related: [reference-data/gleif, instrument-identifiers/figi, instrument-identifiers/derivative-identifiers, reference-data/currencies-iso-4217, regulatory/regulatory-calendar]
---

The **Financial Data Transparency Act** (FDTA, signed 23 December 2022) requires US financial regulators to
use common, machine-readable data standards for the information they collect. It is the first US law that
pushes open identifiers such as the **LEI** across all financial regulators at once.

## At a glance

| | |
|---|---|
| Law | Financial Data Transparency Act of 2022 (part of the NDAA for FY2023) |
| Joint rule | Proposed 2 August 2024; final rule adopted June 2026 (Federal Register 25 June 2026; SEC Release 33-11420) |
| Effective | **1 October 2026** (the joint standards only) |
| Agencies | SEC, Federal Reserve, OCC, FDIC, NCUA, CFPB, FHFA, CFTC, Treasury |
| Next step | Each agency adopts **agency-specific rules** applying the standards, within two years of the joint rule |

## The joint standards

| Data | Standard adopted |
|---|---|
| Legal entities | **LEI** (ISO 17442) |
| Swaps and security-based swaps | **UPI** (ISO 4914) |
| Classification of other instruments | **CFI** (ISO 10962), for classification, not identification |
| Dates | **ISO 8601** (extended format such as `2026-10-01`; the "basic" format option was not adopted) |
| Currencies | **ISO 4217** alphabetic codes |
| Countries and subdivisions | **GENC** (Geopolitical Entities, Names and Codes), the US government profile of ISO 3166 |
| US states and territories | **USPS** abbreviations (Publication 28, Appendix B) |
| "Collections of information" | As defined in the Paperwork Reduction Act of 1995 |

The rule also sets a **principles-based format standard**, not a specific file format. Data should be
**fully searchable and machine-readable**, described by **schemas with metadata**, consistently tagged where
it meets a regulatory requirement, and in **non-proprietary or openly licensed** formats. XML and XBRL
(as used in the Call Report and SEC filings) already comply.

## What was dropped: FIGI

The 2024 proposal named the **FIGI** as the financial instrument identifier. That drew strong opposition,
mainly from users of **CUSIP** (licensed by CGS / FactSet). The final rule **does not adopt any common
instrument identifier**. The agencies kept the option to choose one later in a joint or agency-specific
rule. See [FIGI]({{ site.baseurl }}{% link _kb/instrument-identifiers/figi.md %}) and
[CUSIP]({{ site.baseurl }}{% link _kb/instrument-identifiers/cusip-cins.md %}).

## What it does and does not do

* **No direct obligations yet.** Nobody has to comply until an agency adopts its own rule. The FDTA requires
  those agency standards to take effect within two years of the joint rule.
* **No universal LEI mandate.** Agencies may accept other identifiers, require an LEI only where an entity
  already has one, or accept lapsed LEIs. In practice, the LEI will become the expected entity key in US
  filings.
* **The SEC's scope** covers adviser reports (Form ADV, Form PF), fund registration and reports, NRSRO
  submissions, ABS disclosures, Securities Act and Exchange Act company filings, proxies and security-based
  swap reporting. The **MSRB** (municipal securities) and FINRA must also adopt standards.
* **Municipal issuers** were the most vocal opponents, because they may need LEIs and machine-readable
  financial statements for the first time.

## What it means for data teams

1. Expect **LEIs** on far more US filings. Map EDGAR **CIKs**, RSSD IDs (Federal Reserve) and FDIC
   certificate numbers to LEIs. See [GLEIF]({{ site.baseurl }}{% link _kb/reference-data/gleif.md %}).
2. Store **GENC** country codes alongside ISO 3166. They are almost identical, but GENC differs for a few
   disputed territories and names.
3. Use **ISO 8601** dates and **ISO 4217** currency codes everywhere in regulatory output.
4. Keep CUSIP, ISIN and FIGI cross-references. No instrument identifier has won yet.

## Sources

[SEC: FDTA joint data standards final rule (S7-2024-05)](https://www.sec.gov/rules-regulations/2026/05/s7-2024-05) ·
[SEC fact sheet (Release 33-11420)](https://www.sec.gov/files/33-11420-fact-sheet.pdf) ·
[Federal Register, 25 June 2026](https://www.federalregister.gov/documents/2026/06/25/2026-12787/financial-data-transparency-act-joint-data-standards) ·
[Mayer Brown: US regulators finalize FDTA data standards](https://www.mayerbrown.com/en/insights/publications/2026/06/us-regulators-finalize-data-standards-to-implement-the-financial-data-transparency-act) ·
[Data Foundation: FDTA hub](https://datafoundation.org/news/financial-data-transparency-hub/863/863-FACT-SHEET-Financial-Data-Transparency-Act-FDTA-Final-Rule).
