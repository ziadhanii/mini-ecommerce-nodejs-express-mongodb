import { Response } from 'express';
import { ExtendRequest } from '../middlewares/validateJWT.middleware';
import { getActiveCartForUser } from '../services/cart.service';
import { sendError, sendSuccess } from '../utils/api-response';

export const getUserCart = async (req: ExtendRequest, res: Response) => {
  try {
    const userId = req?.user?._id;
    const cart = await getActiveCartForUser({ userId });

    return sendSuccess(res, 200, 'Cart fetched successfully', cart);
  } catch (err) {
    return sendError(res, 500, 'Something went wrong');
  }
};
