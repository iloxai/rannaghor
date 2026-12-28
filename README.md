<p align="center">
  <img src="logo.svg" alt="Rannaghor logo" width="140">
</p>

<h1 align="center">Rannaghor</h1>

<p align="center">
  <strong>Bangladesh's kitchen for everyone.</strong><br>
  Recipes, bazar lists, mess management, catering, directory and patient diet plans in one system, for students, bachelors, patients, families, hotels and small shops.
</p>

<p align="center">
  <a href="https://www.rannaghor.bond"><img alt="Live website" src="https://img.shields.io/badge/Live-www.rannaghor.bond-F08630"></a>
  <img alt="Recipes" src="https://img.shields.io/badge/Recipes-40-F08630">
  <img alt="Guides" src="https://img.shields.io/badge/Guides-60-F08630">
  <img alt="Districts" src="https://img.shields.io/badge/Districts-64-F08630">
  <img alt="Languages" src="https://img.shields.io/badge/Bangla%20%2B%20English-2-F08630">
</p>

<p align="center">
  <a href="https://www.rannaghor.bond"><strong>Open the live website</strong></a> ·
  <a href="https://www.rannaghor.bond/recipes">Recipes</a> ·
  <a href="https://www.rannaghor.bond/districts">64 Districts</a> ·
  <a href="https://www.rannaghor.bond/mess">Mess Manager</a> ·
  <a href="https://www.rannaghor.bond/catering">Catering</a>
</p>

---

## What Rannaghor is

Rannaghor connects the everyday food life of Bangladesh in one place. A student in a mess, a bachelor cooking alone, a patient following a diet, a family planning the week, a hotel kitchen, a small shop and a catering team all work from the same system instead of scattered notebooks and chat threads.

The interface is fully bilingual, Bangla first with English alongside, using Noto Sans Bengali for Bangla and Manrope for Latin text and numbers. The design is clean and solid: pure white, brand orange `#F08630`, custom line icons, clear spacing, no blur or glass effects.

## What is inside

| Area | What it does |
|---|---|
| **Recipes** | 40 recipes in Bangla and English with ingredients, steps, cook mode and custom food illustrations |
| **Guides** | 60 practical guides covering kitchen, bazar, mess, catering and daily food decisions |
| **64 Districts** | A detail card for every district of Bangladesh: division, known food, bazar, mess and hotel guidance, catering notes, with search and division filter |
| **Directory** | Restaurants, hotels, catering, clubs, cafes, messes, small shops, bakeries, sweet shops, tea stalls, food courts and community kitchens, filterable by district and category |
| **Mess Manager** | Members, meals, bazar entries, deposits, meal-rate calculation and monthly bills |
| **Catering** | Sample packages, per-person costing and order requests for events |
| **Bazar** | Shopping lists built from recipes, with 30 bazar items and saved lists |
| **Patient Diet** | 6 diet plans with daily meal structure |
| **Platform and Pro** | 8 roles (student, bachelor, patient, family, hotel, small shop, catering, mess manager) and a 9-tab workspace: Mess, Recipe, Directory, Order, Shop, Hotel, Catering, Patient and Backup |
| **Orders** | Menu cart, order request and 5-step tracking, with cash, bKash and Nagad payment recording |

## Honest by design

- Directory listings and catering prices shown today are **sample data, clearly labelled as sample** on the site. Real businesses are added through the directory, not invented.
- No fake user counts, testimonials or statistics anywhere.
- Data is saved in the visitor's own browser. Real account sync, rider tracking and a payment gateway are backend work on the roadmap, never faked in the interface.
- Cookie consent with equal Accept and Reject, and a plain-language [Cookies Policy](https://www.rannaghor.bond/cookies).

## Android app and over-the-air content

Rannaghor also ships as a native Android app (`bd.rannaghor.app`, displayed version always **1.0**) with bottom navigation, offline Bangla font and bundled fallback content.

Content updates do not need a new APK:

- [`content.json`](content.json) carries recipes, guides, bazar items, diet plans and district data. Raising `contentVersion` (currently **3**) delivers new content to the app on open, with an offline cache.
- [`version.json`](version.json) drives the in-app update dialog when a new app build is published.

## Pages

17 clean-URL pages, each with static Bangla and English text for search engines, plus guide and FAQ sections:

`/` · `/recipes` · `/directory` · `/districts` · `/mess` · `/catering` · `/bazar` · `/platform` · `/pro` · `/company` · `/about` · `/contact` · `/help` · `/privacy` · `/terms` · `/cookies` · `/partner`

## Architecture

Static-first, dynamic in the browser. No build step and no framework runtime:

```text
*.html            17 pages, static text first, clean URLs (vercel.json)
app.css           shared design system, brand orange, responsive layout
app.js            roles, recipes, directory, mess ledger, orders, diet, i18n
consent.js        cookie consent banner and choice storage
content.json      OTA content feed for the Android app (contentVersion 3)
version.json      Android update check
logo.svg          original Rannaghor logo
manifest.webmanifest, sw.js   installable web app shell
sitemap.xml, robots.txt      SEO, hreflang bn/en/x-default
Rannaghor.apk     native Android app build
```

User data lives in browser `localStorage` under the key `rannaghor`. The site deploys to any static host; production runs on Vercel at [www.rannaghor.bond](https://www.rannaghor.bond), the primary domain. The older www.mumi.com.bd address is kept as an alias that redirects to the primary domain, while its content.json, version.json and Rannaghor.apk endpoints stay reachable so the installed Android app keeps receiving OTA updates.

## Run it locally

```bash
git clone https://github.com/iloxai/rannaghor.git
cd rannaghor
python3 -m http.server 8000
# open http://localhost:8000
```

## Roadmap

- Real business onboarding for the directory, district by district
- Account sync so mess and bazar data follow the user across devices
- Payment gateway and live order status with a real backend
- More recipes, guides and district detail through the OTA content feed
- Store release for the Android app

## Contact

- General: hello@zexibo.com
- Legal: legal@zexibo.com

---

<p align="center">Copyright 2026 Rannaghor. All rights reserved.</p>
