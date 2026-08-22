import { Request, Response, NextFunction } from 'express';
import { prisma } from '../config/db';
import { sendSuccess, sendError } from '../utils/response';
import { z } from 'zod';

const updateProfileSchema = z.object({
  fullName: z.string().min(2).optional(),
  phone: z.string().optional(),
  profession: z.string().optional(),
  city: z.string().optional(),
  bio: z.string().optional(),
  avatarUrl: z.string().url().optional(),
});

export const getProfile = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.userId;
    if (!userId) {
      return sendError(res, 'Not authenticated', 401);
    }

    const profile = await prisma.profile.findUnique({
      where: { userId }
    });

    if (!profile) {
      return sendError(res, 'Profile not found', 404);
    }

    sendSuccess(res, profile);
  } catch (error) {
    next(error);
  }
};

export const updateProfile = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.userId;
    if (!userId) {
      return sendError(res, 'Not authenticated', 401);
    }

    const parseResult = updateProfileSchema.safeParse(req.body);
    if (!parseResult.success) {
      return sendError(res, 'Invalid input data: ' + parseResult.error.issues.map((e: any) => e.message).join(', '));
    }

    const updateData = parseResult.data;

    // Use upsert to create or update the profile safely
    const updatedProfile = await prisma.profile.upsert({
      where: { userId },
      update: updateData,
      create: {
        userId,
        fullName: updateData.fullName || 'Unknown User',
        phone: updateData.phone || '',
        email: '', // email would ideally be fetched from the User model if needed, but this is a fallback
        profession: updateData.profession || '',
        city: updateData.city || '',
        bio: updateData.bio || '',
        avatarUrl: updateData.avatarUrl,
      }
    });

    sendSuccess(res, updatedProfile);
  } catch (error) {
    next(error);
  }
};
