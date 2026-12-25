# Project Setup Guide — All 9 Demo Websites + Central Portfolio

## Prerequisites
- **Node.js** 18+ (recommended 20 LTS)
- **npm** 9+
- Modern browser (Chrome, Edge, Safari, Firefox)

## Port Assignments

| Project Folder | Business Brand | Category | Dev Port | Local URL |
|---|---|---|---|---|
| `freelance-portfolio` | Studio Showcase | Central Portfolio Hub | `5170` | `http://localhost:5170` |
| `clinic` | Careline Dental & Implant Center | Healthcare / Dental | `5173` | `http://localhost:5173` |
| `coaching` | Vidyarthi Edge Academy | Education / Coaching | `5174` | `http://localhost:5174` |
| `furniture` | Virasat Home Studio | Furniture / E-Commerce | `5175` | `http://localhost:5175` |
| `Gym` | Iron District Fitness | Gym / Fitness | `5176` | `http://localhost:5176` |
| `hotel` | The Bundela Grand | Luxury Hotel & Resort | `5177` | `http://localhost:5177` |
| `interior_designer` | Kala & Form Studio | Architecture & Interiors | `5178` | `http://localhost:5178` |
| `real_state` | PrimeNest Realty | Real Estate Agency | `5179` | `http://localhost:5179` |
| `salon` | NOIRÉ STUDIO | Luxury Unisex Salon | `5180` | `http://localhost:5180` |
| `wedding_planner` | Utsav Royale | Wedding Planner | `5181` | `http://localhost:5181` |

## Running Individual Websites

For any project folder:
```powershell
cd d:\project_free\<folder-name>
npm install
npm run dev
```

For existing projects (`clinic`, `coaching`, `Gym`, `salon`), pass `--port` if you want them on the exact ports shown in the central portfolio:
```powershell
# clinic
cd d:\project_free\clinic; npm run dev -- --port 5173

# coaching
cd d:\project_free\coaching; npm run dev -- --port 5174

# Gym
cd d:\project_free\Gym; npm run dev -- --port 5176

# salon
cd d:\project_free\salon; npm run dev -- --port 5180
```

## Running the Central Portfolio Showcase
```powershell
cd d:\project_free\freelance-portfolio
npm install
npm run dev
# Opens at http://localhost:5170
```

## Production Build Commands
Every project builds independently with zero backend requirements:
```powershell
cd d:\project_free\<folder-name>
npm run build
# Output generated in ./dist/
```

## Notes
- No `.env` files, API keys, databases, or demo login credentials are required for any project.
- All forms, bookings, carts, wishlists, and enquiries run purely on frontend React state with realistic demo confirmation messages.
- All contact numbers, emails, listings, and reviews are fictional sample data crafted for client demonstrations.
