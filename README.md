# Leonida Field Guide

An independent, spoiler-conscious **GTA 6** player guide for PS5 and Xbox Series X|S players. Written in English for an international audience.

**Live site:** https://wangyubo.github.io/gta6-game-guide/

The game launched on November 19, 2026. This site focuses on post-launch questions: the first hours, early money, the map, controls, editions, and the PC situation — without fake leaks, scraped assets, or story spoilers.

## What's inside

| Page | Purpose |
| --- | --- |
| `index.html` | Home: quick-start paths and the full guide index |
| `guides/index.html` | Guide library |
| `guides/beginners-guide.html` | 12 spoiler-free tips for the first hours |
| `guides/money-guide.html` | Verified Chapter 1 money methods |
| `guides/leonida-map.html` | All six regions of Leonida |
| `guides/editions-platforms.html` | Standard vs. Ultimate, platforms, PC status |
| `guides/controls-settings.html` | Inputs and settings worth changing early |
| `guides/story-characters.html` | Official premise and cast, no spoilers |
| `guides/faq.html` | Short, sourced answers to common questions |
| `about.html` | Editorial standards, disclosure, trademark notice |
| `privacy.html` | Plain-English privacy policy |
| `404.html` | Custom not-found page |

SEO and sharing assets include per-page canonicals and Open Graph/Twitter tags, JSON-LD (`WebSite`, `Article`, `FAQPage`, `BreadcrumbList`), `robots.txt`, `sitemap.xml`, and an original 1200×630 social card.

## Tech

No build step, no framework, no dependencies.

- Semantic HTML, one CSS file (`assets/css/style.css`), one small JS file (`assets/js/main.js`).
- Original SVG/CSS artwork only; no Rockstar screenshots or third-party images.
- Hosted on **GitHub Pages** from the `main` branch root.
- `.nojekyll` disables Jekyll processing so files are served as-is.

## Local preview

```bash
cd gta6-game-guide
python3 -m http.server 8000
```

Then open <http://localhost:8000>. There is no compile or install step.

## Deploy

The site is served from `main` / root. To publish changes:

```bash
git add .
git commit -m "Update guides"
git push
```

GitHub Pages rebuilds automatically. No Actions workflow is required.

## Editorial rules

1. **Verify before publishing.** First-party sources (Rockstar Support, Rockstar Newswire, platform stores) take priority. Gameplay claims are checked against launch-window play and dated coverage.
2. **Date every guide.** Update the visible date and `article:modified_time` when content changes.
3. **No story spoilers.** Premise and public character bios only; no endings, twists, or mission outcomes.
4. **Label uncertainty.** "Not announced" is a valid answer. No invented PC dates, leak summaries, or fake payouts.
5. **Original assets only.** Do not add official screenshots, trailer frames, logos, or other copyrighted game art.

## Corrections

Open an issue using the **Guide correction** template:  
https://github.com/WangYuBo/gta6-game-guide/issues/new?template=correction.yml

## Disclaimer

This is an unofficial fan resource. It is not affiliated with, endorsed by, or sponsored by Rockstar Games or Take-Two Interactive. *Grand Theft Auto*, *GTA*, and related marks are trademarks of Take-Two Interactive Software, Inc. All artwork on the site is original; no official game assets are used.

Site content © 2026 Leonida Field Guide.
