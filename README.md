# Mini E-Commerce API (Node.js + Express + MongoDB)

A mini e-commerce REST API backend built with TypeScript, Express, and MongoDB (Mongoose), featuring user authentication, product catalog seeding, shopping cart management, and order checkout.

## Technologies Used

- **Runtime & Language:** Node.js, TypeScript
- **Web Framework:** Express 5
- **Database & ODM:** MongoDB, Mongoose
- **Authentication & Security:** JSON Web Tokens (`jsonwebtoken`), `bcrypt`
- **Configuration & Dev Tooling:** `dotenv`, `nodemon`, `ts-node`

## Project Structure

```text
├── http-requests/       # REST Client (.http) request examples
├── src/
│   ├── config/          # Environment & auth configuration
│   ├── controllers/     # Express route handlers
│   ├── middlewares/     # JWT validation, 404, and global error handler
│   ├── models/          # Mongoose schemas (User, Product, Cart, Order)
│   ├── routes/          # API route definitions
│   ├── services/        # Business logic & initial product seeding
│   ├── types/           # TypeScript request type extensions
│   ├── utils/           # Response helpers & AppError class
│   └── index.ts         # App bootstrap, DB connection, and server startup
├── .env.example
├── nodemon.json
├── package.json
└── tsconfig.json
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Running MongoDB instance (local or remote)

### Installation & Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and configure the environment variables:
   - `PORT` — Server port (default: `3000`)
   - `MONGODB_URI` — MongoDB connection string (default: `mongodb://localhost:27017/ecommerce`)
   - `JWT_SECRET` — Secret key for signing JWTs
3. Start the development server:
   ```bash
   npm run dev
   ```

On startup, the server connects to MongoDB and seeds sample products if the collection is empty (`src/services/product.service.ts`).

## API Endpoints

- **Health Check**
  - `GET /` — Service health check
- **User**
  - `POST /user/register` — Register a new user
  - `POST /user/login` — Authenticate user and receive a JWT
- **Products**
  - `GET /products` — List available products
- **Cart** *(requires `Authorization: Bearer <token>`)*
  - `GET /cart` — Get the current user's active cart
  - `POST /cart/items` — Add an item to the cart (`{ productId, quantity }`)
  - `PUT /cart/items/:productId` — Update item quantity (`{ quantity }`)
  - `DELETE /cart/items/:productId` — Remove an item from the cart
  - `DELETE /cart` — Clear the active cart
  - `POST /cart/checkout` — Checkout the active cart and create an order

Example requests are available in the `http-requests/` directory for use with the VS Code REST Client extension.
