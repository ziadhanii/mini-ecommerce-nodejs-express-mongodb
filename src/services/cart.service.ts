import { Types } from 'mongoose';
import { ICart, ICartItem, cartModel } from '../models/cart.model';

interface CreateCartForUser {
  userId: string;
}
const createCartForUser = async ({ userId }: CreateCartForUser) => {
  const cart = await cartModel.create({ userId, totalAmount: 0 });
  await cart.save();
  return cart;
};

interface GetActiveCartForUser {
  userId: string;
  populateProduct?: boolean;
}

export const getActiveCartForUser = async ({
  userId,
  populateProduct,
}: GetActiveCartForUser) => {
  let cart;
  if (populateProduct) {
    cart = await cartModel
      .findOne({ userId, status: 'active' })
      .populate('items.product');
  } else {
    cart = await cartModel.findOne({ userId, status: 'active' });
  }

  if (!cart) {
    cart = await createCartForUser({ userId });
  }

  return cart;
};
