# AI Website Design

Landing page for the AI Website Design service of [ImageWorks Creative](https://www.imageworkscreative.com).

**Live page:** https://imageworksc.github.io/ai-web-design/

A static page in plain HTML, CSS and JavaScript. No build step, no dependencies and no requests to other servers: the font is embedded in the stylesheet and every drawing is inline SVG or CSS.

## Files

| File | What it holds |
| --- | --- |
| `index.html` | The content, the SVG icons and drawings, and the structured data (JSON-LD) |
| `styles.css` | All the styles: the shared ImageWorks system first, then this page's own block |
| `script.js` | The entrance reveals and the before/after slider |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

## View it locally

Open `index.html` in a browser.

## Publish a change

1. Edit the files.
2. If `styles.css` or `script.js` changed, raise the `?v=` number on both links in `index.html`, so browsers do not keep the old copy.
3. Push to `main`. GitHub Pages publishes it, usually within a couple of minutes.

The FAQ appears twice in `index.html`: in the page and in the `FAQPage` structured data in the head. Change both together.

## Design rules

- **Widths:** 1180px when a section has two columns or a grid, 720px when it is a single column of text.
- **Type:** Plus Jakarta Sans. Main heading 48px, section headings 38px (36px in the 720px column), intro text 17px, body text 16px. The headings scale down on small screens.
- **Colors:** navy `#143c66`, blue `#1266b5`, green `#80c34a`, and `#5c9a2e` for green text on white.
- **Corners:** 2px.
- **Motion:** every animation respects the visitor's reduced motion setting.
- **Screens:** checked from 320px phones to 5K monitors.
