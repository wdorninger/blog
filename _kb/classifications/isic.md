---
title: "ISIC: International Standard Industrial Classification"
section: classifications
group: Industry
order: 30
summary: The UN reference classification of economic activities that NACE and most national schemes derive from, covering its four levels and coding, the 22 sections of ISIC Rev. 5, what changed from Rev. 4, counts per revision, and where to download structures and correspondence tables.
updated: 2026-11-29
tags: [isic, un, unsd, industry-classification, statistics]
related: [classifications/industry-classifications, classifications/nace, classifications/naics]
---

The **International Standard Industrial Classification of All Economic Activities (ISIC)** is maintained by
the **UN Statistics Division (UNSD)**. It is the international reference for classifying **economic
activities** (of establishments and enterprises) in statistics. Most countries use ISIC directly or a national
classification derived from it, and the EU's [NACE]({{ site.baseurl }}{% link _kb/classifications/nace.md %})
is built on it.

## At a glance

| | |
|---|---|
| Owner | UN Statistics Division. Revisions endorsed by the UN Statistical Commission (UNSC) |
| Current version | **ISIC Rev. 5**: structure endorsed at the 54th UNSC session (2023). The full package (explanatory notes, introduction, implementation plan) was endorsed in 2024 |
| Previous | Rev. 4 (2006, published 2008), Rev. 3.1 (2002), Rev. 3 (1989), Rev. 2 (1968), Rev. 1 (1958), original 1948 |
| Levels | Section (letter) › Division (2 digits) › Group (3) › Class (4) |
| Coding | `A`, `01`, `011`, `0111`: no dots (NACE adds the dot) |
| Licence | Free |

## Structure and counts

The digits nest: the first two identify the division, the first three the group, all four the class. Sections
use capital letters so that more than 10 top-level categories fit without a fifth level.

| | Rev. 3 | Rev. 4 | Rev. 5 |
|---|---|---|---|
| Sections | 17 | 21 | **22** |
| Divisions | 60 | 88 | **87** |
| Groups | 159 | 238 | **258** |
| Classes | 292 | 419 | **463** |

Some divisions are not subdivided (for example division 39, remediation, has a single group and class), so
the class code is often the division code padded with zeros.

## ISIC Rev. 5 sections

| | Section |
|---|---|
| A | Agriculture, forestry and fishing |
| B | Mining and quarrying |
| C | Manufacturing |
| D | Electricity, gas, steam and air conditioning supply |
| E | Water supply; sewerage, waste management and remediation activities |
| F | Construction |
| G | Wholesale and retail trade |
| H | Transportation and storage |
| I | Accommodation and food service activities |
| J | Publishing, broadcasting, and content production and distribution activities *(new)* |
| K | Telecommunications, computer programming, consultancy, computing infrastructure and other information service activities *(new)* |
| L | Financial and insurance activities *(was K)* |
| M | Real estate activities *(was L)* |
| N | Professional, scientific and technical activities *(was M)* |
| O | Administrative and support service activities *(was N)* |
| P | Public administration and defence; compulsory social security *(was O)* |
| Q | Education *(was P)* |
| R | Human health and social work activities *(was Q)* |
| S | Arts, sports and recreation *(was R)* |
| T | Other service activities *(was S)* |
| U | Activities of households as employers; undifferentiated goods- and services-producing activities of households for own use *(was T)* |
| V | Activities of extraterritorial organizations and bodies *(was U)* |

<div class="notice warn"><b>Letters shifted.</b> Because Rev. 4 section J was split in two, every section
from the old K onwards moved one letter. "Section K" means *Financial and insurance* in Rev. 4 but
*Telecommunications and IT* in Rev. 5. Never store a section letter without the revision.</div>

## Main changes from Rev. 4 to Rev. 5

* **Information and communication split.** Rev. 4 section J became J (publishing, broadcasting, content
  production and distribution: divisions 58–60 plus news agencies) and K (telecoms, programming, consultancy,
  computing infrastructure: divisions 61–63). New group 603 covers news agencies and social network / content
  distribution sites. Wired, wireless and satellite telecoms were merged into one group, 611.
* **Trade.** The **in-store vs online distinction was removed** from retail (old groups 478 and 479 dropped).
  **Division 45** (motor vehicle trade and repair) was eliminated: wholesale went to 46, retail to 47, and
  repair to division 95 in section T.
* **Intermediation** (platforms and agents that match buyers and sellers) gets its own classes in the
  divisions where the service is produced, for example group 554 for accommodation intermediation and class
  3540 for brokers of electricity and gas.
* **Energy.** Electric power class 3510 was split into generation from non-renewable sources (3511),
  generation from renewable sources (3512), and transmission and distribution (3513).
* **Manufacturing detail**, for example solar cells and panels (2611), beer and malt split (1103 / 1104),
  and wooden vs other furniture (3101 / 3102).
* **Remediation** explicitly includes carbon capture and storage.

## Relationships

```
ISIC Rev. 5 ──► NACE Rev. 2.1 (EU)   identical sections and divisions; NACE adds groups/classes
           ──► national versions (most countries)
           ◄─► NAICS (North America)  own structure; Census Bureau publishes concordances
```

UNSD publishes correspondence tables between ISIC and NACE, NAICS (US), JSIC (Japan), the US SIC and the CPC
product classification, as well as between ISIC revisions.

## Downloads

* [ISIC page at UNSD](https://unstats.un.org/unsd/classifications/Econ/ISIC): manuals, structures, explanatory notes
* [ISIC Rev. 5 structure (CSV)](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/ISIC_Rev_5_english_structure.csv)
* [ISIC Rev. 5 introduction (PDF)](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/ISIC5_Intro_11Mar2024.pdf)
  (part four lists all the changes)
* [ISIC Rev. 4 → Rev. 5 correspondence table (Excel)](https://unstats.un.org/unsd/classifications/Econ/tables/ISIC/ISIC_Rev4_to_ISIC_Rev5_Correspondence_Table-17Jan2025.xlsx)
* [ISIC Rev. 4 structure](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/ISIC_Rev_4_english_structure.Txt)

## Sources

UNSD ISIC page and ISIC Rev. 5 introduction (structure, counts, changes) · UNSD workshop material on ISIC
Rev. 5 (counts by revision) · UNSC 54th and 55th session reports.
