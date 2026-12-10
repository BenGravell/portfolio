---
permalink: /about
layout: page
title: About Me
show_sidebar: false
---

{% include_relative intro.html %}
{% include_relative journey.html %}
{% include_relative music.html %}
{% include_relative books.html %}
{% include_relative games.html %}
{% include_relative interests.html %}
{% include_relative travelogue.html %}

{% include_relative contact.html %}
<style>
{% include_relative journey-globe.css %}
{% include_relative media-links.css %}
{% include_relative journey-timeline.css %}
{% include_relative media.css %}
{% include_relative interests.css %}
{% include_relative photo-strips.css %}
{% include_relative travelogue.css %}
{% include_relative responsive.css %}
</style>

{% include lightbox.html %}

{% include_relative travelogue-script.html %}
{% include_relative journey-globe-script.html %}
{% include_relative cooperative-touch.html %}

<script>
  // Keep wheel gestures inside maps, including their controls and overlays.
  document.querySelectorAll('.travel-map-shell, #journey-globe').forEach(function (map) {
    map.addEventListener('wheel', function (event) { event.preventDefault(); }, { passive: false });
  });
</script>
