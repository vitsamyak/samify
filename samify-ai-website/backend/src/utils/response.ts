import { Response } from 'express';
import { ApiResponse } from '../types';

export const sendSuccess = <T>(res: Response, data: T, statusCode = 200) => {
  const payload: ApiResponse<T> = { success: true, data };
  res.status(statusCode).json(payload);
};

export const sendError = (res: Response, message: string, statusCode = 400) => {
  const payload: ApiResponse = { success: false, error: { message } };
  res.status(statusCode).json(payload);
};
