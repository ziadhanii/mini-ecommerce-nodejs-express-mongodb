# Mini E-Commerce API (Node.js + Express + MongoDB)

A small store backend in TypeScript: user registration and login with JWT, a seeded product list, and one cart per user whose checkout creates an order and takes the stock out of the products.

## Live demo

- **https://mini-ecommerce-nodejs-express-mongo.vercel.app**
- [`GET /products`](https://mini-ecommerce-nodejs-express-mongo.vercel.app/products), `POST /user/register`, `POST /user/login`

Runs on Vercel's free Hobby plan as a serverless function (`api/index.ts` starts the app once and hands requests to it, `vercel.json` routes every path there), with data in a free MongoDB Atlas M0 cluster. `src/index.ts` only calls `app.listen` outside Vercel. Note: the root `/` route returns 500 on this deployment while every real endpoint answers, so use `/products` as the health check.


## Stack

- Node.js + TypeScript (run through `ts-node` / `nodemon`)
- Express 5
- MongoDB with Mongoose
- `jsonwebtoken` for auth, `bcrypt` for password hashing
- `dotenv` for configuration

## Structure

```text
src/
  index.ts               app setup, DB connection, product seeding, server start
  config/                PORT, MONGODB_URI and JWT_SECRET from .env
  routes/                /user, /products, /cart
  controllers/           request handlers, one file per route group
  services/              business logic + initial product seeding
  models/                User, Product, Cart, Order schemas
  middlewares/           JWT check, 404 fallback, error handler
  utils/                 response envelope, AppError, service-response helper
http-requests/           .http files for every endpoint (VS Code REST Client)
```

## Design notes

- Routes call controllers, controllers call services, services own the Mongoose models. Services return `{ statusCode, data }` and a shared `sendServiceResponse` turns that into JSON, so expected failures are return values instead of thrown exceptions.
- Every response uses the same envelope: `{ success, message, data }`.
- A cart belongs to a user and carries a `status` of `active` or `completed`. Only the active cart is used; one is created on first access.
- Cart items store `unitPrice` at the time the item was added, and the order copies that price, so later product price changes do not change an existing cart or order.
- Stock is checked when adding and updating items, and checked again at checkout. Checkout decrements stock per item and restores the previous values if saving a product or creating the order fails.
- The JWT payload holds email, first name and last name. The auth middleware verifies the token and then loads the user by email, attaching the document to `req.user`.
- On boot the server seeds three laptop products if the products collection is empty.
- `AppError` plus a global error middleware handle unexpected failures; a `notFound` middleware answers unknown routes with 404.

## Status

The flows above work end to end. Not built:

- No product create/update/delete endpoints; the catalog is whatever the seed inserts.
- No order listing or order history endpoint.
- No request-body validation library; controllers read `req.body` fields directly.
- Tokens have no expiry, and `JWT_SECRET` falls back to a hardcoded value when the env var is missing.
- No automated tests.

## Run it

Requires Node.js and a running MongoDB instance.

```bash
npm install
cp .env.example .env     # then set the values
npm run dev              # nodemon + ts-node, watches src/
```

`.env`:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=replace-with-a-strong-secret
```

The server prints `Server is running on http://localhost:3000` once Mongo connects.

## Endpoints

| Method | Path | Auth | What it does |
| --- | --- | --- | --- |
| GET | `/` | no | health check |
| POST | `/user/register` | no | create a user, returns a JWT |
| POST | `/user/login` | no | returns a JWT |
| GET | `/products` | no | list products |
| GET | `/cart` | bearer | active cart (empty cart if none yet) |
| POST | `/cart/items` | bearer | add `{ productId, quantity }` |
| PUT | `/cart/items/:productId` | bearer | set `{ quantity }` |
| DELETE | `/cart/items/:productId` | bearer | remove an item |
| DELETE | `/cart` | bearer | empty the cart |
| POST | `/cart/checkout` | bearer | `{ address }`, creates the order and decrements stock |

Example calls for all of these are in `http-requests/`.
