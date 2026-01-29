import { NextFunction, Request, Response } from 'express';

import { isProduction } from '../config/env';
import { AppError } from '../utils/appError';

export const notFoundHandler = (
  req: Request,
  _res: Response,
  next: NextFunction
): void => {
  next(new AppError(`Route ${req.method} ${req.originalUrl} not found.`, 404));
};

export const errorHandler = (
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  const appError = err instanceof AppError ? err : new AppError('Internal server error');

  const responseBody: Record<string, unknown> = {
    message: appError.message,
  };

  if (appError.details) {
    responseBody.details = appError.details;
  }

  if (!isProduction && err instanceof Error && err.stack) {
    responseBody.stack = err.stack;
  }

  res.status(appError.statusCode ?? 500).json(responseBody);
};
