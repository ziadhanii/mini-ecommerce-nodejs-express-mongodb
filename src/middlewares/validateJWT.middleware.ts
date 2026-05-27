import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

import userModel from '../models/user.model';
import { sendError } from '../utils/api-response';
import { JWT_SECRET } from '../config/auth.config';
import { AppError } from '../utils/app-error';

export interface ExtendRequest extends Request {
  user?: any;
}

export const validateJWT = async (
  req: ExtendRequest,
  res: Response,
  next: NextFunction,
) => {
  try {
    const authorizationHeader = req.get('authorization');

    if (!authorizationHeader) {
      return sendError(res, 401, 'Authorization header missing');
    }

    const token = authorizationHeader.split(' ')[1];

    if (!token) {
      return sendError(res, 401, 'Token missing');
    }

    const payload = jwt.verify(token, JWT_SECRET) as {
      email: string;
    };

    const user = await userModel.findOne({
      email: payload.email,
    });

    if (!user) {
      return sendError(res, 404, 'User not found');
    }

    req.user = user;

    next();
  } catch (error) {
    return next(new AppError(401, 'Invalid token'));
  }
};
