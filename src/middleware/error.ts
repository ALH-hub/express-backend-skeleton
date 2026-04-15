import { Request, Response, NextFunction } from 'express';
import { config } from '../config/env.js';

interface AppError extends Error {
  status?: number;
}

export const notFound = (req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: 'Resource not found',
  });
};

export const errorHandler = (
  error: AppError,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const status = error.status || 500;
  const message = error.message || 'Internal server error';

  console.error(`Error [${status}]:`, message);

  if (config.isDevelopment) {
    console.error(error.stack);
  }

  res.status(status).json({
    success: false,
    message,
    ...(config.isDevelopment && { stack: error.stack }),
  });
};
