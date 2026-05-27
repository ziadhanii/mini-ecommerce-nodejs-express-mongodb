import express from 'express';

import { validateJWT } from '../middlewares/validateJWT.middleware';

import {
  getActiveCartForUserHandler,
  addItemToCartHandler,
  updateItemInCartHandler,
  deleteItemFromCartHandler,
  clearCartHandler,
  checkoutHandler,
} from '../controllers/cart.controller';

const router = express.Router();

router.get('/', validateJWT, getActiveCartForUserHandler);

router.post('/items', validateJWT, addItemToCartHandler);

router.put('/items/:productId', validateJWT, updateItemInCartHandler);

router.delete('/items/:productId', validateJWT, deleteItemFromCartHandler);

router.delete('/', validateJWT, clearCartHandler);

router.post('/checkout', validateJWT, checkoutHandler);

export default router;
