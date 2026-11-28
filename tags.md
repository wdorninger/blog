---
layout: default
title: Tags
permalink: /tags/
---
{%- assign all = site.kb | concat: site.posts -%}
{%- assign names = '' | split: '' -%}
{%- for d in all %}{% for t in d.tags %}{% assign names = names | push: t %}{% endfor %}{% endfor -%}
{%- assign names = names | uniq | sort_natural -%}
<div class="article-head">
  <h1 class="page-title">Tags</h1>
  <p class="lede">Every knowledge-base article and blog post, by tag.</p>
</div>
<div class="tag-index">{% for t in names %}<a class="tag" href="#{{ t | slugify }}">{{ t }}</a>{% endfor %}</div>
{%- for t in names %}
<section class="tag-section" id="{{ t | slugify }}">
  <h2 class="block-title">{{ t }}</h2>
  {%- assign items = all | where_exp: 'd', 'd.tags contains t' %}
  {% include article-list.html items=items section=true %}
</section>
{%- endfor %}
