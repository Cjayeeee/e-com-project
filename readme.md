# CjayeTech — E-Commerce Fullstack

A React storefront with product browsing, authentication, a per-user cart, and admin product management — backed by a `json-server` mock REST API.

The UI follows a Vercel-inspired design language (near-white canvas, ink-black type, a single mesh-gradient hero accent), documented in `frontend/DESIGN.md`.

## Tech stack

| Layer | Tools |
| --- | --- |
| Frontend | React 19, Vite 6, React Router 7 |
| State | Redux Toolkit, React Redux |
| Styling | Tailwind CSS 4 (`@tailwindcss/vite`), Remix Icon, Geist / Geist Mono |
| Forms & UX | React Hook Form, React Toastify, React Infinite Scroll Component |
| HTTP | Axios |
| Backend | json-server 1.x (`backend/db.json`) |

## Project structure

```
ecomm-fullstack-main/
├─ backend/
│  ├─ db.json              # products + users (the entire database)
│  └─ package.json
└─ frontend/
   ├─ index.html
   ├─ vite.config.js
   ├─ DESIGN.md            # design tokens & component conventions
   └─ src/
      ├─ main.jsx          # Provider + BrowserRouter + root render
      ├─ App.jsx           # shell: Nav + routed main, restores session on mount
      ├─ index.css         # Tailwind theme + v-* utility classes
      ├─ api/config.jsx    # axios instance (baseURL http://localhost:3000/)
      ├─ components/       # Nav, ProductTemplate, LoadingProduct
      ├─ pages/            # Products, ProductDetails, Cart, CreateProduct,
      │                    # Signin, Signup, Settings, About, PageNotFound
      ├─ routes/           # Mainroutes (lazy), Auth & Unauth guards
      ├─ store/            # store.jsx, reducers/ (slices), actions/ (thunks)
      └─ utils/useInfinite.jsx   # paginated product loading hook
```

## Getting started

Requires Node.js 18+ (Node 20+ recommended) and npm.

### 1. Start the backend

```bash
cd backend
npm install
npx json-server db.json
```

Runs on **http://localhost:3000** with two collections:

- `GET/POST/PATCH/DELETE /products`
- `GET/POST/PATCH/DELETE /users`

The frontend expects this exact port — it is hardcoded in `frontend/src/api/config.jsx`.

### 2. Start the frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Vite serves the app on **http://localhost:5173**.

### Frontend scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server with HMR |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Features

**Catalogue** — Products load six at a time via infinite scroll (`useInfinite`), with skeleton placeholders while fetching. Product cards and route components are code-split with `React.lazy` + `Suspense`.

**Authentication** — Sign up creates a user record; sign in matches email and password against `/users` and stores the result in `localStorage`. `App.jsx` restores that session on every mount. `Auth` and `Unauth` route wrappers redirect based on login state.

**Cart** — The cart lives on the user record, so quantity changes are `PATCH`es to `/users/:id`. Totals are computed client-side from locale-formatted price strings.

**Admin** — Users with `isAdmin: true` see a *Create Product* link and can create, update, and delete catalogue items.

**Account** — Update profile details, log out, or delete the account from Settings.

## Seed data

`backend/db.json` ships with 9 products and 2 users. The pre-seeded admin account:

| Field | Value |
| --- | --- |
| Email | `jayanttbnc@gmail.com` |
| Password | `Jayant@2002` |
| Admin | yes |

Delete or edit these entries before using the project anywhere real.

## Data shapes

```jsonc
// product
{ "id": "1", "title": "…", "price": "1,43,990", "description": "…",
  "category": "Smartphones", "image": "https://…" }

// user
{ "id": "nanoid", "username": "…", "email": "…", "password": "…",
  "isAdmin": false, "cart": [{ "product": { /* product */ }, "quantity": 1 }] }
```

Prices are stored as locale-formatted strings, not numbers — the cart strips separators before summing.

## Known limitations

This is a learning/demo project, not a production storefront:

- Passwords are stored and compared in plain text, and credentials are sent as query parameters.
- There is no real session or token — auth state is just a `localStorage` copy of the user record, and admin rights are enforced only in the UI.
- `json-server` is a mock API; anyone who can reach it can read and write all data.
- The API base URL is hardcoded rather than read from an environment variable.

## License

No license specified.
