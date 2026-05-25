import express from 'express';
import mongoose from 'mongoose';
import userRoute from './routes/user.route';
import productRoute from './routes/product.route';
import { seedInitialProducts } from './services/product.service';

const app = express();

const port = process.env.PORT || 3000;

app.use(express.json());

mongoose
  .connect('mongodb://localhost:27017/ecommerce')
  .then(() => {
    console.log('Connected to MongoDB');
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB', err);
  });

app.use('/user', userRoute);
app.use('/products', productRoute);

seedInitialProducts();

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
