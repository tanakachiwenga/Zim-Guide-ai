import { prisma } from '@/lib/db';
import { hashPassword, verifyPassword, generateSessionToken } from '@/lib/utils';
import { AuthenticationError, ConflictError, NotFoundError, ValidationError } from '@/lib/errors';
import logger from '@/lib/logger';

export interface AuthRegisterInput {
  email: string;
  name: string;
  password: string;
  userType: 'TOURIST' | 'VENDOR' | 'LOCAL_GUIDE';
}

export interface AuthLoginInput {
  email: string;
  password: string;
}

export class AuthService {
  async register(input: AuthRegisterInput) {
    try {
      // Validate input
      if (!input.email || !input.password || !input.name) {
        throw new ValidationError('Email, password, and name are required');
      }

      // Check if user already exists
      const existingUser = await prisma.user.findUnique({
        where: { email: input.email },
      });

      if (existingUser) {
        throw new ConflictError('User with this email already exists');
      }

      // Hash password
      const passwordHash = await hashPassword(input.password);

      // Create user
      const user = await prisma.user.create({
        data: {
          email: input.email,
          name: input.name,
          passwordHash,
          userType: input.userType,
          wallet: {
            create: {
              balance: 0,
              currency: 'USD',
            },
          },
          aiPreferences: {
            create: {
              languagePreference: 'en',
            },
          },
        },
        select: {
          id: true,
          email: true,
          name: true,
          userType: true,
        },
      });

      logger.info(`User registered: ${user.id}`);

      // Generate session
      const token = generateSessionToken();
      await prisma.session.create({
        data: {
          sessionToken: token,
          userId: user.id,
          expires: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
        },
      });

      return { user, token };
    } catch (error) {
      logger.error('Registration error:', error);
      throw error;
    }
  }

  async login(input: AuthLoginInput) {
    try {
      // Find user
      const user = await prisma.user.findUnique({
        where: { email: input.email },
      });

      if (!user) {
        throw new AuthenticationError('Invalid email or password');
      }

      // Verify password
      const isValid = await verifyPassword(input.password, user.passwordHash || '');

      if (!isValid) {
        throw new AuthenticationError('Invalid email or password');
      }

      // Generate session
      const token = generateSessionToken();
      await prisma.session.create({
        data: {
          sessionToken: token,
          userId: user.id,
          expires: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        },
      });

      logger.info(`User logged in: ${user.id}`);

      return {
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          userType: user.userType,
        },
        token,
      };
    } catch (error) {
      logger.error('Login error:', error);
      throw error;
    }
  }

  async getSession(token: string) {
    try {
      const session = await prisma.session.findUnique({
        where: { sessionToken: token },
        include: { user: true },
      });

      if (!session || session.expires < new Date()) {
        throw new AuthenticationError('Invalid or expired session');
      }

      return session;
    } catch (error) {
      logger.error('Session validation error:', error);
      throw error;
    }
  }

  async logout(token: string) {
    try {
      await prisma.session.delete({
        where: { sessionToken: token },
      });

      logger.info('User logged out');
    } catch (error) {
      logger.error('Logout error:', error);
      throw error;
    }
  }
}

export const authService = new AuthService();
