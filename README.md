# Leonida Field Guide

An independent, spoiler-conscious **GTA 6** player guide for PS5 and Xbox Series X|S players. Written in English for an international audience.

**Live site:** https://muguangling.com/gta6-game-guide/

The game launched on November 19, 2026. This site focuses on post-launch questions: the first hours, early money, the map, controls, editions, and the PC situation — without fake leaks, scraped assets, or story spoilers.

## What's inside

| Page | Purpose |
| --- | --- |
| `index.html` | Home with help, chapter preparation, and settings entry points |
| `help/index.html` | Help directory with three launch scenarios |
| `help/chapter-2-no-new-mission.html` | Missing Chapter 2 missions or phone calls |
| `help/car-repair-prompt.html` | Missing car repair menus or prompts |
| `guides/index.html` | Guide library |
| `guides/beginners-guide.html` | 12 spoiler-free tips for the first hours |
| `guides/money-guide.html` | Early money routes and an interactive Chapter 1 carryover check |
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

- Semantic HTML, one CSS file (`assets/css/style.css`), a shared script (`assets/js/main.js`), and a help-page script (`assets/js/help.js`).
- Original SVG/CSS artwork only; no Rockstar screenshots or third-party images.
- Hosted on **GitHub Pages** from the `main` branch root.
- `.nojekyll` disables Jekyll processing so files are served as-is.

## Local preview

```bash
cd gta6-game-guide
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open <http://localhost:8000>. There is no compile or install step.

## Deploy

The site is served from `main` / root. Stage only the files you want to publish. Research notes kept in the working copy should stay out of the public site.

```bash
git status --short
git add -p
git diff --cached --stat
git commit -m "Update guides"
git push
```

GitHub Pages rebuilds automatically. Stage any new public files by name. No Actions workflow is required.

## Chapter 1 money check pilot

The money guide uses native disclosure controls, so readers can use the check even with JavaScript disabled. The pilot starts on December 1, 2026. The owner confirmed there was no historical Search Console data and submitted the project sitemap. Record incoming observations from this starting point.

1. The owner checked [Google Search Console](https://search.google.com/search-console) and found no historical data. Use the URL-prefix property `https://muguangling.com/gta6-game-guide/` to review incoming queries, clicks, impressions, and indexing.
2. The owner submitted [the project sitemap](https://muguangling.com/gta6-game-guide/sitemap.xml). After publishing, the URL Inspection tool can check the updated [money guide](https://muguangling.com/gta6-game-guide/guides/money-guide.html) and request indexing.
3. [Umami Cloud](https://cloud.umami.is/) is configured on the homepage, help directory, two help articles, and money guide for `muguangling.com`. It records pageviews and one `chapter-money-check-opened` event per page load after an answer is opened. The event contains no answer text or selection. Search parameters and URL fragments are excluded, and the tracker respects the browser's Do Not Track preference. Local previews are excluded by the domain setting. Check the dashboard after publication and exclude deployment checks when reviewing real visitor activity.
4. At 14 days, compare indexing and relevant search impressions against the baseline. At 30 days, review relevant clicks and money check usage. Around 30 relevant search clicks can justify a clearly priced $7 interest test. Use about five explicit price acceptances as the signal to prepare a sample and talk to players.
5. At 60 days, look for about 15 distinct people who accepted the price and three of five target players who can name a step the original route sample saves them. Only then consider selling it. If it launches, use three completed, unrefunded orders within 30 days as a signal to keep testing.

The pilot starts at $0. Cap initial spending at $30, development at eight hours, and maintenance at one hour per week.


## Help pages

[The launch checklist](TASKS.md) records implementation, verification, review, and deployment.

- Native HTML carries all help text and source links. Topic names are inside expandable details. External source pages carry spoiler warnings.
- Each help article stores only known checked step IDs in its own `lfg-help:v1:` local-storage key. Clear my checkmarks removes that page's record. Blocked storage keeps checkmarks for the current visit.
- `help-check-used` records the first checkbox interaction per page load. Feedback records one of `help-feedback-helpful`, `help-feedback-still-stuck`, and `help-feedback-changed` once per page load. Page address distinguishes articles. Step IDs, selections and saved progress are excluded from events.
- The tracker excludes local previews and respects Do Not Track. Feedback marked on a page does not prove its event reached the dashboard. Browser blocking and network failures can reduce counts.
- These are self-reported helpfulness signals. Count feedback responses alongside their sample size. A missing event does not show a failed fix.
- For an update, check the linked official patch notes and original reports. Record the date and platform. Set current-version reproduction to unverified unless it was actually reproduced. Official broad fixes do not confirm the resolution of an unnamed issue.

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
