import { Router, Request, Response } from 'express';
import { authenticateToken } from '../middleware/auth';
import { db } from '../config/database';

export const apiRouter = Router();

// All API routes require authentication
apiRouter.use(authenticateToken);

// Get user profile
apiRouter.get('/profile', async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ error: 'User not authenticated' });
      return;
    }

    const result = await db.query(
      'SELECT id, email, created_at, updated_at FROM users WHERE id = $1',
      [req.user.id]
    );

    if (result.rows.length === 0) {
      res.status(404).json({ error: 'User not found' });
      return;
    }

    res.json({
      user: result.rows[0],
    });
  } catch (error) {
    console.error('Profile error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// Protected endpoint example
apiRouter.get('/protected', (_req: Request, res: Response): void => {
  res.json({
    message: 'This is a protected route',
    user: _req.user,
    timestamp: new Date().toISOString(),
  });
});

