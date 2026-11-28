---
title: "The site is now a knowledge base"
date: 2026-11-28
tags: [site-news]
kb: [entity-identifiers/overview, entity-identifiers/siren, reference-data/gleif, instrument-identifiers/isin]
---

This site has been reorganised. The reference material is now a **[knowledge base]({{ '/kb/' | relative_url }})**,
grouped by area of the financial data industry:

{% for s in site.data.sections %}{% assign n = site.kb | where: 'section', s.id | size %}{% if n > 0 %}
* [{{ s.title }}]({{ '/kb/' | append: s.id | append: '/' | relative_url }}): {{ s.summary }}{% endif %}{% endfor %}

Articles are updated in place and show the date of their last change. The blog will carry occasional comments
and notes on what's new. Links to the old post addresses redirect to the new pages.

New in this release: a separate [SIREN]({{ site.baseurl }}{% link _kb/entity-identifiers/siren.md %}) page and starter articles on
[ISIN]({{ site.baseurl }}{% link _kb/instrument-identifiers/isin.md %}), market-data levels and the MT564 notification.
