# RyanDanWhite.github.io

Ryan White's site, hosted on GitHub Pages: a recruiter-facing portfolio up front, with his personal start-page tools tucked into a drawer.

Top to bottom:

1. **Sticky navbar:** jump links (About · Projects · Utilities · Fun), GitHub and LinkedIn, a light/dark theme toggle, and the **Workbench** button.
2. **About:** headline, short summary, and LinkedIn / GitHub / Email buttons.
3. **Projects:** a two-column grid of cards from `data/projects.js`.
4. **Utilities:** subnet / CIDR calculator and unit converter.
5. **Fun:** the Fingerprint Mirror, folded until opened.

Plus a hidden Easter egg.

## Workbench

A drawer that slides in from the right with the daily-driver tools: search (Google or Wikipedia), clock with ISO date copy buttons, the RDWNET home link, bookmarks, weather and the scratchpad.

- Open it with the navbar button, `/`, or Ctrl+K (Cmd+K on a Mac). Escape closes it.
- It's closed by default. **Pin open on this device** keeps it open on load in that browser only (saved in `localStorage`).
- On screens 1280 px and wider the page shifts left to make room; on smaller screens it overlays the page.

## Updating the page

Most changes are a data edit, no HTML needed:

| To change | Edit |
|---|---|
| Bookmarks, the home-network link, the Email button | `data/links.js` |
| Project cards | `data/projects.js` (set `hidden: true` to keep a draft off the page) |

Refreshing the project cards is a repeatable procedure: follow [docs/REFRESH.md](docs/REFRESH.md), then run `node scripts/check-public.mjs` before committing.

**This site is public.** Never put internal IP addresses, internal hostnames (other than the one home portal), tokens, account details, family details, employer or application names, or anything from a private repo that isn't meant to be shared in these files.

## Home network

The RDWNET card links to the home dashboard. RDWNET only answers on home Wi-Fi or over Tailscale and signs people in itself, so on a device that is neither, the link won't load. That is by design (RDWNET keeps exposure minimal); this static page cannot authenticate anyone.

## On someone else's device

The scratchpad, weather cache, theme and Workbench pin are stored in that browser's `localStorage`. The footer's **Clear this site's saved data** button removes them.

## Project Structure

```text
RyanDanWhite.github.io/
├── index.html            Navbar, About, Projects, Utilities, Fun, Workbench drawer
├── README.md
├── docs/
│   └── REFRESH.md        How to refresh the project cards safely
├── scripts/
│   └── check-public.mjs  Card schema + public-safety check (Node 18+, no deps)
├── data/
│   ├── links.js          Bookmarks, home-network link, email
│   └── projects.js       Project cards
├── style/
│   └── startpage.css     Dark theme, layout, panel and game styling
└── js/
    ├── homepage.js       Renders bookmarks, projects and Email button; search, date, clear data
    ├── workbench.js      Workbench drawer, pin, shortcuts, light/dark theme
    ├── startpage.js      Clock, ISO copy buttons, scratchpad
    ├── weather.js        Weather, alerts, frost risk, location, caching
    ├── fingerprint.js    Fingerprint Mirror
    ├── units.js          Unit converter
    ├── subnet.js         Subnet / CIDR calculator
    └── breakout.js       Breakout Easter egg
```

## Weather

- **Forecast data:** [Open-Meteo](https://open-meteo.com/) (no API key).
- **Alerts:** [National Weather Service API](https://www.weather.gov/documentation/services-web-api) active alerts for the current point.
- **Frost risk:** a garden-oriented warning computed locally from hourly temperatures, from the current hour onward. When any upcoming hour is at or below 36°F it names the coldest one's night ("tonight", "tomorrow night", "Tuesday night"); a pre-dawn low counts toward the night before. It is separate from official NWS frost/freeze products.
- **Default location:** Toledo, OH. "Use my location" asks for browser geolocation.
- **Caching:** results are cached in `localStorage` for 30 minutes.
- **Map link:** opens Windy centered on the active location.

Settings live in `WEATHER_CONFIG` at the top of `js/weather.js`.

## Fingerprint Mirror

Shows visitors what their browser exposes to any site they load: device, browser, languages, display, time zone, and network details. Public IP, ISP, approximate location, and ASN come from a lookup to `ipapi.co`, made only when a visitor opens the panel. **Rescan** refreshes the values and **Copy as JSON** exports them.

Many values are deliberately reduced or withheld by modern browsers (Safari, Firefox and Brave in particular), so results vary by browser and settings.

## Utilities

- **Unit converter:** two-way conversion within a category; edit either side.
- **Subnet / CIDR calculator:** enter an IP with a CIDR or mask to get network, first/last usable, broadcast, and address counts. Result fields have Copy buttons; **Clear** resets the panel.

## Scratchpad

Temporary notes saved to the browser's `localStorage`. They survive refreshes but stay on that browser and device only.

## Breakout Easter Egg

A deliberately subtle trigger on the page launches a small canvas Breakout game.

- Mouse or Left/Right arrows: move paddle
- Space: restart after the game ends
- Escape: exit

## Design Goals

- HTML, CSS and vanilla JavaScript only: no frameworks, no jQuery, no build step, no backend.
- Every external data source is free and keyless, so the page runs directly from GitHub Pages.
- Fast, simple, and easy to maintain.

## Privacy Note

This repository is public. Do not commit machine-specific context dumps, credentials, or internal paths. `*-context.txt` files are ignored by `.gitignore`.
