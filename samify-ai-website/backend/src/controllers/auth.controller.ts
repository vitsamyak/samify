import { Request, Response, NextFunction } from 'express';
import { prisma } from '../config/db';
import { sendSuccess, sendError } from '../utils/response';
import argon2 from 'argon2';
import crypto from 'crypto';
import { env } from '../config/env';
import { z } from 'zod';
import nodemailer from 'nodemailer';

const registerSchema = z.object({
  email: z.string().email().toLowerCase(),
  password: z.string().min(6),
  fullName: z.string().min(2),
});

const loginSchema = z.object({
  email: z.string().email().toLowerCase(),
  password: z.string(),
});

const generateSession = async (userId: string) => {
  const token = crypto.randomBytes(32).toString('hex');

  const tokenHash = crypto
    .createHash('sha256')
    .update(token)
    .digest('hex');

  const expiresAt = new Date(
    Date.now() + 7 * 24 * 60 * 60 * 1000
  );

  await prisma.session.create({
    data: {
      userId,
      tokenHash,
      expiresAt,
    },
  });

  return token;
};

/*
 * IMPORTANT:
 * Frontend and backend are on different sites.
 * Therefore the authentication cookie must use:
 *
 * sameSite: 'none'
 * secure: true
 */
const setCookie = (res: Response, token: string) => {
  res.cookie('token', token, {
    httpOnly: true,
    secure: true,
    sameSite: 'none',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
};

export const register = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const parseResult = registerSchema.safeParse(req.body);

    if (!parseResult.success) {
      return sendError(
        res,
        'Invalid input data: ' +
        parseResult.error.issues
          .map((e: any) => e.message)
          .join(', ')
      );
    }

    const { email, password, fullName } = parseResult.data;

    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return sendError(
        res,
        'User with this email already exists',
        409
      );
    }

    const passwordHash = await argon2.hash(password);

    const newUser = await prisma.$transaction(async (tx: any) => {
      const user = await tx.user.create({
        data: {
          email,
          passwordHash,
          profile: {
            create: {
              fullName,
              phone: '',
              email,
              profession: '',
              city: '',
              bio: '',
            },
          },
        },
        include: {
          profile: true,
        },
      });

      return user;
    });

    const token = await generateSession(newUser.id);

    setCookie(res, token);

    const { passwordHash: _, ...safeUser } = newUser;

    return sendSuccess(res, safeUser, 201);
  } catch (error) {
    next(error);
  }
};

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const parseResult = loginSchema.safeParse(req.body);

    if (!parseResult.success) {
      return sendError(res, 'Invalid input data');
    }

    const { email, password } = parseResult.data;

    const user = await prisma.user.findUnique({
      where: { email },
      include: {
        profile: true,
      },
    });

    if (!user || !user.passwordHash) {
      return sendError(
        res,
        'Invalid email or password',
        401
      );
    }

    const isPasswordValid = await argon2.verify(
      user.passwordHash,
      password
    );

    if (!isPasswordValid) {
      return sendError(
        res,
        'Invalid email or password',
        401
      );
    }

    const token = await generateSession(user.id);

    setCookie(res, token);

    const { passwordHash: _, ...safeUser } = user;

    return sendSuccess(res, safeUser);
  } catch (error) {
    next(error);
  }
};

export const logout = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const token = req.cookies.token;

    if (token) {
      const tokenHash = crypto
        .createHash('sha256')
        .update(token)
        .digest('hex');

      await prisma.session.deleteMany({
        where: {
          tokenHash,
        },
      });
    }

    res.clearCookie('token', {
      httpOnly: true,
      secure: true,
      sameSite: 'none',
    });

    return sendSuccess(res, {
      message: 'Logged out successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const me = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.userId;

    if (!userId) {
      return sendError(
        res,
        'Not authenticated',
        401
      );
    }

    const user = await prisma.user.findUnique({
      where: {
        id: userId,
      },
      include: {
        profile: true,
      },
    });

    if (!user) {
      return sendError(
        res,
        'User not found',
        404
      );
    }

    const { passwordHash: _, ...safeUser } = user;

    return sendSuccess(res, safeUser);
  } catch (error) {
    next(error);
  }
};

/* =========================
   GOOGLE OAUTH
========================= */

const getGoogleRedirectUri = () =>
  `${env.FRONTEND_URL}/api/auth/google/callback`;

const getGithubRedirectUri = () =>
  `${env.FRONTEND_URL}/api/auth/github/callback`;

export const googleOAuth = (
  req: Request,
  res: Response
) => {
  if (!env.GOOGLE_CLIENT_ID) {
    return sendError(
      res,
      'Google OAuth not configured',
      500
    );
  }

  const state = crypto
    .randomBytes(16)
    .toString('hex');

  res.cookie('oauth_state', state, {
    httpOnly: true,
    secure: true,
    sameSite: 'none',
    maxAge: 1000 * 60 * 10,
  });

  const next =
    req.query.next
      ? String(req.query.next)
      : '/';

  res.cookie('oauth_next', next, {
    httpOnly: true,
    secure: true,
    sameSite: 'none',
    maxAge: 1000 * 60 * 10,
  });

  const url = new URL(
    'https://accounts.google.com/o/oauth2/v2/auth'
  );

  url.searchParams.append(
    'client_id',
    env.GOOGLE_CLIENT_ID
  );

  url.searchParams.append(
    'redirect_uri',
    getGoogleRedirectUri()
  );

  url.searchParams.append(
    'response_type',
    'code'
  );

  url.searchParams.append(
    'scope',
    'email profile'
  );

  url.searchParams.append(
    'state',
    state
  );

  return res.redirect(url.toString());
};

export const googleOAuthCallback = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const {
      code,
      state,
      error,
    } = req.query;

    const storedState =
      req.cookies.oauth_state;

    const oauthNext =
      req.cookies.oauth_next || '/';

    res.clearCookie('oauth_state', {
      httpOnly: true,
      secure: true,
      sameSite: 'none',
    });

    res.clearCookie('oauth_next', {
      httpOnly: true,
      secure: true,
      sameSite: 'none',
    });

    if (
      error ||
      !code ||
      !state ||
      state !== storedState
    ) {
      return res.redirect(
        `${env.FRONTEND_URL}/login?error=auth`
      );
    }

    const tokenRes = await fetch(
      'https://oauth2.googleapis.com/token',
      {
        method: 'POST',
        headers: {
          'Content-Type':
            'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          client_id:
            env.GOOGLE_CLIENT_ID!,
          client_secret:
            env.GOOGLE_CLIENT_SECRET!,
          code: String(code),
          grant_type:
            'authorization_code',
          redirect_uri:
            getGoogleRedirectUri(),
        }),
      }
    );

    const tokenData =
      await tokenRes.json();

    if (!tokenRes.ok) {
      return res.redirect(
        `${env.FRONTEND_URL}/login?error=auth`
      );
    }

    const userRes = await fetch(
      'https://www.googleapis.com/oauth2/v2/userinfo',
      {
        headers: {
          Authorization:
            `Bearer ${tokenData.access_token}`,
        },
      }
    );

    const userData =
      await userRes.json();

    if (
      !userRes.ok ||
      !userData.email
    ) {
      return res.redirect(
        `${env.FRONTEND_URL}/login?error=auth`
      );
    }

    await handleOAuthLogin(
      res,
      'google',
      userData.id,
      userData.email.toLowerCase(),
      userData.name ||
      'Google User',
      userData.picture
    );

    return res.redirect(
      `${env.FRONTEND_URL}${oauthNext}`
    );
  } catch (err) {
    next(err);
  }
};

/* =========================
   GITHUB OAUTH
========================= */

export const githubOAuth = (
  req: Request,
  res: Response
) => {
  if (!env.GITHUB_CLIENT_ID) {
    return sendError(
      res,
      'GitHub OAuth not configured',
      500
    );
  }

  const state = crypto
    .randomBytes(16)
    .toString('hex');

  res.cookie('oauth_state', state, {
    httpOnly: true,
    secure: true,
    sameSite: 'none',
    maxAge: 1000 * 60 * 10,
  });

  const next =
    req.query.next
      ? String(req.query.next)
      : '/';

  res.cookie('oauth_next', next, {
    httpOnly: true,
    secure: true,
    sameSite: 'none',
    maxAge: 1000 * 60 * 10,
  });

  const url = new URL(
    'https://github.com/login/oauth/authorize'
  );

  url.searchParams.append(
    'client_id',
    env.GITHUB_CLIENT_ID
  );

  url.searchParams.append(
    'redirect_uri',
    getGithubRedirectUri()
  );

  url.searchParams.append(
    'scope',
    'user:email'
  );

  url.searchParams.append(
    'state',
    state
  );

  return res.redirect(url.toString());
};

export const githubOAuthCallback = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const {
      code,
      state,
      error,
    } = req.query;

    const storedState =
      req.cookies.oauth_state;

    const oauthNext =
      req.cookies.oauth_next || '/';

    res.clearCookie('oauth_state', {
      httpOnly: true,
      secure: true,
      sameSite: 'none',
    });

    res.clearCookie('oauth_next', {
      httpOnly: true,
      secure: true,
      sameSite: 'none',
    });

    if (
      error ||
      !code ||
      !state ||
      state !== storedState
    ) {
      return res.redirect(
        `${env.FRONTEND_URL}/login?error=auth`
      );
    }

    const tokenRes = await fetch(
      'https://github.com/login/oauth/access_token',
      {
        method: 'POST',
        headers: {
          'Content-Type':
            'application/x-www-form-urlencoded',
          Accept:
            'application/json',
        },
        body: new URLSearchParams({
          client_id:
            env.GITHUB_CLIENT_ID!,
          client_secret:
            env.GITHUB_CLIENT_SECRET!,
          code: String(code),
          grant_type:
            'authorization_code',
          redirect_uri:
            getGithubRedirectUri(),
        }),
      }
    );

    const tokenData =
      await tokenRes.json();

    if (
      !tokenRes.ok ||
      !tokenData.access_token
    ) {
      return res.redirect(
        `${env.FRONTEND_URL}/login?error=auth`
      );
    }

    const userRes = await fetch(
      'https://api.github.com/user',
      {
        headers: {
          Authorization:
            `Bearer ${tokenData.access_token}`,
          Accept:
            'application/vnd.github.v3+json',
        },
      }
    );

    const userData =
      await userRes.json();

    if (
      !userRes.ok ||
      !userData.id
    ) {
      return res.redirect(
        `${env.FRONTEND_URL}/login?error=auth`
      );
    }

    let email =
      userData.email;

    if (!email) {
      const emailRes =
        await fetch(
          'https://api.github.com/user/emails',
          {
            headers: {
              Authorization:
                `Bearer ${tokenData.access_token}`,
              Accept:
                'application/vnd.github.v3+json',
            },
          }
        );

      const emails =
        await emailRes.json();

      const primaryEmail =
        emails.find(
          (e: any) =>
            e.primary &&
            e.verified
        );

      if (primaryEmail) {
        email =
          primaryEmail.email;
      }
    }

    if (!email) {
      return res.redirect(
        `${env.FRONTEND_URL}/login?error=auth`
      );
    }

    await handleOAuthLogin(
      res,
      'github',
      String(userData.id),
      email.toLowerCase(),
      userData.name ||
      userData.login ||
      'GitHub User',
      userData.avatar_url
    );

    return res.redirect(
      `${env.FRONTEND_URL}${oauthNext}`
    );
  } catch (err) {
    next(err);
  }
};

/* =========================
   OAUTH LOGIN HELPER
========================= */

async function handleOAuthLogin(
  res: Response,
  provider: string,
  providerAccountId: string,
  email: string,
  fullName: string,
  avatarUrl?: string
) {
  let user =
    await prisma.user.findUnique({
      where: { email },
    });

  if (!user) {
    user =
      await prisma.user.create({
        data: {
          email,
          profile: {
            create: {
              fullName,
              phone: '',
              email,
              profession: '',
              city: '',
              bio: '',
              avatarUrl,
            },
          },
        },
      });
  }

  const existingOAuth =
    await prisma.oAuthAccount.findUnique({
      where: {
        provider_providerAccountId: {
          provider,
          providerAccountId,
        },
      },
    });

  if (!existingOAuth) {
    await prisma.oAuthAccount.create({
      data: {
        userId: user.id,
        provider,
        providerAccountId,
      },
    });
  }

  const token =
    await generateSession(user.id);

  setCookie(res, token);
}

/* =========================
   FORGOT PASSWORD
========================= */

export const forgotPassword = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email } =
      req.body;

    if (
      !email ||
      typeof email !== 'string'
    ) {
      return sendError(
        res,
        'Invalid email'
      );
    }

    const user =
      await prisma.user.findUnique({
        where: {
          email:
            email.toLowerCase(),
        },
      });

    if (!user) {
      return sendSuccess(res, {
        message:
          'If an account exists, a reset link will be sent.',
      });
    }

    const token =
      crypto.randomBytes(32).toString('hex');

    const tokenHash =
      crypto
        .createHash('sha256')
        .update(token)
        .digest('hex');

    const expiresAt =
      new Date(
        Date.now() +
        15 * 60 * 1000
      );

    await prisma.passwordResetToken.create({
      data: {
        userId: user.id,
        tokenHash,
        expiresAt,
      },
    });

    const resetLink =
      `${env.FRONTEND_URL}/reset-password?token=${token}`;

    if (
      env.SMTP_HOST &&
      env.SMTP_USER &&
      env.SMTP_PASS
    ) {
      const transporter =
        nodemailer.createTransport({
          host: env.SMTP_HOST,
          port:
            Number(env.SMTP_PORT) ||
            587,
          auth: {
            user:
              env.SMTP_USER,
            pass:
              env.SMTP_PASS,
          },
        });

      await transporter.sendMail({
        from:
          env.SMTP_FROM ||
          '"Samify" <noreply@samify.ai>',
        to: user.email,
        subject:
          'Reset your password',
        text:
          `Click the following link to reset your password: ${resetLink}`,
        html:
          `<p>Click the following link to reset your password: <a href="${resetLink}">${resetLink}</a></p>`,
      });

      console.log(
        `[Email] Password reset sent to ${user.email}`
      );
    } else {
      console.log(
        `[Email] Password reset link for ${user.email}: ${resetLink}`
      );
    }

    return sendSuccess(res, {
      message:
        'If an account exists, a reset link will be sent.',
      _debug_link:
        resetLink,
    });
  } catch (err) {
    next(err);
  }
};

/* =========================
   RESET PASSWORD
========================= */

export const resetPassword = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const {
      token,
      newPassword,
    } = req.body;

    if (
      !token ||
      !newPassword ||
      newPassword.length < 6
    ) {
      return sendError(
        res,
        'Invalid input'
      );
    }

    const tokenHash =
      crypto
        .createHash('sha256')
        .update(token)
        .digest('hex');

    const resetToken =
      await prisma.passwordResetToken.findUnique({
        where: {
          tokenHash,
        },
        include: {
          user: true,
        },
      });

    if (
      !resetToken ||
      resetToken.usedAt ||
      resetToken.expiresAt < new Date()
    ) {
      return sendError(
        res,
        'Invalid or expired reset token',
        400
      );
    }

    const passwordHash =
      await argon2.hash(
        newPassword
      );

    await prisma.$transaction([
      prisma.user.update({
        where: {
          id: resetToken.userId,
        },
        data: {
          passwordHash,
        },
      }),

      prisma.passwordResetToken.update({
        where: {
          id: resetToken.id,
        },
        data: {
          usedAt: new Date(),
        },
      }),
    ]);

    return sendSuccess(res, {
      message:
        'Password reset successfully',
    });
  } catch (err) {
    next(err);
  }
};