# Lisbon Weather Dashboard — 10 Fixes

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/weather-dashboard-ten-fixes/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A complete responsive, runnable recreation of the uploaded 56.1-second video, titled **“Ugly → beautiful in 10 fixes.”**

## Source-derived content

The video redesigns a weather dashboard for Lisbon and preserves the same weather data. Its ten named fixes are:

1. **Make it huge** — make the current temperature prominent (`24°`); the video calls out `76px`.
2. **One left edge** — align content to a consistent left edge.
3. **A spacing rhythm** — use `4 · 12 · 8 px only`; the callout reduces `5 gap sizes` to `3`.
4. **One text style** — reduce `5 styles` to `1`; the end slate says no caps, italics or underlines.
5. **One accent** — reduce `4 colours` to `1`; the end slate says white text, one accent.
6. **Readable grey** — improve contrast from `4.9:1` to `6.7:1`.
7. **One icon set** — one consistent style and one size.
8. **Group it** — group hourly and weekly information into cards.
9. **Show, don't list** — replace text-only high/low ranges with visual range bars.
10. **Make it alive** — add a subtle live-sky treatment.

The end slate says: **“Ten fixes. Zero new data.”** It also summarizes spacing as `4 · 12 · 8 px only`, text style as `no caps, italics or underlines`, colour as `white text, one accent`, contrast as `4.9:1 → 6.7:1`, icons as `one style, one size`, and grouping as hourly and weekly in cards. The same forecast is kept while the presentation is refined.

The preview contains the visible example data:
- Lisbon, Tuesday at `14:00`
- `24°`, Partly cloudy, high `27°`, low `18°`
- Hourly: `14:00 24°`, `15:00 25°`, `16:00 26°`, `17:00 25°`, `18:00 23°`, `19:00 21°`
- Weekly rows: Wed `17°–28°`, Thu `18°–26°`, Fri `15°–21°`, Sat `16°–24°`

## Interactions
- Select any of the 10 fixes to highlight the corresponding design pass.
- Toggle BEFORE / AFTER to compare the crowded baseline with the refined dashboard.
- Responsive layout for desktop and mobile.

## Run locally

No dependencies or build step:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Files
- `index.html` — dashboard markup, ten fix controls, weather data
- `styles.css` — visual design, before/after treatment, range bars and live-sky animation
- `app.js` — interactive ten-fix selector and comparison toggle

## Accuracy note
The source video is a visual walkthrough, not a full original HTML/CSS/JS code listing. This is a complete runnable recreation of the visible interface and its ten design decisions, not the original creator's source code. The weather values are illustrative demo data shown in the video; there is no live weather API connection.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
