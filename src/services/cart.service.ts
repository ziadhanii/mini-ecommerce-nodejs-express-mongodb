import { Types } from 'mongoose';

import { ICartItem, cartModel } from '../models/cart.model';
import productModel from '../models/product.model';
import { IOrderItem, orderModel } from '../models/order.model';

interface CreateCartForUser {
  userId: string;
}

const createCartForUser = async ({ userId }: CreateCartForUser) => {
  const cart = await cartModel.create({
    userId,
    totalAmount: 0,
    items: [],
  });

  return cart;
};

interface GetActiveCartForUser {
  userId: string;
}

export const getActiveCartForUser = async ({
  userId,
}: GetActiveCartForUser) => {
  let cart = await cartModel
    .findOne({
      userId,
      status: 'active',
    })
    .populate('items.product');

  if (!cart) {
    cart = await createCartForUser({ userId });
  }

  return cart;
};

export const findActiveCartForUser = async ({
  userId,
}: GetActiveCartForUser) => {
  return cartModel
    .findOne({
      userId,
      status: 'active',
    })
    .populate('items.product');
};

const validateCartQuantity = (quantity: number) => {
  return Number.isInteger(quantity) && quantity > 0;
};

interface ClearCart {
  userId: string;
}

export const clearCart = async ({ userId }: ClearCart) => {
  const cart = await getActiveCartForUser({
    userId,
  });

  cart.items = [];
  cart.totalAmount = 0;

  const updatedCart = await cart.save();

  return {
    data: updatedCart,
    statusCode: 200,
  };
};

interface AddItemToCart {
  productId: Types.ObjectId | string;
  quantity: number;
  userId: string;
}

export const addItemToCart = async ({
  productId,
  quantity,
  userId,
}: AddItemToCart) => {
  if (!validateCartQuantity(quantity)) {
    return {
      data: 'Quantity must be a positive integer',
      statusCode: 400,
    };
  }

  const cart = await getActiveCartForUser({
    userId,
  });

  const normalizeProductId = (prodField: any) => {
    if (!prodField) return '';
    if (prodField._id) return prodField._id.toString();
    return prodField.toString();
  };

  const productIdStr = productId.toString();

  const existingItem = cart.items.find(
    (p) => normalizeProductId(p.product) === productIdStr,
  );

  const product = await productModel.findById(productId);

  if (!product) {
    return {
      data: 'Product not found',
      statusCode: 404,
    };
  }

  if (existingItem) {
    // ensure stock allows increment
    if (product.stock < existingItem.quantity + quantity) {
      return {
        data: 'Low stock for item',
        statusCode: 400,
      };
    }

    existingItem.quantity += quantity;

    cart.totalAmount = calculateCartTotalItems({ cartItems: cart.items });

    await cart.save();

    await cart.populate('items.product');

    return {
      data: cart,
      statusCode: 200,
    };
  }

  if (product.stock < quantity) {
    return {
      data: 'Low stock for item',
      statusCode: 400,
    };
  }

  cart.items.push({
    product: product._id,
    unitPrice: product.price,
    quantity,
  });

  cart.totalAmount += product.price * quantity;

  await cart.save();

  await cart.populate('items.product');

  return {
    data: cart,
    statusCode: 200,
  };
};

interface UpdateItemInCart {
  productId: Types.ObjectId | string;
  quantity: number;
  userId: string;
}

export const updateItemInCart = async ({
  productId,
  quantity,
  userId,
}: UpdateItemInCart) => {
  if (!validateCartQuantity(quantity)) {
    return {
      data: 'Quantity must be a positive integer',
      statusCode: 400,
    };
  }

  const cart = await getActiveCartForUser({
    userId,
  });

  const normalizeProductId = (prodField: any) => {
    if (!prodField) return '';
    if (prodField._id) return prodField._id.toString();
    return prodField.toString();
  };

  const productIdStr = productId.toString();

  const existsInCart = cart.items.find(
    (p) => normalizeProductId(p.product) === productIdStr,
  );

  if (!existsInCart) {
    return {
      data: 'Item does not exist in cart',
      statusCode: 404,
    };
  }

  const product = await productModel.findById(productId);

  if (!product) {
    return {
      data: 'Product not found',
      statusCode: 404,
    };
  }

  if (product.stock < quantity) {
    return {
      data: 'Low stock for item',
      statusCode: 400,
    };
  }

  existsInCart.quantity = quantity;

  cart.totalAmount = calculateCartTotalItems({
    cartItems: cart.items,
  });

  await cart.save();

  await cart.populate('items.product');

  return {
    data: cart,
    statusCode: 200,
  };
};

interface DeleteItemInCart {
  productId: Types.ObjectId | string;
  userId: string;
}

export const deleteItemInCart = async ({
  userId,
  productId,
}: DeleteItemInCart) => {
  const cart = await getActiveCartForUser({
    userId,
  });

  const normalizeProductId = (prodField: any) => {
    if (!prodField) return '';
    if (prodField._id) return prodField._id.toString();
    return prodField.toString();
  };

  const productIdStr = productId.toString();

  const existsInCart = cart.items.find(
    (p) => normalizeProductId(p.product) === productIdStr,
  );

  if (!existsInCart) {
    return {
      data: 'Item does not exist in cart',
      statusCode: 404,
    };
  }

  cart.items = cart.items.filter(
    (p) => normalizeProductId(p.product) !== productIdStr,
  );

  cart.totalAmount = calculateCartTotalItems({
    cartItems: cart.items,
  });

  await cart.save();

  await cart.populate('items.product');

  return {
    data: cart,
    statusCode: 200,
  };
};

const calculateCartTotalItems = ({ cartItems }: { cartItems: ICartItem[] }) => {
  return cartItems.reduce(
    (sum, product) => sum + product.quantity * product.unitPrice,
    0,
  );
};

interface Checkout {
  userId: string;
  address: string;
}

export const checkout = async ({ userId, address }: Checkout) => {
  if (!address) {
    return {
      data: 'Please add the address',
      statusCode: 400,
    };
  }

  const cart = await getActiveCartForUser({
    userId,
  });

  if (cart.items.length === 0) {
    return {
      data: 'Cart is empty',
      statusCode: 400,
    };
  }

  const orderItems: IOrderItem[] = [];
  const stockUpdates: Array<{ product: any; previousStock: number }> = [];

  for (const item of cart.items) {
    const product = await productModel.findById(item.product);

    if (!product) {
      return {
        data: 'Product not found',
        statusCode: 404,
      };
    }

    if (product.stock < item.quantity) {
      return {
        data: `Low stock for ${product.title}`,
        statusCode: 400,
      };
    }

    const previousStock = product.stock;
    const orderItem: IOrderItem = {
      productTitle: product.title,
      productImage: product.image,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
    };

    orderItems.push(orderItem);

    product.stock -= item.quantity;
    stockUpdates.push({ product, previousStock });

    try {
      await product.save();
    } catch (error) {
      for (const update of stockUpdates) {
        update.product.stock = update.previousStock;
        await update.product.save();
      }

      return {
        data: 'Failed to update stock',
        statusCode: 500,
      };
    }
  }

  let order;

  try {
    order = await orderModel.create({
      orderItems,
      total: cart.totalAmount,
      address,
      userId,
    });
  } catch (error) {
    for (const update of stockUpdates) {
      update.product.stock = update.previousStock;
      await update.product.save();
    }

    return {
      data: 'Failed to create order',
      statusCode: 500,
    };
  }

  cart.status = 'completed';

  await cart.save();

  return {
    data: order,
    statusCode: 200,
  };
};
