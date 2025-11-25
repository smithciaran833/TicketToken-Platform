import { AuthenticatedUser } from "../types/analytics-types";
import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';

interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    tenantId: string;
    role: string;
  };
}

export const authenticateJWT = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as AuthenticatedUser;
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
};

export const validateEventAccess = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { eventId } = req.params;
    const userTenantId = req.user?.tenantId;

    if (!userTenantId) {
      return res.status(401).json({ error: 'User tenant not found' });
    }

    // Validate event belongs to user's tenant
    // You'll need to implement this query in your actual database
    // const event = await this.db.query('SELECT tenant_id FROM events WHERE id = $1', [eventId]);
    // if (!event.rows.length || event.rows[0].tenant_id !== userTenantId) {
    //   return res.status(403).json({ error: 'Access denied' });
    // }

    next();
  } catch (error) {
    return res.status(500).json({ error: 'Access validation failed' });
  }
};
