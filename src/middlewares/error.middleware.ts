import { NextFunction, Request, Response } from 'express';
import { AppError } from '../utils/app-error';
import { sendError } from '../utils/api-response';

export const errorHandler = (
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const statusCode = err instanceof AppError ? err.statusCode : 500;
  const message = err instanceof Error ? err.message : 'Internal server error';

  if (res.headersSent) {
    return next(err as Error);
  }

  return sendError(res, statusCode, message);
};
