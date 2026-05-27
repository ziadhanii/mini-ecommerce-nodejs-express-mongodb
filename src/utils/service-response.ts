import { Response } from 'express';
import { sendError, sendSuccess } from './api-response';

type ServiceResponse<T = unknown> = {
  statusCode: number;
  data: T;
};

export const sendServiceResponse = <T>(
  res: Response,
  response: ServiceResponse<T | string>,
  successMessage: string,
) => {
  if (response.statusCode >= 400) {
    const errorMessage =
      typeof response.data === 'string' ? response.data : 'Request failed';

    return sendError(res, response.statusCode, errorMessage);
  }

  return sendSuccess(
    res,
    response.statusCode,
    successMessage,
    response.data as T,
  );
};
