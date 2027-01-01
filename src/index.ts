import express from 'express';
import swaggerUi from 'swagger-ui-express';
import { openApiDocument } from './swagger';
import mongoose from 'mongoose';
import userRoute from './routes/user.route';
import productRoute from './routes/product.route';
import cartRoute from './routes/cart.route';
import { seedInitialProducts } from './services/product.service';
import { sendSuccess } from './utils/api-response';
import { MONGODB_URI, PORT } from './config/auth.config';
import { notFound } from './middlewares/not-found.middleware';
import { errorHandler } from './middlewares/error.middleware';

const app = express();

app.use(express.json());

app.use('/user', userRoute);
app.use('/products', productRoute);
app.use('/cart', cartRoute);

// The live link opens on the API surface: Swagger UI at /docs, root redirects there.
app.use('/docs', swaggerUi.serve, swaggerUi.setup(openApiDocument as any));

app.get('/', (req, res) => {
  res.redirect('/docs');
});

app.use(notFound);
app.use(errorHandler);

const startServer = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    await seedInitialProducts();

    if (!process.env.VERCEL) {
      app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
      });
    }
  } catch (err) {
    console.error('Failed to start server', err);
    process.exit(1);
  }
};

export default app;
export { app, startServer };

if (!process.env.VERCEL) {
  startServer();
}
