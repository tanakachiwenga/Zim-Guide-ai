import { NextRequest } from 'next/server';
import { authService } from '@/services/auth';
import { sendSuccess, sendError } from '@/lib/api-response';
import logger from '@/lib/logger';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { user, token } = await authService.login({
      email: body.email,
      password: body.password,
    });

    return sendSuccess(
      {
        user,
        token,
        message: 'Login successful',
      },
      200
    );
  } catch (error) {
    logger.error('Login error:', error);
    return sendError(error);
  }
}
