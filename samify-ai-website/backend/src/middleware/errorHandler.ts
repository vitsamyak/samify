import { Request, Response, NextFunction } from 'express';
import { sendError } from '../utils/response';
import { env } from '../config/env';

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  console.error('Error:', err);

  const statusCode = err.statusCode || 500;
  const message = env.NODE_ENV === 'production' && statusCode === 500 
    ? 'Internal server error' 
    : err.message || 'Internal server error';

  sendError(res, message, statusCode);
};

export const notFoundHandler = (req: Request, res: Response) => {
  sendError(res, 'Route not found', 404);
};
