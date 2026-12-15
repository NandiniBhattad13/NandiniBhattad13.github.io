---
layout: page
permalink: /publications/
title: publications
description:
nav: true
nav_order: 2
---

<!-- _pages/publications.md -->

{% comment %}
  To list peer-reviewed papers later, add their entries to _bibliography/papers.bib
  without preprint={true}, and add a section above Preprints like this one,
  using the query @*[preprint!=true]*
{% endcomment %}

## Preprints

<div class="publications">
  {% bibliography --group_by none --query @*[preprint=true]* %}
</div>
