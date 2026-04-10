import { NextRequest } from 'next/server';
import { authService } from '@/services/auth';
import { sendSuccess, sendError } from '@/lib/api-response';
import logger from '@/lib/logger';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { user, token } = await authService.register({
      email: body.email,
      name: body.name,
      password: body.password,
      userType: body.userType || 'TOURIST',
    });

    return sendSuccess(
      {
        user,
        token,
        message: 'Registration successful',
      },
      201
    );
  } catch (error) {
    logger.error('Registration error:', error);
    return sendError(error);
  }
}
