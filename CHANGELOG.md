<h1 align="center">Phyto Morphix Changelog</h1>

<p align="center">
  <a href="#rc-i">RC I</a>
</p>

---

## Release Summary

| Release | Title | Date | Highlights |
|---|---|---|---|
| RC I | Demeter | 3 Dec 2026 | Cambitronix Mark I and II merged as Phyto Morphix; split HTML, CSS and JS; 3D cutaways of dicot and monocot stem, leaf and root; tissue cards; Compare tables |

---

## RC I

*Demeter · 3 December 2026*

First release of Phyto Morphix. It merges [Cambitronix Mark I](https://github.com/Dray-Ashcroft/Cambitronix-Mark-I) (monocot stem and root, 28 August 2026) and [Cambitronix Mark II](https://github.com/Dray-Ashcroft/Cambitronix-Mark-II) (dicot stem and root) into one app.

**Changed**
- Cambitronix Mark I (monocot) and Mark II (dicot) merged into one repository as Phyto Morphix, with the tagline "Architecture of the plant body".
- Flat transverse-section diagrams replaced by rotatable 3D cutaways showing both transverse and longitudinal faces.
- New two-card layout: the model on one side, the tissue list and comparison on the other; IBM Plex Sans throughout, embedded so it works offline.
- Glass Dicot · Monocot switch with plant icons and a bouncy thumb; Stem · Leaf · Root selector on the model card.
- Code split into `index.html`, `css/`, `js/app.js`, `js/models/`, `js/data/` and `js/vendor/`.

**Added**
- Dicot leaf and monocot leaf models (swhylina1), completing stem, leaf and root for both groups.
- Dicot stem model (swhylina1) and dicot root tip model (arloopa).
- Dicot root, monocot stem and monocot root built in the app, with realistic raised cells, peeled skin, raised vessels and textbook tissue layouts.
- 67 numbered tissue bubbles: tap for a card with location and function, hold for focus mode, or turn on All labels.
- Compare tab: dicot vs monocot stem, leaf and root.
- Loading animation (tamminen) between views; models load in the background so later switches are instant.
- Credits panel with © attribution for every model.

**Fixed**
- Scientific review of every tissue card: passage cells, pericycle, Casparian strip walls, root hair zone, cambium and conjunctive tissue wording corrected; NCERT differences noted.
- Wide models zoom out on phones so nothing is cut off.

---


<p align="center"><sub><a href="README.md">README</a> · <a href="https://phyto-morphix.stark-kodex.workers.dev">Launch the Simulator</a></sub></p>
