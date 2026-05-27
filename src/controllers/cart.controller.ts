import { Response } from 'express';

import { ExtendRequest } from '../middlewares/validateJWT.middleware';

import {
  addItemToCart,
  updateItemInCart,
  deleteItemInCart,
  clearCart,
  checkout,
} from '../services/cart.service';

import { sendSuccess } from '../utils/api-response';
import { sendServiceResponse } from '../utils/service-response';
import { findActiveCartForUser } from '../services/cart.service';

export const getActiveCartForUserHandler = async (
  req: ExtendRequest,
  res: Response,
) => {
  const userId = req.user?._id;

  const cart = await findActiveCartForUser({
    userId,
  });

  if (!cart) {
    return sendSuccess(res, 200, 'Cart fetched successfully', {
      items: [],
      totalAmount: 0,
      status: 'active',
    });
  }

  return sendSuccess(res, 200, 'Cart fetched successfully', cart);
};

export const addItemToCartHandler = async (
  req: ExtendRequest,
  res: Response,
) => {
  const userId = req.user?._id;

  const { productId, quantity } = req.body;

  const response = await addItemToCart({
    userId,
    productId,
    quantity,
  });

  return sendServiceResponse(res, response, 'Item added to cart');
};

export const updateItemInCartHandler = async (
  req: ExtendRequest,
  res: Response,
) => {
  const userId = req.user?._id;

  const { quantity } = req.body;

  const { productId: rawProductId } = req.params;
  const productId = Array.isArray(rawProductId)
    ? rawProductId[0]
    : rawProductId;

  const response = await updateItemInCart({
    userId,
    productId,
    quantity,
  });

  return sendServiceResponse(res, response, 'Cart updated successfully');
};

export const deleteItemFromCartHandler = async (
  req: ExtendRequest,
  res: Response,
) => {
  const userId = req.user?._id;

  const { productId: rawProductId } = req.params;
  const productId = Array.isArray(rawProductId)
    ? rawProductId[0]
    : rawProductId;

  const response = await deleteItemInCart({
    userId,
    productId,
  });

  return sendServiceResponse(
    res,
    response,
    'Item deleted successfully from cart',
  );
};

export const clearCartHandler = async (req: ExtendRequest, res: Response) => {
  const userId = req.user?._id;

  const response = await clearCart({
    userId,
  });

  return sendServiceResponse(res, response, 'Cart cleared successfully');
};

export const checkoutHandler = async (req: ExtendRequest, res: Response) => {
  const userId = req.user?._id;

  const { address } = req.body;

  const response = await checkout({
    userId,
    address,
  });

  return sendServiceResponse(res, response, 'Checkout completed successfully');
};
