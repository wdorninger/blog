---
title: "EU AI Act for financial data"
section: regulatory
group: Data standards
order: 56
summary: "What the EU AI Act (Regulation (EU) 2024/1689) means for financial firms: the timeline after the 2026 Digital Omnibus (high-risk obligations from 2 December 2027), the high-risk uses in finance (credit scoring, life and health insurance pricing), the Article 10 data and data-governance requirements, and how they connect to BCBS 239-style data management."
updated: 2026-11-29
tags: [ai-act, ai, data-governance, credit-scoring, eu]
related: [regulatory/bcbs-239, market-data/market-data-quality, data-management/fuzzy-matching, regulatory/regulatory-calendar]
---

The **AI Act** is the EU's horizontal law on artificial intelligence. For banks and insurers, it matters in
two ways: some uses of AI in finance are **high-risk** and must meet strict requirements, and those
requirements are largely about **data quality and governance**.

## Timeline

| Date | What applies |
|---|---|
| 1 Aug 2024 | Entry into force |
| 2 Feb 2025 | **Prohibited practices** (for example social scoring) and AI literacy |
| 2 Aug 2025 | **General-purpose AI** model obligations, governance and penalties |
| 2 Dec 2026 | High-risk systems placed on the market before 2 August 2026 have until this date (per the Omnibus) |
| **2 Dec 2027** | **High-risk systems in Annex III** (including the finance use cases), delayed from August 2026 by the **Digital Omnibus on AI** (adopted July 2026) |
| 2 Aug 2028 | High-risk AI embedded in products under EU product-safety laws |

## High-risk uses in finance (Annex III, point 5)

| Use | Note |
|---|---|
| **Creditworthiness assessment and credit scoring of natural persons** | Except AI used only to detect fraud |
| **Risk assessment and pricing for life and health insurance** | For natural persons |

Not high-risk by default: trading algorithms, market-risk models, AML transaction monitoring, and credit
models for **companies**. They remain subject to sector rules (CRR model rules, MiFID algorithmic trading,
EBA guidelines) and to the general AI literacy and transparency duties.

## Article 10: data and data governance

High-risk systems must be trained, validated and tested on data sets that meet quality criteria:

* **Governance practices** covering design choices, data collection and **origin**, preparation (labelling,
  cleaning, enrichment, aggregation), assumptions, and assessment of availability and suitability.
* Examination for possible **biases** and measures to detect, prevent and mitigate them.
* Identification of **data gaps** and shortcomings, and how to address them.
* Data sets that are **relevant, sufficiently representative**, and as far as possible **free of errors and
  complete** for the intended purpose.
* Account of the **geographical, contextual and behavioural setting** where the system is used.
* Processing of special categories of personal data only where strictly necessary for bias detection, with
  safeguards.

Other requirements: risk management (Art. 9), technical documentation (Art. 11), **record-keeping and logs**
(Art. 12), transparency to deployers (Art. 13), human oversight (Art. 14), and accuracy and robustness
(Art. 15). Banks' existing internal governance can satisfy some of the quality management duties.

## What it means for data teams

1. **Lineage and provenance** for training data: source, extraction date, transformations. The same
   discipline as [BCBS 239]({{ site.baseurl }}{% link _kb/regulatory/bcbs-239.md %}).
2. **Data quality metrics** (completeness, accuracy, representativeness) documented per data set. See
   [market data quality]({{ site.baseurl }}{% link _kb/market-data/market-data-quality.md %}) for the same
   ideas applied to prices.
3. **Versioned data sets** so that a model decision can be reproduced.
4. **Entity resolution** quality matters when customer records are merged. See
   [fuzzy matching]({{ site.baseurl }}{% link _kb/data-management/fuzzy-matching.md %}).
5. **Logs** of inputs and outputs, kept for the required period.

## Sources

[EUR-Lex: AI Act (EU) 2024/1689](https://eur-lex.europa.eu/eli/reg/2024/1689/oj/eng) ·
[European Commission: AI Act](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai) ·
[Gibson Dunn: AI Act Omnibus agreement](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement) ·
[Lewis Silkin: Council gives AI Omnibus final green light](https://lewissilkin.com/insights/2026/07/09/council-of-the-eu-gives-ai-omnibus-final-green-light-102nbb1).
