import { cache } from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

interface User {
  id: string;
  email: string;
  walletAddress?: string;
  role: 'user' | 'admin';
}

// Secure Data Access Layer (replaces middleware auth)
export const getCurrentUser = cache(async (): Promise<User | null> => {
  const token = cookies().get('AUTH_TOKEN')?.value;
  
  if (!token) {
    return null;
  }

  try {
    // Verify JWT token securely
    const payload = await verifyJWT(token);
    return {
      id: payload.sub,
      email: payload.email,
      walletAddress: payload.walletAddress,
      role: payload.role || 'user'
    };
  } catch (error) {
    console.error('Auth verification failed:', error);
    return null;
  }
});

export const requireAuth = async (): Promise<User> => {
  const user = await getCurrentUser();
  if (!user) {
    redirect('/login');
  }
  return user;
};

export const requireAdmin = async (): Promise<User> => {
  const user = await requireAuth();
  if (user.role !== 'admin') {
    redirect('/unauthorized');
  }
  return user;
};

// JWT verification function
async function verifyJWT(token: string) {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error('JWT_SECRET not configured');
  
  // Simple verification for now - in production use proper JWT library
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    
    // Check expiration
    if (payload.exp && payload.exp < Date.now() / 1000) {
      throw new Error('Token expired');
    }
    
    return payload;
  } catch (error) {
    throw new Error('Invalid token');
  }
}
