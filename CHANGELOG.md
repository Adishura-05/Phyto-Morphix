<h1 align="center">Phyto Morphix Changelog</h1>

<p align="center">
  <a href="#rc-ii">RC II</a> ·
  <a href="#rc-i">RC I</a>
</p>

---

## Release Summary

| Release | Title | Date | Highlights |
|---|---|---|---|
| RC II | Deuteros | 4 Dec 2026 | Loading Bloob animation; smoother rotation and switching; faster background loading; single-file copy in `dist/` |
| RC I | Demeter | 3 Dec 2026 | Cambitronix Mark I and II merged as Phyto Morphix; split HTML, CSS and JS; 3D cutaways of dicot and monocot stem, leaf and root; tissue cards; Compare tables |

---

## RC II

*Deuteros · 4 December 2026*

**Changed**
- Loading screen now plays the "Loading Bloob" animation by JuanMakes; the 3D bead loader and its model are removed.
- Code-built models (dicot root, monocot stem, monocot root) are built in small steps, so the loading animation and the page keep moving.
- Background loading starts as soon as the first model shows and loads every view in turn; it pauses while the screen is being touched.
- Lighter materials and fewer polygons on the code-built models; root hairs drawn as one object; label checks use simple stand-in shapes.
- Phones and small screens use smaller cell textures and a capped resolution.
- The hidden model stops drawing while the loading screen shows; the old model fades instead of blurring.

**Added**
- `dist/Phyto-Morphix.html`: the whole app merged into one file for offline sharing.
- lottie-web (MIT) to play the loading animation.
- Credit for "Loading Bloob" by JuanMakes on the loading screen, in the © panel and in the README.

**Fixed**
- Pauses of up to 0.8 s while rotating, tapping bubbles or switching views during background loading.
- A model requested while it was still loading in the background is no longer built twice.
- Each model is prepared on the graphics card before it appears, so it no longer stutters as it pops in.
- Leftover code from the old footer and the unused stem vs root table removed.

---

## RC I

*Demeter · 3 December 2026*

First release of Phyto Morphix. It succeeds Cambitronix Mark I (monocot stem and root, 28 August 2026) and Cambitronix Mark II (dicot stem and root), now merged and retired.

**Changed**
- Cambitronix Mark I (monocot) and Mark II (dicot) merged into one repository as Phyto Morphix, with the tagline "Architecture of the plant body"; the Mark I and Mark II repositories are retired.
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
- Loading animation (Loader by tamminen) between views; other models load in the background while the app is idle.
- Credits panel with © attribution for every model.

**Fixed**
- Scientific review of every tissue card: passage cells, pericycle, Casparian strip walls, root hair zone, cambium and conjunctive tissue wording corrected; NCERT differences noted.
- Wide models zoom out on phones so nothing is cut off.

---

<p align="center"><sub><a href="README.md">README</a> · <a href="https://phyto-morphix.stark-kodex.workers.dev">Launch the Simulator</a></sub></p>
