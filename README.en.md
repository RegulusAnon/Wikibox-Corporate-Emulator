# Wikibox Corporate Emulator

**🌐 [Português](README.md) · [English](README.en.md) · [Español](README.es.md) · [Français](README.fr.md) · [Русский](README.ru.md)**

> **Powered by Patheon Team**

A **100% static** visual editor for infoboxes **and complete wiki-style pages** of companies, private organizations, corporations, holdings, conglomerates, startups and similar entities, in the classic style of MediaWiki-based encyclopedias.

No backend, no build step, no server: just HTML + CSS + vanilla JavaScript. It runs straight from GitHub Pages or by opening an `index.html` in your browser.

🌐 Interface in **Português (BR)**, **English**, **Español**, **Français** and **Русский**.

---

## 🔗 Try it online

**▶ [Open the editor in English](https://regulusanon.github.io/Wikibox-Corporate-Emulator/en/)**

| Language | Link |
|---|---|
| 🇬🇧 English | https://regulusanon.github.io/Wikibox-Corporate-Emulator/en/ |
| 🇧🇷 Português (BR) | https://regulusanon.github.io/Wikibox-Corporate-Emulator/pt/ |
| 🇪🇸 Español | https://regulusanon.github.io/Wikibox-Corporate-Emulator/es/ |
| 🇫🇷 Français | https://regulusanon.github.io/Wikibox-Corporate-Emulator/fr/ |
| 🇷🇺 Русский | https://regulusanon.github.io/Wikibox-Corporate-Emulator/ru/ |

Home page (detects your browser language): https://regulusanon.github.io/Wikibox-Corporate-Emulator/

---

## ✨ Features

### Company infobox
- Real-time preview that closely matches classic company infoboxes (`#a2a9b1` borders, `#f8f9fa` background, 88% font, 22em width, bold labels, bullet-free lists, ▲▼■ trend markers).
- **Every aspect of the company**: names (official, trade, native, romanized, former), logo and image, type, listing, ISIN, industry, predecessor/successor, founding date (with automatic elapsed time), founders, closure, headquarters, locations, area served, key people, products, brands, services, production, owners, members, parent company, divisions, subsidiaries, slogan, website and notes.
- **Editable financials**, each with value, year and trend: **number of employees**, revenue, operating income, EBITDA, **net income**, **market cap**, **net worth**, assets under management, total assets and **total equity**.
- Dynamic lists (add, remove, reorder; pasting several lines creates several items).
- Custom fields (rows, section headers, free text) at any position.
- Editable labels, and **hide any row** without deleting its data.
- Appearance: box language, width, font size, alignment, title and header colors.

### Full wiki page (pseudo-page)
- Emulates an encyclopedia page: site header with name and tagline (default: *Corpopedia*), search box, title, Article/Talk and Read/Edit/View history tabs, origin line, side table of contents, sections and subsections, categories and a footer with the last-edited date.
- Everything is editable: site name, tagline, title, hatnote, introduction, sections (`==` / `===`), categories and footer.
- **Generate page from company data** writes a draft article (introduction, History, Operations, Leadership, Finances with a figures table, Corporate structure, navigation box and categories) in the box language.
- Text supports paragraphs, lists (`*`, `#`), internal/external links, bold and italics.

### Logo maker
- Built-in tool to design the company logo as SVG: 20 original symbols or a monogram, 8 shapes (circle, hexagon, shield…) filled or outlined, name and tagline with 10 fonts, bold, uppercase and letter spacing, free colors and 4 layouts.
- **Surprise me** button, preview on light and dark backgrounds, **SVG** or **PNG** download, and one-click use in the infobox (the logo can be reopened and edited later).
- Works in every image field: main logo, additional infoboxes and captioned images.

### Additional boxes
- **Extra infobox** (title, colors, image, rows and headers), **notice box** (6 styles), **pull quote**, **captioned image**, **table** (wikitable style) and **navigation box**.
- Each box can go in the introduction, in any section or at the bottom of the article.

### Fully editable footnotes bar
- Footnote list with key, type (**Reference [1]** or **Note [a]**) and text.
- Cite anywhere (text, infobox, boxes) with `{{ref|key}}`, or write `<ref>source</ref>`, `<ref name="x">…</ref>`, `<ref name="x"/>` and `{{efn|note}}` directly.
- Automatic numbering in citation order, back-links (^ a b), **Notes** and **References** sections with editable titles, column layout, and an option to list footnotes that are never cited.

### Export and storage
- **PNG** of the infobox or of the whole page (1× to 4×).
- Standalone **HTML** page (a single file with embedded styles).
- **Wikitext**: `{{Infobox company}}`, generic `{{Infobox}}` or the **full article** (sections, `<ref>`, `{{Reflist}}`, `{{Notelist}}`, `{{Ambox}}`, `{{Quote box}}`, tables, `{{Navbox}}` and categories).
- **JSON**: autosave, named saves in the browser, import/export and drag-and-drop. Shortcut: `Ctrl/Cmd + S`.
- Light/dark preview, zoom and responsive layout (on phones the box spans the full width).

### Examples
- Original and fictional: **Pantheon Industries Corp** (translated into all 5 languages), **Aurora Holdings S.A.**, **Nimbus Labs**.
- Franchise-inspired (fan-made): **Arasaka**, **Militech** (*Cyberpunk*) and **Atlas Corporation** (*Call of Duty*).

## 💻 Run locally

Open `en/index.html` (or another language) in your browser, or start a simple server:

```bash
python3 -m http.server 8000
```

## 📁 Structure

```
.
├── index.html                 # language picker / redirect
├── pt/ en/ es/ fr/ ru/        # the editor in each language (index.html)
├── assets/
│   ├── css/
│   │   ├── app.css            # editor interface
│   │   ├── infobox.css        # infobox emulation
│   │   └── page.css           # wiki page, boxes and footnotes emulation
│   ├── js/
│   │   ├── i18n/              # pt.js, en.js, es.js, fr.js, ru.js
│   │   ├── infobox.js         # infobox, footnotes, infobox wikitext
│   │   ├── page.js            # page, boxes, article wikitext, generator
│   │   ├── logo.js          # logo maker
│   │   ├── presets.js         # examples
│   │   └── app.js             # editor logic
│   ├── vendor/html2canvas.min.js   # PNG export (MIT, bundled locally)
│   └── img/favicon.svg
├── .nojekyll
├── LICENSE
└── README*.md
```

### Adding a language
1. Copy `assets/js/i18n/en.js` to `assets/js/i18n/xx.js`, replace `I.en` with `I.xx` and translate it (interface text, box labels, types, page header and generator sentences).
2. Copy `en/` to `xx/`, change `lang="en" data-ui-lang="en"` and add `<script src="../assets/js/i18n/xx.js">` to every page.
3. Add `'xx'` to the `LANGS` list in `assets/js/app.js` and to the detection in the root `index.html`.

## ⚠️ Notes
- Uploaded images are embedded (base64) in the JSON and in `localStorage`; very large images can exceed the browser limit. Use **Export JSON** in that case.
- Images from other sites only appear in the PNG if their server allows CORS.
- The HTML export embeds the styles when the site is served over HTTP (GitHub Pages or a local server). When opened via `file://`, some browsers block reading the styles.
- Examples other than Pantheon use English (or Portuguese) data, with labels in the chosen language.
- This is an **independent, unofficial** project with no affiliation to any online encyclopedia or foundation; it uses no third-party logos or trademarks.

## 🙏 Credits
- Inspired by the spirit of the [Wikibox Military Editor](https://github.com/RegulusAnon/wikiboxmileditor).
- PNG export by [html2canvas](https://html2canvas.hertzen.com/) (MIT), bundled in `assets/vendor/`.
- Original examples (Pantheon, Aurora, Nimbus): companies, logos and figures are fictional.
- Franchise-inspired templates (Arasaka, Militech, Atlas Corporation) are unofficial fan-made works. In-universe data was adapted from the [Cyberpunk Wiki](https://cyberpunk.fandom.com/) and the [Call of Duty Wiki](https://callofduty.fandom.com/) (Fandom, CC BY-SA). The emblems are original abstract artwork, not the official logos; all trademarks belong to their respective owners.

## 📄 License
MIT — see [LICENSE](LICENSE).

---

**Powered by Patheon Team**
