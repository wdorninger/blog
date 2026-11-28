---
title: "Fuzzy name matching in Postgres"
section: data-management
group: Entity matching
order: 10
summary: Trigram similarity with pg_trgm — the <% operator, GIN trigram indexes and ranking by similarity score.
updated: 2025-11-12
tags: [postgres, pg_trgm, fuzzy-matching, entity-resolution]
related: [reference-data/gleif-lei-csv-fields]
redirect_from: [/fuzzy-matching/]
---

## Postgres
The below shows how fuzzy matching can be done in Postgres using the pg_trgm extension. The example query finds all legal entity names similar to "GOLDEN".

{% highlight sql %}
CREATE EXTENSION IF NOT EXISTS pg_trgm;

SELECT *
  FROM lei_reference_data
 WHERE e_legalname <% 'GOLDEN';
{% endhighlight %}

Result: 

![2025-11-12-fuzzy-matching-query1.png]({{ "/assets/images/2025-11-12-fuzzy-matching-query1.png" | relative_url }})

The above is good however if one looks at the explain plan one sees that it performs a full table scan. To improve performance one can create a trigram 
index on the column being searched. The index will speed up similarity operations like <% and functions like similarity()

{% highlight sql %}
CREATE INDEX lei_reference_data_i003 ON lei_reference_data USING gin (e_legalname gin_trgm_ops);
{% endhighlight %}


Show the similarity score for each match:

{% highlight sql %}
SELECT similarity(e_legalname, 'GOLDENSOURCE'), *
  FROM lei_reference_data
 WHERE e_legalname <% 'GOLDENSOURCE'
 ORDER BY similarity(e_legalname, 'GOLDENSOURCE') desc
{% endhighlight %}

Result:

![2025-11-12-fuzzy-matching-query2.png]({{ "/assets/images/2025-11-12-fuzzy-matching-query2.png" | relative_url }})


