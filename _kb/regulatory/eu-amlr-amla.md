---
title: "EU AML package: AMLR, AMLD6 and AMLA (July 2027)"
section: regulatory
group: Financial crime
order: 40
summary: "The EU anti-money-laundering single rulebook applying from 10 July 2027: the AMLR (directly applicable CDD rules), AMLD6 (registers and supervisors) and the new AMLA in Frankfurt, the 25% beneficial-ownership rule, interconnected UBO registers, and the entity and KYC data firms need."
updated: 2026-11-29
tags: [aml, kyc, ubo, amla, amlr, entity-data, eu]
related: [entity-identifiers/overview, reference-data/gleif, data-management/fuzzy-matching, regulatory/iso-20022-structured-addresses, regulatory/regulatory-calendar]
---

The EU replaced a set of national AML laws with a **single rulebook**. From **10 July 2027**, customer due
diligence (CDD) and beneficial-ownership rules come from a directly applicable **regulation**, the same in
all 27 member states. For KYC teams this standardises the data they must collect, and makes **entity
hierarchies and beneficial owners** core reference data.

## The package

| Act | What it does | Applies |
|---|---|---|
| **AMLR**: Regulation (EU) 2024/1624 | The single rulebook: obliged entities, CDD, beneficial ownership, reporting, a €10,000 cap on cash payments | **10 July 2027** (football clubs and agents 2029) |
| **AMLD6**: Directive (EU) 2024/1640 | National supervisors, FIUs, **beneficial ownership registers**, bank account registers | Transposed by 10 July 2027 (some articles earlier) |
| **AMLA Regulation**: Regulation (EU) 2024/1620 | The new **Anti-Money Laundering Authority**, based in Frankfurt | Operational since 2025. Direct supervision of about 40 high-risk cross-border firms from **2028** |
| **Transfer of Funds Regulation** (EU) 2023/1113 | Payer and payee information for transfers, including crypto-assets ("travel rule") | Since 30 December 2024 |

Level 2 technical standards (CDD details, risk factors, beneficial ownership data) were still being drafted
by AMLA and the Commission during 2026.

## Beneficial ownership

* A **beneficial owner** is a natural person who **owns or controls** the entity: **25% or more** of shares,
  voting rights or other ownership interest, directly or indirectly, or control by other means.
* The Commission can set a **lower threshold (down to 15%)** for higher-risk entity types.
* **Indirect ownership** is computed through the chain: multiply the percentages at each level.
* Where nobody meets the test, the **senior managing officials** are recorded instead.
* Legal entities and trusts must hold **adequate, accurate and current** beneficial ownership information and
  file it with the **central register**. Registers are interconnected across the EU (BORIS).
* Foreign entities that own EU real estate must register by January 2028.

### Example: indirect ownership

```
Person A → 60% of HoldCo → 50% of Target    ⇒ A holds 30% of Target  (beneficial owner)
Person B → 40% of HoldCo → 50% of Target    ⇒ B holds 20% of Target  (below 25%)
```

## What firms must collect (CDD)

| For | Data |
|---|---|
| **Natural persons** | Full name, place and date of birth, nationalities, usual address (country), identity document number and expiry, tax ID where applicable |
| **Legal entities** | Legal name, legal form, registered office address, registration number, **LEI where available**, tax ID, directors, the **ownership and control structure**, beneficial owners |
| **Business relationship** | Purpose and intended nature, source of funds, expected activity |
| **Ongoing** | Periodic reviews (at least every 5 years for standard risk), changes in ownership, sanctions and PEP screening |

Discrepancies between the firm's own findings and the central register must be **reported** to the register.

## Reference data implications

1. **Entity hierarchies:** build ownership chains with percentages, not only parent flags. GLEIF Level 2 data
   gives accounting-consolidation parents, not beneficial owners, so it is a start, not an answer. See
   [GLEIF]({{ site.baseurl }}{% link _kb/reference-data/gleif.md %}).
2. **National registers:** link to company register IDs (SIREN, Companies House, KvK, HRB). See
   [entity identifiers]({{ site.baseurl }}{% link _kb/entity-identifiers/overview.md %}).
3. **Matching and screening:** names, transliterations and dates of birth need good
   [fuzzy matching]({{ site.baseurl }}{% link _kb/data-management/fuzzy-matching.md %}).
4. **Structured addresses** help screening and payment messages. See
   [ISO 20022 structured addresses]({{ site.baseurl }}{% link _kb/regulatory/iso-20022-structured-addresses.md %}).
5. **Audit trail:** keep sources, retrieval dates and versions of the register extracts you relied on.

## Sources

[EUR-Lex: AMLR (EU) 2024/1624](https://eur-lex.europa.eu/eli/reg/2024/1624/oj/eng) ·
[EUR-Lex: AMLD6 (EU) 2024/1640](https://eur-lex.europa.eu/eli/dir/2024/1640/oj/eng) ·
[EUR-Lex: AMLA Regulation (EU) 2024/1620](https://eur-lex.europa.eu/eli/reg/2024/1620/oj/eng) ·
[AMLA](https://www.amla.europa.eu/) ·
[Baker McKenzie: new EU UBO rules](https://www.bakermckenzie.com/en/insight/publications/2026/07/european-union-new-ubo-rules-come-into-force).
