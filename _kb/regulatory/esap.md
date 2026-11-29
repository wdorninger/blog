---
title: "ESAP: European Single Access Point"
section: regulatory
group: Data standards
order: 54
summary: "ESMA's free EU-wide portal for company and financial-firm disclosures: the legal basis, the phases from July 2027 to 2030, the mandatory LEI and metadata, machine-readable formats (ESEF, XBRL), and what it changes for data vendors and reference data teams."
updated: 2026-11-29
tags: [esap, esma, lei, xbrl, esef, disclosures, eu]
related: [reference-data/gleif, regulatory/esg-data, regulatory/fdta-joint-data-standards, regulatory/regulatory-calendar, reference-data/data-providers]
---

The **European Single Access Point** (ESAP) is a free, central EU portal for public financial and
sustainability disclosures by companies and financial firms. Today, the same information is spread across
27 national storage mechanisms (OAMs), regulators' websites and company sites. ESAP is part of the Capital
Markets Union and is the EU counterpart to SEC EDGAR, though it covers far more regimes.

## At a glance

| | |
|---|---|
| Legal basis | Regulation (EU) **2023/2859** plus an omnibus regulation and directive that amend 30+ sector laws |
| Operator | **ESMA** |
| Data collection | Started **July 2026** (collection bodies such as OAMs and national authorities send data) |
| Public launch | **10 July 2027** |
| Full scope | Phased in to around 2030 (some sources say 2031) |
| Cost | Free, with an API and bulk download |

## Phases

| Phase | From | Information (examples) |
|---|---|---|
| 1 | July 2027 | **Transparency Directive** (annual and half-yearly financial reports, major holdings), **Prospectus Regulation**, **Short Selling Regulation** |
| 2 | January 2028 | Further regimes such as CSRD sustainability reporting, SFDR, Taxonomy and MiFID / MiFIR |
| 3 | 2030 | The remaining regimes, such as banking, insurance, fund and benchmark disclosures |

Dates for individual regimes can change through ongoing legislative reviews. Check ESMA's ESAP page.

## Data requirements

* **LEI is mandatory** for entities that submit information. It is ESAP's primary key.
* **Metadata** with each submission: entity name, LEI, entity size category, industry sector, type of
  information, and whether it contains personal data.
* **Machine-readable formats**: data-extractable formats at minimum, **XBRL / iXBRL** where the sector law
  requires it, such as **ESEF** annual reports and CSRD sustainability statements.
* **Qualified electronic seal** for submissions where required.
* Collection bodies (OAMs, NCAs, ESMA registers) **validate** the data and metadata before passing it on.

## What it changes

* **Data vendors:** a free, standardised source of filings competes with part of their business, and
  vendors will use it to enrich their own products.
* **Entity reference data:** every filer needs a **valid LEI**. Expect more LEIs among small issuers and
  better LEI-to-filing links. See [GLEIF]({{ site.baseurl }}{% link _kb/reference-data/gleif.md %}).
* **ESG data:** CSRD reports in XBRL become collectible in bulk. See
  [ESG data]({{ site.baseurl }}{% link _kb/regulatory/esg-data.md %}).
* **US comparison:** the FDTA pushes US regulators to the same principles: open identifiers (LEI) and
  machine-readable formats. See [FDTA]({{ site.baseurl }}{% link _kb/regulatory/fdta-joint-data-standards.md %}).

## Sources

[ESMA: European Single Access Point](https://www.esma.europa.eu/esmas-activities/data/european-single-access-point-esap) ·
[EUR-Lex: Regulation (EU) 2023/2859](https://eur-lex.europa.eu/eli/reg/2023/2859/oj/eng) ·
[ESMA: data collection under the first phase of ESAP](https://www.esma.europa.eu/press-news/esma-news/esma-launches-data-collection-under-first-phase-esap) ·
[Consob: ESAP](https://www.consob.it/web/consob/esap-european-single-access-point-en) ·
[Accountancy Europe: ESAP for auditors](https://accountancyeurope.eu/publications/european-single-access-point-esap-what-do-auditors-need-to-know/).
