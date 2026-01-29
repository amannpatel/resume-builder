import { NextFunction, Request, Response } from 'express';
import { AnyZodObject, ZodError } from 'zod';

import { AppError } from '../utils/appError';

export const validateRequest = (schema: AnyZodObject) => (
  req: Request,
  _res: Response,
  next: NextFunction
): void => {
  try {
    req.body = schema.parse(req.body);
    next();
  } catch (error) {
    if (error instanceof ZodError) {
      next(new AppError('Validation failed.', 400, error.flatten()));
      return;
    }
    next(error);
  }
};
