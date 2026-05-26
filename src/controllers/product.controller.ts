import { Request, Response } from 'express';
import { getAllProducts } from '../services/product.service';
import { sendSuccess } from '../utils/api-response';

export const getProducts = async (req: Request, res: Response) => {
  const products = await getAllProducts();

  return sendSuccess(res, 200, 'Products fetched successfully', products);
};
