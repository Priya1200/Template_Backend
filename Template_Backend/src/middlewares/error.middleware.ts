import { Request, Response, NextFunction } from 'express';
import { ApiError } from '../utils/ApiError';
import { ApiErrorResponse } from '../utils/ApiErrorResponse';
import { logger } from '../logger/logger';

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  logger.error(err);

  if (err instanceof ApiError) {
    return res.status(err.statusCode).json(new ApiErrorResponse(err.message, err.errors));
  }

  return res.status(500).json(new ApiErrorResponse('Internal Server Error', [err.message]));
};
