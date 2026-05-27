# E-Commerce API (Node + Express + MongoDB)

A small e-commerce backend built with TypeScript, Express, and MongoDB (Mongoose).

**Quick Overview**

- Language: TypeScript
- Framework: Express
- Database: MongoDB via Mongoose
- Auth: JWT
- Error handling: global `AppError` + `errorHandler` middleware

**Prerequisites**

- Node.js 18+ and npm
- MongoDB running (local or remote)

**Install & Run (dev)**

```bash
npm install
npm run dev
```

The app uses `dotenv`. Copy `.env.example` to `.env` and update values.

**Important Environment Variables**

- `MONGODB_URI` - MongoDB connection string
- `PORT` - server port (default 3000)
- `JWT_SECRET` - JWT signing secret

**Seed Data**
On startup the server seeds sample products if none exist (see `src/services/product.service.ts`).

**API Endpoints (summary)**

- Users
  - `POST /users/register` — register new user
  - `POST /users/login` — login and receive JWT
- Products
  - `GET /products` — list products
- Cart
  - `GET /cart` — get current user's active cart
  - `POST /cart/items` — add item to cart (body: `{ productId, quantity }`)
  - `PUT /cart/items/:productId` — update item quantity (body: `{ quantity }`)
  - `DELETE /cart/items/:productId` — remove an item
  - `POST /cart/checkout` — checkout the cart

For full example requests, see the `http-requests/` folder with `.http` files you can run from VS Code REST Client.

**Developer Notes & Recommendations**

- Request validation is recommended (Zod/Joi) but not yet enforced everywhere.
- For production, run MongoDB as a replica set and convert checkout to use transactions for atomicity.
- Keep `JWT_SECRET` and other secrets out of source control.

**Files of Interest**

- `src/index.ts` — app bootstrap, DB connect, seeding
- `src/routes/` — route definitions
- `src/controllers/` — request handlers
- `src/services/` — business logic
- `src/models/` — Mongoose models
- `src/middlewares/` — `validateJWT`, `notFound`, `errorHandler`
- `http-requests/` — REST Client request files

If you'd like a more detailed API reference or a CHANGELOG, tell me which format you prefer (API.md, docs/ folder, or a GitHub-flavored README).
