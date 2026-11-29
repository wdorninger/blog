---
title: "Crypto-asset regulation: MiCA and the GENIUS Act"
section: regulatory
group: Markets
order: 28
summary: "The EU Markets in Crypto-Assets Regulation (fully applicable since December 2024, transition ended 1 July 2026) and the US GENIUS Act for payment stablecoins (effective 18 January 2027): token categories, issuer and service-provider rules, and the reference data for crypto-assets: DTI (ISO 24165), white papers, LEI and the travel rule."
updated: 2026-11-29
tags: [crypto, mica, genius-act, stablecoins, dti, reference-data]
related: [instrument-identifiers/overview, instrument-identifiers/derivative-identifiers, regulatory/eu-amlr-amla, regulatory/regulatory-calendar]
---

Crypto-assets now have their own rulebooks in both the EU and the US. For reference data, the key change is
that tokens need **standard identifiers**, **issuer identifiers** and **regulatory classifications**, as
securities do.

## EU: MiCA

| | |
|---|---|
| Regulation | **Markets in Crypto-Assets** (MiCA), Regulation (EU) **2023/1114** |
| Applies | Stablecoin rules from 30 June 2024; everything else from **30 December 2024** |
| Transition | Existing service providers could continue under national regimes until **1 July 2026** at the latest. That transition has ended |
| Register | ESMA interim MiCA register of white papers, issuers and CASPs |

### Token categories

| Category | Definition | Main rules |
|---|---|---|
| **E-money token (EMT)** | References one official currency (for example a EUR or USD stablecoin) | Issuer must be a bank or e-money institution. Redemption at par |
| **Asset-referenced token (ART)** | References other assets or a basket | Authorisation, reserve, own funds. Stricter rules if "significant" |
| **Other crypto-assets** | For example bitcoin, ether, utility tokens | **White paper** filed with the authority. Rules for CASPs that offer them |

Crypto-assets that are financial instruments (tokenised shares or bonds) stay under **MiFID II**, not MiCA.

**Crypto-asset service providers (CASPs)** need authorisation and can passport across the EU. The **Transfer
of Funds Regulation** ("travel rule") requires originator and beneficiary information on crypto transfers
from 30 December 2024. See [AMLR]({{ site.baseurl }}{% link _kb/regulatory/eu-amlr-amla.md %}).

## US: GENIUS Act

| | |
|---|---|
| Law | **Guiding and Establishing National Innovation for U.S. Stablecoins Act**, signed **18 July 2025** |
| Scope | **Payment stablecoins**: tokens designed to be redeemed for a fixed amount of money |
| Effective | **18 January 2027** (18 months after enactment, as the rules came later than 120 days before that date) |
| Rules | OCC final rule issued 21 October 2026. FDIC, Federal Reserve, NCUA and Treasury (AML and sanctions) rules to follow |

Key points:

* Only **permitted payment stablecoin issuers** (bank subsidiaries, OCC-licensed non-banks, or state-licensed
  issuers below $10 billion) may issue in the US.
* **1:1 reserves** in cash, deposits, short Treasury bills, Treasury repo and money-market funds, with
  **monthly** public reserve reports examined by an accountant.
* Payment stablecoins are **not securities or commodities**, and issuers may not pay interest.
* Issuers are financial institutions under the Bank Secrecy Act (AML and sanctions programmes, including the
  ability to freeze tokens).

Market structure legislation for other crypto-assets (SEC vs CFTC jurisdiction, the CLARITY Act) was still in
Congress in 2026.

## Reference data for crypto-assets

| Item | Standard and notes |
|---|---|
| **Digital Token Identifier (DTI)** | **ISO 24165**, issued by the DTI Foundation (DTIF). A 9-character code per token and per blockchain implementation. Used in MiCA white papers and EMIR/MiFIR reporting where no ISIN exists |
| **ISIN** | Some tokens and crypto ETPs also get ISINs. ANNA and DTIF link ISINs to DTIs |
| **Issuer LEI** | Required in MiCA white papers for legal-entity issuers and offerors |
| **Classification** | EMT, ART or other (MiCA); payment stablecoin (GENIUS Act); CFI codes for tokenised instruments |
| **Blockchain / network** | The same token on several chains has several contract addresses: store each with the chain |
| **Reserve data** | For stablecoins: reserve composition and attestations by date |
| **White paper** | MiCA white papers are filed in **machine-readable iXBRL** using ESMA's taxonomy |

See [instrument identifiers]({{ site.baseurl }}{% link _kb/instrument-identifiers/overview.md %}).

## Sources

[EUR-Lex: MiCA (EU) 2023/1114](https://eur-lex.europa.eu/eli/reg/2023/1114/oj/eng) ·
[ESMA: Markets in Crypto-Assets Regulation](https://www.esma.europa.eu/esmas-activities/digital-finance-and-innovation/markets-crypto-assets-regulation-mica) ·
[The Block: OCC final rule implementing the GENIUS Act (October 2026)](https://theblock.co/news/regulation/2026-10-21-occ-final-rule-implementing-trump-signed-genius-act-421470) ·
[Sullivan & Cromwell: GENIUS Act enacted](https://www.sullcrom.com/SullivanCromwell/_Assets/PDFs/Memos/GENIUS-Act-Enacted.pdf) ·
[DTI Foundation](https://dtif.org/) · ISO 24165.
