---
title: "GLEIF: LEI data and national identifiers"
section: reference-data
group: Global
order: 10
summary: The GLEIF LEI files (golden copy, deltas, relationships) and how national identifiers appear in LEI records.
updated: 2025-11-11
tags: [gleif, lei, national-identifiers]
related: [reference-data/gleif-lei-csv-fields, entity-identifiers/overview, regulatory/fdta-joint-data-standards, regulatory/esap]
redirect_from: [/finance/gleif/]
---

The Global Legal Entity Identifier Foundation ([GLEIF]) publishes the full LEI population as open data.

## Available files

* **LEI reference data** — full snapshot ("golden copy") with entity and registration details (CSV, JSON, XML).
  See [LEI golden copy: CSV fields and Postgres load]({{ site.baseurl }}{% link _kb/reference-data/gleif-lei-csv-fields.md %}).
* **LEI daily/delta files** — daily change sets (additions, updates, terminations) for incremental loads.
* **LEI relationships data** — direct and ultimate parent relationships.
* **LOU / issuer metadata** — the LEI issuing organisations.
* **[Registration Authorities]** — the code list of business registers referenced from LEI records.

## National identifiers in LEI records

LEI records may include optional national identifiers if the entity or its LOU provided them. They sit in
`entity.otherEntityIdentifiers` (XML: `OtherEntityIdentifiers/OtherEntityIdentifier`) with fields such as
`id`, `type` and `issuingEntity` / `issuingCountry`.

<div class="notice warn"><b>Not standardised.</b> Presence and format vary by LOU and issuer. Match by
type/issuer and validate against known patterns, e.g. <a href="{{ site.baseurl }}{% link _kb/entity-identifiers/siren.md %}">SIREN</a>
= 9 digits, CNPJ = 14 digits.</div>

The registration authority code (`RegistrationAuthority.RegistrationAuthorityID`, e.g. `RA000189` for the French
SIRENE register) together with `RegistrationAuthorityEntityID` is the more reliable route to the national
company number. For France see [SIREN]({{ site.baseurl }}{% link _kb/entity-identifiers/siren.md %}),
[SIRET]({{ site.baseurl }}{% link _kb/entity-identifiers/siret.md %}) and the
[StockUniteLegale file]({{ site.baseurl }}{% link _kb/reference-data/insee-sirene-stock-unite-legale.md %}).

[GLEIF]: https://www.gleif.org
[Registration Authorities]: https://www.gleif.org/en/lei-data/code-lists/gleif-registration-authorities-list
