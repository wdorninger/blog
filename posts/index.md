---
layout: default
title: Blog
permalink: /posts/
---
<div class="article-head">
  <h1 class="page-title">Blog</h1>
  <p class="lede">Occasional comments, news and notes on changes to the knowledge base.</p>
  <div class="meta"><a href="{{ '/feed.xml' | relative_url }}">RSS feed</a></div>
</div>
{%- assign years = site.posts | group_by_exp: 'p', "p.date | date: '%Y'" %}
{%- for y in years %}
<h2 class="year-title">{{ y.name }}</h2>
{% include article-list.html items=y.items date='date' %}
{%- endfor %}
{%- if site.posts.size == 0 %}<p class="muted">No posts yet.</p>{% endif %}
