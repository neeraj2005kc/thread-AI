import { Response, NextFunction } from 'express';
import { AuthRequest } from './auth';

export const errorHandler = (err: Error, req: AuthRequest, res: Response, next: NextFunction): void => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode).json({
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
};

export const notFound = (req: AuthRequest, res: Response): void => {
  res.status(404).json({ message: `Route not found: ${req.originalUrl}` });
};
