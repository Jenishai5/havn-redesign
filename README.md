# HAVN redesign concept

A UX/UI redesign concept for [HAVN](https://havnlife.co), a platform that connects superyacht crew with events, passes and partner venues in port.

This is a concept, not the live HAVN site. Partner names, descriptions, passes and dates come from HAVN's public pages. Values in [brackets] are placeholders.

## Pages

- `index.html`: partners directory, list first with an optional map, category filters
- `el-terreno.html`: partner profile (El Terreno Club) with member passes, a "next available" booking panel and a location map
- `book.html`: mobile-first booking flow: choose a date → join to book → confirmation

## What changed and why

- Guests can browse first and are asked to join only when they book, without losing the session they chose
- Only upcoming dates are shown, in a readable format ("Mon 7 Dec · 13:00")
- Pass cards lead with the offer: who it's for, what's included, price and next start date
- Logos are shown whole instead of cropped banners, and the map is optional instead of filling the page
- One header and footer on every page, a 12 px minimum text size and WCAG AA colour contrast

## Built with

- HTML and CSS: selections, filters, the mobile menu and the booking steps use `:checked`, `:has()`, `:target` and `<details>`
- CSS view transitions between pages, loading skeletons and reduced-motion support
- [Leaflet](https://leafletjs.com) with OpenStreetMap / CARTO tiles for the maps (no API key needed)

## Run locally

Open `index.html` in a browser. It starts on the partners directory. The maps need an internet connection.
