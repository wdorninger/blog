---
layout: page
title: Search
permalink: /search/
summary: Search every knowledge-base article and blog post.
sitemap: false
---
<form class="search-page" role="search" onsubmit="return false">
  <input type="search" id="search-input" name="q" placeholder="e.g. SEDOL check digit, SONIA, spot lag" autocomplete="off" aria-label="Search the site">
</form>
<p id="search-status" class="meta" aria-live="polite"></p>
<ol id="search-results" class="search-results"></ol>
<noscript><p>Search needs JavaScript. Browse the <a href="{{ '/kb/' | relative_url }}">knowledge base</a> or <a href="{{ '/tags/' | relative_url }}">tags</a> instead.</p></noscript>
<script src="{{ '/assets/js/search.js' | relative_url }}" data-index="{{ '/search.json' | relative_url }}"></script>
