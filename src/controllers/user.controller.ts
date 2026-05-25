import { Request, Response } from 'express';
import { login, register } from '../services/user.service';

export const registerUser = async (req: Request, res: Response) => {
  const { firstName, lastName, email, password } = req.body;

  const { statusCode, data } = await register({
    firstName,
    lastName,
    email,
    password,
  });

  res.status(statusCode).send(data);
};

export const loginUser = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const { statusCode, data } = await login({
    email,
    password,
  });

  res.status(statusCode).send(data);
};