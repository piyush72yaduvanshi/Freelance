<div align="center">

# Freelance Web Development Portfolio — 9 Industry Demos

**A curated collection of 9 production-grade, responsive business demo websites plus a central portfolio showcase hub — built with React, TypeScript, Vite & Tailwind CSS.**

[![License: MIT](https://img.shields.io/badge/License-MIT-amber.svg)](./LICENSE)
[![React](https://img.shields.io/badge/React-18%20%7C%2019-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5%20%7C%206-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6%20%7C%208-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3%20%7C%204-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Status](https://img.shields.io/badge/Builds-10%2F10%20Passing-10B981)](#verification-status)

</div>

---

## Overview

This repository houses **9 distinct, client-ready demo websites** designed for real local businesses across major Indian service industries, along with **`freelance-portfolio`** — a central showcase hub for presenting all demos to prospective freelance clients.

Every website features its own unique visual identity, realistic fictional Indian business data, mobile-first responsive layout, working frontend interactions (search, filters, sorting, calculators, booking/enquiry modals, wishlists, and carts), and zero backend dependencies.

---

## Included Projects

| # | Folder | Brand Name | Industry | Key Features | Stack | Dev Port |
|---|---|---|---|---|---|---|
| 0 | `freelance-portfolio` | **Studio Showcase** | Central Hub | 9 demo cards, category filters, services, WhatsApp enquiry CTA | React 18 · Vite 6 · TW v3 | `5170` |
| 1 | `clinic` | **Careline Dental & Implant Center** | Healthcare | 6 MDS specialists, dept filters, fees, availability, appointment modal | React 19 · Vite 8 · TW v4 | `5173` |
| 2 | `coaching` | **Vidyarthi Edge Academy** | Education | Course catalogue & modal, toppers hall, faculty, study material, FAQ | React 19 · Vite 8 · TW v4 | `5174` |
| 3 | `furniture` | **Virasat Home Studio** | E-Commerce | 18 products, search/filter/sort, product modal, cart & wishlist drawers | React 18 · Vite 6 · TW v3 | `5175` |
| 4 | `Gym` | **Iron District Fitness** | Fitness | 6 trainers, weekly class schedule, interactive BMI calculator, plans | React 19 · Vite 8 · TW v4 | `5176` |
| 5 | `hotel` | **The Bundela Grand** | Hospitality | 10 rooms & villas, live check-in/out & price estimator, dining, reviews | React 18 · Vite 6 · TW v3 | `5177` |
| 6 | `interior_designer` | **Kala & Form Studio** | Architecture | 10 portfolio projects, pixel-aligned Before/After drag slider, process | React 18 · Vite 6 · TW v3 | `5178` |
| 7 | `real_state` | **PrimeNest Realty** | Real Estate | 15 Buy/Rent listings, search/sort, EMI calculator, stats, map embed | React 18 · Vite 6 · TW v3 | `5179` |
| 8 | `salon` | **NOIRÉ STUDIO** | Beauty & Bridal | 9-page noir & gold atelier, bridal suites, before/after slider, booking | React 18 · Vite 6 · TW v3 | `5180` |
| 9 | `wedding_planner` | **Utsav Royale** | Weddings & Events | 3 packages, 8 wedding stories, 4 venues, lightbox, consultation modal | React 18 · Vite 6 · TW v3 | `5181` |

---

## Repository Structure

```text
Freelance/
├── clinic/                  # Dental & implant clinic demo
├── coaching/                # Competitive exam coaching institute demo
├── freelance-portfolio/     # Central portfolio showcase linking all 9 demos
├── furniture/               # Furniture showroom & e-commerce demo
├── Gym/                     # Fitness & strength club demo
├── hotel/                   # Luxury heritage hotel & resort demo
├── interior_designer/       # Architecture & interior design portfolio
├── real_state/              # Real estate advisory & listings demo
├── salon/                   # Luxury unisex salon & bridal studio demo
├── wedding_planner/         # Wedding planning & event management demo
├── IMPLEMENTATION_REPORT.md # Detailed log of upgrades, fixes & builds
├── PROJECT_SETUP_GUIDE.md   # Complete local run & port reference
├── WEBSITE_AUDIT_REPORT.md  # Initial workspace audit & gap analysis
├── LICENSE                  # MIT License
└── README.md
```

---

## Quick Start

### Prerequisites
- **Node.js** `>= 18.x` (LTS recommended)
- **npm** `>= 9.x`

### Run the Central Portfolio Showcase
```bash
git clone https://github.com/piyush72yaduvanshi/Freelance.git
cd Freelance/freelance-portfolio
npm install
npm run dev
# Opens at http://localhost:5170
```

### Run Any Individual Demo Website
```bash
cd <project-folder>
npm install
npm run dev
```

To match the exact ports linked from `freelance-portfolio`:
```bash
# Existing multi-page apps
cd clinic   && npm run dev -- --port 5173
cd coaching && npm run dev -- --port 5174
cd Gym      && npm run dev -- --port 5176
cd salon    && npm run dev -- --port 5180

# Pre-configured with matching ports in package.json
cd furniture         && npm run dev   # :5175
cd hotel             && npm run dev   # :5177
cd interior_designer && npm run dev   # :5178
cd real_state        && npm run dev   # :5179
cd wedding_planner   && npm run dev   # :5181
```

### Production Build
Each project builds independently with zero backend configuration:
```bash
cd <project-folder>
npm run build
# Output generated in ./dist/
```

---

## Verification Status

- **10 / 10 production builds** pass with exit code `0`.
- **10 / 10 HTTP smoke checks** verified (`index.html`, `<div id="root">`, JS & CSS bundles return HTTP `200`).
- **Clean codebase:** `node_modules/`, `dist/`, and `.env` files are excluded via `.gitignore` at both root and project levels.
- **No backend or auth required:** All forms, carts, wishlists, calculators, and booking flows run entirely on frontend state for frictionless client demos.

---

## Documentation

- [`WEBSITE_AUDIT_REPORT.md`](./WEBSITE_AUDIT_REPORT.md) — Initial audit of all 9 project folders
- [`IMPLEMENTATION_REPORT.md`](./IMPLEMENTATION_REPORT.md) — Full summary of builds, upgrades, and bug fixes
- [`PROJECT_SETUP_GUIDE.md`](./PROJECT_SETUP_GUIDE.md) — Step-by-step setup guide and port reference

---

## Demo Data Notice

All business names, addresses, phone numbers, pricing, testimonials, property listings, and staff profiles across these websites are **fictional sample data** created solely for portfolio and client demonstration purposes.

---

## License

This project is licensed under the **MIT License** — see the [`LICENSE`](./LICENSE) file for full details.

Copyright © 2026 [Piyush Yaduvanshi](https://github.com/piyush72yaduvanshi)
