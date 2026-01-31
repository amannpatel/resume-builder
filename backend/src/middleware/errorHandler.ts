import { NextFunction, Request, Response } from 'express';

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
  const isOperationalError = err instanceof AppError;
  const appError = isOperationalError ? err : new AppError('Internal server error');
  const statusCode = appError.statusCode ?? 500;
  const isClientError = statusCode >= 400 && statusCode < 500;
  const shouldExposeMessage = isClientError || isOperationalError;

  if (!isClientError) {
    // Ensure server-side visibility without leaking implementation details to clients.
    console.error('[Resume Builder] Unexpected error:', err);
  }

  const responseBody: Record<string, unknown> = {
    message: shouldExposeMessage
      ? appError.message
      : 'Something went wrong. Please try again later.',
  };

  if (isClientError && appError.details) {
    responseBody.details = appError.details;
  }

  res.status(statusCode).json(responseBody);
};
