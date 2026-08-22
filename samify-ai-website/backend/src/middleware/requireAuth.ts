import { Request, Response, NextFunction } from 'express';
import crypto from 'crypto';
import { sendError } from '../utils/response';
import { prisma } from '../config/db';

export const requireAuth = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return sendError(res, 'Authentication required', 401);
    }

    const tokenHash = crypto.createHash('sha256').update(token).digest('hex');

    const session = await prisma.session.findUnique({
      where: { tokenHash }
    });

    if (!session) {
      return sendError(res, 'Invalid authentication session', 401);
    }

    if (session.expiresAt < new Date()) {
      await prisma.session.delete({ where: { id: session.id } });
      return sendError(res, 'Session expired', 401);
    }

    // Verify user still exists
    const user = await prisma.user.findUnique({
      where: { id: session.userId }
    });

    if (!user) {
      return sendError(res, 'User no longer exists', 401);
    }

    req.userId = session.userId;
    next();
  } catch (error) {
    return sendError(res, 'Invalid or expired token', 401);
  }
};
