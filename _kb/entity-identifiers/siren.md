---
title: "SIREN"
section: entity-identifiers
group: France
order: 10
summary: 9-digit identifier INSEE assigns to every French legal unit; the root of the SIRET establishment number.
updated: 2026-11-28
tags: [france, insee, siren]
related: [entity-identifiers/siret, reference-data/insee-sirene-stock-unite-legale, reference-data/gleif]
redirect_from: [/finance/siren/]
---

The **SIREN** (Système d'identification du répertoire des entreprises) is the national identifier of a
*legal unit* (company, association, sole trader or public body) in France. INSEE assigns it on registration in
the SIRENE register, and it stays with the legal unit for its whole life.

| Property | Value |
|---|---|
| Length | 9 digits |
| Check digit | The last digit; the full number passes the Luhn algorithm |
| Issuer | INSEE (SIRENE register) |
| Level | Legal unit (company). Establishments get a [SIRET]({{ site.baseurl }}{% link _kb/entity-identifiers/siret.md %}) |
| Bulk source | [StockUniteLegale]({{ site.baseurl }}{% link _kb/reference-data/insee-sirene-stock-unite-legale.md %}) |
| GLEIF registration authority | `RA000189` (SIRENE) |

## Relationship to SIRET and VAT

* **SIRET** = SIREN (9) + NIC (5): one SIRET per establishment, many per SIREN.
* The French **VAT number** is derived from it: `FR` + 2-digit key + SIREN, where
  key = (12 + 3 × (SIREN mod 97)) mod 97.
* Use SIREN to join at company level, for example LEI ↔ national register via the GLEIF
  `RegistrationAuthorityEntityID`.

<div class="notice info"><b>Example:</b> <code>732829320</code> is the SIREN of the establishment SIRET
<code>73282932000074</code>.</div>
