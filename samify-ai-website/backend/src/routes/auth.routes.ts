import { Router } from 'express';
import { 
  register, login, logout, me,
  googleOAuth, googleOAuthCallback,
  githubOAuth, githubOAuthCallback,
  forgotPassword, resetPassword
} from '../controllers/auth.controller';
import { requireAuth } from '../middleware/requireAuth';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.post('/logout', logout);
router.get('/me', requireAuth, me);

// OAuth routes
router.get('/google', googleOAuth);
router.get('/google/callback', googleOAuthCallback);
router.get('/github', githubOAuth);
router.get('/github/callback', githubOAuthCallback);

// Password reset routes
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);

export default router;
