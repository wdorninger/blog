---
title: "NACE (Rev. 2 and Rev. 2.1)"
section: classifications
group: Industry
order: 32
summary: The EU statistical classification of economic activities, covering its structure and coding, national versions (NAF, WZ, ATECO, UK SIC), legal basis, the 22 sections of NACE Rev. 2.1, everything that changed from Rev. 2, the roll-out from 2025, and where NACE matters in finance (AnaCredit, FINREP, EU Taxonomy, SFDR).
updated: 2026-11-29
tags: [nace, eurostat, industry-classification, statistics, eu]
related: [classifications/industry-classifications, classifications/isic, classifications/gics, regulatory/esg-data, entity-identifiers/siren]
redirect_from: [/blog/nace-code/]
---

**NACE** (*Nomenclature statistique des activités économiques dans la Communauté européenne*) is the EU's
statistical classification of economic activities. It is derived from the UN's
[ISIC]({{ site.baseurl }}{% link _kb/classifications/isic.md %}): the sections and divisions are the same,
and NACE adds more detail at group and class level. Every EU business register, most EU statistics, and a
growing number of financial regulations classify companies by NACE.

## At a glance

| | |
|---|---|
| Owner | Eurostat (European Commission), set by EU regulation |
| Current version | **NACE Rev. 2.1**: Commission Delegated Regulation (EU) **2023/137** of 10 October 2022, used for European statistics **from 1 January 2025** |
| Previous | NACE Rev. 2 (Regulation (EC) No **1893/2006**, used 2008–2024), Rev. 1.1 (2002), Rev. 1 (1990), original NACE (1970) |
| Levels | Section (letter) › Division (2 digits) › Group (3) › Class (4) |
| Coding | `J`, `62`, `62.1`, `62.10`: with a dot after the division |
| Unit | Activity of a statistical unit (enterprise, establishment). One main activity per unit |
| Licence | Free |

## Structure and coding

| Level | Format | Example (Rev. 2.1) |
|---|---|---|
| Section | 1 letter | `K` Telecommunication, computer programming, consulting, computing infrastructure and other information service activities |
| Division | 2 digits | `63` Computing infrastructure, data processing, hosting and other information service activities |
| Group | 2 digits + `.` + 1 | `63.1` Computing infrastructure, data processing, hosting and related activities |
| Class | 2 digits + `.` + 2 | `63.10` Computing infrastructure, data processing, hosting and related activities |

* The **section letter is not part of the numeric code**. The division number alone determines the section.
* Registers and data files often drop the dot (`6310`) or pad to 4 digits. Normalise on load.
* Where a group has only one class, the class ends in `0` (`63.10`).

### National versions

EU countries may add detail **below** the class level but must keep the NACE hierarchy. The examples below
use the Rev. 2-based versions; each country is moving to a Rev. 2.1-based edition:

| Country | Classification | Format | Example |
|---|---|---|---|
| France | **NAF** (INSEE), code *APE* in SIRENE | NACE class + letter | `62.01Z` (NAF rév. 2) |
| Germany | **WZ** (Destatis) | NACE class + 1 digit | `62.01.0` |
| Italy | **ATECO** (Istat) | NACE class + 2 digits | `62.01.00` |
| Spain | **CNAE** (INE) | 4 digits, as NACE | `6201` |
| Belgium | **NACE-BEL** | NACE class + 1 digit | `62.010` |
| Ireland | NACE as is (CSO) | 4 digits | `62.01` |
| UK (not EU) | **UK SIC 2007** (ONS, Companies House) | NACE Rev. 2 class + 1 digit | `62012` |

For French companies the NAF code comes with every SIRENE record. See
[SIREN]({{ site.baseurl }}{% link _kb/entity-identifiers/siren.md %}).

## NACE Rev. 2.1 sections

| Rev. 2.1 | Section | Rev. 2 |
|---|---|---|
| A | Agriculture, forestry and fishing | A |
| B | Mining and quarrying | B |
| C | Manufacturing | C |
| D | Electricity, gas, steam and air conditioning supply | D |
| E | Water supply; sewerage, waste management and remediation activities | E |
| F | Construction | F |
| G | Wholesale and retail trade | G *(Wholesale and retail trade; repair of motor vehicles and motorcycles)* |
| H | Transportation and storage | H |
| I | Accommodation and food service activities | I |
| **J** | **Publishing, broadcasting, and content production and distribution activities** | part of J |
| **K** | **Telecommunication, computer programming, consulting, computing infrastructure and other information service activities** | part of J |
| L | Financial and insurance activities | **K** |
| M | Real estate activities | **L** |
| N | Professional, scientific and technical activities | **M** |
| O | Administrative and support service activities | **N** |
| P | Public administration and defence; compulsory social security | **O** |
| Q | Education | **P** |
| R | Human health and social work activities | **Q** |
| S | Arts, sports and recreation | **R** |
| T | Other service activities | **S** |
| U | Activities of households as employers and undifferentiated goods- and service-producing activities of households for own use | **T** |
| V | Activities of extraterritorial organisations and bodies | **U** |

<div class="notice warn"><b>Section letters moved.</b> From K onwards every section letter shifted by one.
Under Rev. 2, "section K" meant <i>financial and insurance</i>. Under Rev. 2.1 it means <i>telecoms and IT</i>.
Any rule, report or filter written on section letters (for example "exclude sections K and L") must be
re-pointed. Division numbers (64–66 for finance, 68 for real estate) did <b>not</b> change, so rules on
divisions are safer.</div>

## What changed in NACE Rev. 2.1

### In numbers

| | Rev. 2 | Rev. 2.1 | Difference |
|---|---|---|---|
| Sections | 21 | 22 | +1 (J split) |
| Divisions | 88 | 87 | −1 (division 45 removed) |
| Groups | 272 | 287 | +15 |
| Classes | 615 | 651 | +36 |

### Main changes

**Cross-cutting**

* **Intermediation service activities** (platforms, brokers and agents that match supply and demand without
  providing the service themselves) get their own classes in the division where the service is produced:
  for example `35.40` brokers for electricity and gas, `47.91`/`47.92` retail intermediation, `52.31`/`52.32`
  freight and passenger transport intermediation, `55.40` accommodation, `56.40` food and beverage,
  `68.31` real estate, `77.51`/`77.52` rental, `86.97` health services and `96.40` personal services.
* Revised rules for **outsourcing** and for classifying **online vs in-store** activity.

**By section**

| Section (Rev. 2.1) | Change |
|---|---|
| A | Post-harvest and seed processing merged into `01.63`. New group `03.3` support activities for fishing and aquaculture |
| C | Wearing apparel (division 14) restructured. New classes for solid biomass fuels (`16.26`), liquid biofuels (`20.51`), doors and windows of wood and plastic, additive manufacturing machinery (`28.97`), military ships (`30.13`), military aircraft (`30.32`) and repair of military vehicles (`33.18`). Furniture classes merged into `31.00`. Magnetic and optical media merged into group 26.7 |
| D | Electricity split into production from **non-renewable** (`35.11`) and **renewable** sources (`35.12`). New classes for **storage of electricity** (`35.16`) and storage of gas (`35.24`) |
| E | Waste groups restructured into waste recovery (`38.2`, with materials `38.21` and energy recovery `38.22`) and disposal without recovery (`38.3`) |
| F | Development of building projects (old `41.10`) moved to real estate (`68.12`). Specialised construction (division 43) restructured, including `43.23` installation of insulation |
| G | **Division 45 removed**: motor vehicle wholesale moved to `46.7`, retail to `47.8`, repair to `95.3`. **In-store vs online distinction removed** (old groups 47.8 and 47.9 dropped). ICT wholesale and retail classes merged (`46.50`, `47.40`) |
| H | Rail passenger transport split into heavy rail (`49.11`) and other (`49.12`). Road passenger transport restructured. New class for cableways and ski lifts (`49.34`) |
| I | Restaurants (`56.11`) separated from mobile food services (`56.12`) |
| J | New section from divisions 58–60, plus news agencies and other content distribution (`60.3`) |
| K | New section from divisions 61–63. Telecoms groups merged into `61.10`. Computer programming (`62.10`), consultancy and facilities management (`62.20`) and other IT services (`62.90`) became groups. **New `63.10` computing infrastructure, data processing and hosting**, covering cloud (IaaS, PaaS) and **blockchain / DLT data processing**. Web search portals in `63.91`. Cybersecurity integrated into the 62 classes |
| L (was K) | Holding companies (`64.21`) separated from financing conduits (`64.22`). Funds (`64.31`, money market and non-money market investment funds) separated from trusts, estates and agency accounts (`64.32`) |
| M (was L) | Takes in development of building projects (`68.12`). Real estate intermediation in `68.31` |
| N (was M) | Public relations moved to `73.30`. Biotech R&D merged into `72.10`. Design split into four classes (`74.11`–`74.14`). Patent brokering `74.91` |
| O (was N) | Human-resources provision merged into `78.20`. Security and investigation merged into group `80.0`. Office support merged into `82.10` |
| Q (was P) | Post-secondary non-tertiary education (`85.33`) moved into secondary education, aligned with ISCED 2011 |
| R (was Q) | Other human health (`86.9`) split into eight classes (imaging and labs, ambulances, psychologists, nursing, physiotherapy, alternative medicine …) |
| S (was R) | Divisions 90 (arts) and 91 (libraries, museums, heritage) completely restructured |
| T (was S) | Repair of motor vehicles (`95.31`/`95.32`) moved in from division 45. Computer and communication repair merged (`95.10`). Division 96 personal services restructured into groups |

## Roll-out

* **European statistics:** NACE Rev. 2.1 applies from **1 January 2025** (reference periods from 2025), under
  the roll-out schedule in Article 2 of Regulation 2023/137. Historical data for 2008–2024 stays on Rev. 2.
* **Domain-specific timing** was set by later regulations, including business statistics (2024/1840),
  agricultural accounts (2024/3102), balance of payments and FDI (2024/3104), environmental accounts
  (2025/472) and other domains (2025/447).
* **Business registers** are being recoded to Rev. 2.1-based national versions (for example, Ireland's CSO
  finished recoding its business register in 2025). Check each register's switch date before comparing
  codes across countries.
* **Banking and supervisory reporting:** the Joint Bank Reporting Committee recommends Rev. 2.1 for banks
  from **1 January 2026**. The ECB publishes AnaCredit guidance on the transition.

## NACE in financial data

| Use | How NACE is used |
|---|---|
| **AnaCredit** (ECB) | Counterparty economic activity reported as a NACE code |
| **FINREP / COREP** (EBA) | Loans to non-financial corporations broken down by NACE section |
| **EU Taxonomy** | Taxonomy activities reference NACE codes as indicators of eligibility |
| **SFDR PAI** | "High-impact climate sectors" are defined as NACE sections A–H and L (Rev. 2 letters, so real estate is **M** in Rev. 2.1) |
| **ECB / EBA climate risk** | Exposures by sector use NACE |
| **KYC / credit** | Register-sourced NACE (or NAF, WZ …) as the official activity, alongside vendor GICS or BICS |

See [ESG data and disclosure regulation]({{ site.baseurl }}{% link _kb/regulatory/esg-data.md %}).

## Storing NACE in reference data

1. Store **scheme** (`NACE`, `NAF`, `WZ`, `UK_SIC` …), **version** (`2`, `2.1`), **code** (normalised with the
   dot), **level** and **source** (register or vendor), with validity dates.
2. Convert history with Eurostat's **correspondence tables**. Many Rev. 2 classes map to several Rev. 2.1
   classes (1:n), so automatic conversion needs a default rule plus review.
3. Don't key rules on section letters (they shifted). Prefer divisions or classes.

## Downloads and sources

* [Eurostat: NACE](https://ec.europa.eu/eurostat/web/nace): overview, guidance and
  [transition page](https://ec.europa.eu/eurostat/web/nace/transition)
* [NACE Rev. 2.1 introductory guidelines (PDF)](https://ec.europa.eu/eurostat/documents/3859598/21633320/KS-GQ-24-007-EN-N.pdf):
  section 4 lists all changes. Explanatory notes start on page 75
* [NACE Rev. 2.1 manual, 2026 edition](https://ec.europa.eu/eurostat/web/products-manuals-and-guidelines/w/ks-01-26-047)
* [Correspondence tables Rev. 2 ↔ Rev. 2.1](https://ec.europa.eu/eurostat/web/nace/correspondence-tables)
* [NACE Rev. 2.1 structure on data.europa.eu](https://data.europa.eu/data/datasets/nace2-1?locale=en)
  and [as linked open data (ShowVoc)](https://showvoc.op.europa.eu/#/datasets/ESTAT_Statistical_Classification_of_Economic_Activities_in_the_European_Community_Rev._2.1._%28NACE_2.1%29/data)
* [CSO Ireland: NACE](https://www.cso.ie/en/methods/classifications/csodatastandardsandclassifications/csostatisticalclassifications/nace-classificationofeconomicactivities):
  structure, explanatory notes and correspondence tables as Excel
* [Delegated Regulation (EU) 2023/137 (consolidated)](https://eur-lex.europa.eu/eli/reg_del/2023/137/2025-03-31/eng) ·
  NACE Rev. 2 manual (Eurostat, 2008)
