<p align="center">
  <img src="assets/banner.png" alt="Phyto Morphix, Interactive 3D Plant Anatomy" width="100%">
</p>

<h1 align="center">Phyto Morphix</h1>

<p align="center"><i>Architecture of the plant body</i></p>

<p align="center"><b><a href="https://phyto-morphix.stark-kodex.workers.dev">Launch the Simulator</a></b></p>

<p align="center">
  <a href="#about">About</a> ·
  <a href="#screenshots">Screenshots</a> ·
  <a href="#structures">Structures</a> ·
  <a href="#controls">Controls</a> ·
  <a href="#offline-use">Offline Use</a> ·
  <a href="#technology">Technology</a> ·
  <a href="#credits">Credits</a> ·
  <a href="#releases">Releases</a> ·
  <a href="#license">License</a>
</p>

---

## About

Phyto Morphix is an interactive plant anatomy explorer for biology classrooms. Each organ of a dicot and a monocot plant is shown as a 3D cutaway that students can rotate, zoom and take apart tissue by tissue; every tissue opens a card with where it lies and what it does.

| Section | What it teaches |
|---|---|
| Model | The organ as a 3D transverse and longitudinal cutaway, with numbered bubbles on every tissue |
| Tissues | Each tissue's location and function, opened by tapping a bubble or a row |
| Compare | Dicot against monocot for the open organ: stem, leaf or root |

It runs in any modern browser on phones, tablets, laptops and classroom smart panels, or offline from a single HTML file.

Phyto Morphix succeeds Cambitronix Mark I (monocot stem and root) and Mark II (dicot stem and root), which have been merged and retired; the combined app is rebuilt in 3D and extended to leaves.

## Screenshots

<table>
  <tr>
    <td width="50%"><img src="assets/screenshots/screen-1.jpg" alt="Dicot stem with all labels"><br><sub><b>1 · Dicot Stem</b> · vascular bundles in a ring, all labels</sub></td>
    <td width="50%"><img src="assets/screenshots/screen-2.jpg" alt="Dicot leaf with palisade mesophyll selected"><br><sub><b>2 · Dicot Leaf</b> · palisade mesophyll and its function</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="assets/screenshots/screen-3.jpg" alt="Dicot root section with all labels"><br><sub><b>3 · Dicot Root</b> · tetrarch, exarch xylem and Casparian strips</sub></td>
    <td width="50%"><img src="assets/screenshots/screen-4.jpg" alt="Focus mode on xylem in the dicot stem"><br><sub><b>4 · Focus Mode</b> · hold a bubble to isolate one tissue</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="assets/screenshots/screen-5.jpg" alt="Monocot stem with vascular bundles selected"><br><sub><b>5 · Monocot Stem</b> · scattered, closed vascular bundles</sub></td>
    <td width="50%"><img src="assets/screenshots/screen-6.jpg" alt="Monocot leaf with bulliform cells selected"><br><sub><b>6 · Monocot Leaf</b> · bulliform cells roll the leaf</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="assets/screenshots/screen-7.jpg" alt="Monocot root with all labels"><br><sub><b>7 · Monocot Root</b> · polyarch xylem around a large pith, close up</sub></td>
    <td width="50%"><img src="assets/screenshots/screen-8.jpg" alt="Dicot versus monocot leaf comparison table"><br><sub><b>8 · Compare</b> · dicot vs monocot leaf</sub></td>
  </tr>
</table>

## Structures

| Structure | What You See | Tap to Explore |
|---|---|---|
| Dicot Stem | Epidermis to pith; open, collateral bundles in a ring | Sclerenchyma cap, phloem, cambium, endarch xylem, medullary rays |
| Dicot Leaf | Dorsiventral blade with a midrib vein | Cuticle, trichomes, palisade and spongy mesophyll, bundle sheath, stomata on the lower side |
| Dicot Root | Tetrarch root in the zone of maturation | Root hairs, endodermis with Casparian strips, passage cells, pericycle, exarch xylem |
| Dicot Root Tip | Growing tip from root cap to root-hair zone | Root cap, apical meristem, developing xylem and phloem |
| Monocot Stem | Maize-type stem with scattered bundles | Sclerenchyma hypodermis, ground tissue, skull-shaped bundle, water-containing cavity |
| Monocot Leaf | Isobilateral blade with parallel veins | Bulliform cells, dumbbell guard cells, undivided mesophyll, Kranz bundle sheath |
| Monocot Root | Polyarch root with a large pith | Sclerenchymatous conjunctive tissue, U-shaped endodermis, many xylem groups |

**Concepts:** Tissue Systems · Vascular Bundle Types · Endarch and Exarch Xylem · Casparian Strip · Dorsiventral and Isobilateral Leaves · Kranz Anatomy

## Controls

| Control | Function |
|---|---|
| Dicot · Monocot switch | Change the plant group; the open organ stays the same |
| Stem · Leaf · Root · Tip | Change the organ (Tip appears for dicots) |
| Drag, pinch, scroll | Rotate and zoom the model |
| Tap a bubble or a row | Open the tissue's card and turn the view to it |
| Hold a bubble | Focus mode: hides every other label |
| All labels | Show every label with its callout line |
| Rotate · Reset | Auto-rotate; return to the starting view |
| Tissues · Compare | Tissue list, or the dicot vs monocot table |
| © | Credits |

## Offline Use

The app needs no internet: fonts, three.js and every 3D model ship with it. For a single file, copy `dist/Phyto-Morphix.html` to a phone, a laptop or a USB stick and open it in any browser; otherwise keep `index.html` together with `css/` and `js/`.

## Technology

HTML · CSS · JavaScript · WebGL · three.js · glTF · Canvas 2D · Cloudflare Pages

<details>
<summary><b>Project files</b></summary>

| File | Contents |
|---|---|
| `index.html` | Page layout: header, model card, tissue card, credits |
| `css/style.css` · `css/fonts.css` | Styles; IBM Plex Sans embedded for offline use |
| `js/app.js` | Views, tissue data, labels, focus mode, Compare tables, loader, switching |
| `js/models/` | `cellkit.js` (shared cell textures) and the generators for the dicot root, monocot stem and monocot root |
| `js/data/models.js` · `js/data/loader.js` | The four downloaded models, compressed and embedded; the Lottie loading animation |
| `js/vendor/three.min.js` · `js/vendor/lottie_light.min.js` | three.js r170 with the glTF loader and meshopt decoder; lottie-web light for the loading animation |
| `dist/Phyto-Morphix.html` | The whole app merged into one file for offline sharing |
| `assets/banner.png` · `assets/screenshots/` | Banner and screenshots |
| `CHANGELOG.md` · `RELEASE_NOTES.md` | Release history and notes for the latest release |

</details>

## Credits

| Contributor | Role |
|---|---|
| Aditya Sai Prasad, M.Sc Agri Entomology (ASRB NET) | Concept and Science |
| Anthropic Claude Opus 5.5 | Development |
| OpenAI Astra 6 | Image Generation |
| Perplexity Sonar 2 | Scientific Reasoning |

<details>
<summary><b>3D models</b></summary>

| Asset | Model | Creator | Licence |
|---|---|---|---|
| Dicot stem | [dicot-stem](https://sketchfab.com/3d-models/dicot-stem-fe8ef6fb9202430e8e51150cd362b5e0) | [swhylina1](https://sketchfab.com/swhylina1) | CC BY 4.0 |
| Dicot leaf | [Dicot-leaf](https://sketchfab.com/3d-models/dicot-leaf-39a6f02f8c12405ab3ca92772c784d1f) | [swhylina1](https://sketchfab.com/swhylina1) | CC BY 4.0 |
| Monocot leaf | [Monocot-leaf](https://skfb.ly/oGR7M) | [swhylina1](https://sketchfab.com/swhylina1) | CC BY 4.0 |
| Dicot root tip | [Root Structure](https://skfb.ly/oSPps) | [arloopa](https://sketchfab.com/arloopa) | CC BY 4.0 |

The built-in text labels were removed from the stem, leaf and root-tip models and replaced with the app's own bubbles; all models were compressed for the browser. The dicot root, monocot stem and monocot root were built in code, with [Internal Root Structure](https://skfb.ly/oSPrN) by arloopa and swhylina1's [Monocot stem](https://sketchfab.com/3d-models/monocot-stem-72557ed4ff5442e7958ae25463271c47) and [monocot-root](https://sketchfab.com/3d-models/monocot-root-ee7728aa78584fb5bd3bd1433d5572e9) used as visual references only. Licence: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

</details>

<details>
<summary><b>Animation</b></summary>

| Asset | Animation | Creator | Licence |
|---|---|---|---|
| Loading screen | Loading Bloob (2019) | [JuanMakes](https://lottiefiles.com/JuanMakes) | Lottie Simple License |

</details>

<details>
<summary><b>Libraries and fonts</b></summary>

| Component | Licence |
|---|---|
| three.js r170 | MIT |
| meshoptimizer decoder | MIT |
| lottie-web | MIT |
| IBM Plex Sans | SIL OFL 1.1 |

</details>

## Releases

| Release | Title | Date |
|---|---|---|
| [RC II](CHANGELOG.md#rc-ii) | Deuteros | 4 Dec 2026 |
| [RC I](CHANGELOG.md#rc-i) | Demeter | 3 Dec 2026 |

## License

Code distributed under the GNU General Public License v3.0 (GPL-3.0). 3D models keep their own Creative Commons licences (see Credits).

---

<p align="center"><sub><a href="https://github.com/Dray-Ashcroft/Phyto-Morphix">GitHub</a> · <a href="https://codeberg.org/Dray-Ashcroft/Phyto-Morphix">Codeberg</a> | Hosted on Cloudflare Pages</sub></p>
