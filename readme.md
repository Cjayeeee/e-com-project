# Shopline - Full Stack E-Commerce App

A MERN store with product browsing, user accounts, a cart for each user, and product management for admins.

## Tech stack

| Layer | Tools |
| --- | --- |
| Frontend | React 19, Vite, React Router 7, Redux Toolkit, Tailwind CSS 4, React Hook Form, Axios |
| Backend | Node.js, Express 5, JWT, bcrypt (`bcryptjs`) |
| Database | MongoDB with Mongoose |
| Tests | Node test runner, Supertest, mongodb-memory-server |

## Features

- **Catalogue:** products load six at a time with infinite scroll, using a paginated API.
- **Accounts:** sign up, sign in, edit profile, delete account. Passwords are hashed with bcrypt.
- **Cart:** saved in MongoDB for each user, so it is there on any device.
- **Admin:** admins can create, edit and delete products. The server checks this on every request.

## Run it on your computer

You need Node.js 20.19 or newer and a MongoDB database (a free MongoDB Atlas cluster works).

### 1. Backend

```bash
cd backend
npm install
```

Copy `.env.example` to `.env` and fill in the values. Then:

```bash
npm run seed   # adds 9 products and your admin account
npm run dev    # http://localhost:5000
```

### 2. Frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev    # http://localhost:5173
```

### Tests

```bash
cd backend
npm test
```

Tests use a temporary in-memory MongoDB, so your real data is safe. The first run downloads it and can take a few minutes.

## Project structure

```
backend/
├─ server.js        # connects to MongoDB, then starts the API
├─ app.js           # Express app: middleware and routes
├─ config/          # database connection
├─ models/          # User and Product (Mongoose schemas)
├─ controllers/     # what each route does
├─ routes/          # URL -> controller
├─ middleware/      # login check, admin check, error handling
├─ seed/            # starter data
└─ tests/           # API tests
frontend/src/
├─ api/             # Axios setup, adds the JWT to requests
├─ store/           # Redux slices and async actions
├─ routes/          # lazy-loaded pages and route guards
├─ pages/  components/  utils/
```

## API

All routes start with `/api`. Send the token as `Authorization: Bearer <token>`.

| Method | Route | Who | What it does |
| --- | --- | --- | --- |
| POST | `/auth/register` | Anyone | Create an account, returns `{ token, user }` |
| POST | `/auth/login` | Anyone | Sign in, returns `{ token, user }` |
| GET | `/auth/me` | User | Get the signed-in user |
| PATCH | `/users/me` | User | Update username, email or password |
| DELETE | `/users/me` | User | Delete own account |
| GET | `/products?page=1&limit=6` | Anyone | One page of products |
| GET | `/products/:id` | Anyone | One product |
| POST | `/products` | Admin | Create a product |
| PATCH | `/products/:id` | Admin | Edit a product |
| DELETE | `/products/:id` | Admin | Delete a product |
| GET | `/cart` | User | Get own cart |
| POST | `/cart` | User | Add `{ productId }`, or add 1 more |
| PATCH | `/cart/:productId` | User | Set `{ quantity }` (1 to 99) |
| DELETE | `/cart/:productId` | User | Remove from cart |

Errors are sent as `{ "message": "..." }`.

## Not included yet

- Checkout, payments and orders
- Email verification and password reset
- Rate limiting on sign in
