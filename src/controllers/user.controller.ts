import { Request, Response } from 'express';
import { login, register } from '../services/user.service';
import { sendError, sendSuccess } from '../utils/api-response';

export const registerUser = async (req: Request, res: Response) => {
  const { firstName, lastName, email, password } = req.body;

  const { statusCode, data } = await register({
    firstName,
    lastName,
    email,
    password,
  });

  if (typeof data === 'object' && data !== null && 'message' in data) {
    return sendError(res, statusCode, data.message);
  }

  return sendSuccess(res, statusCode, 'User registered successfully', data);
};

export const loginUser = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const { statusCode, data } = await login({
    email,
    password,
  });

  if (typeof data === 'object' && data !== null && 'message' in data) {
    return sendError(res, statusCode, data.message);
  }

  return sendSuccess(res, statusCode, 'Login successful', data);
};
