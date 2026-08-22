import { Request, Response } from 'express';
import { sendSuccess, sendError } from '../utils/response';
import { prisma } from '../config/db';

export const healthCheck = async (req: Request, res: Response) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    sendSuccess(res, { message: 'Samify API is running', database: 'connected' });
  } catch (error) {
    sendError(res, 'Database connection failed', 503);
  }
};
