import { NextRequest } from 'next/server';
import { paymentService } from '@/services/payment';
import { sendSuccess, sendError } from '@/lib/api-response';
import logger from '@/lib/logger';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const wallet = await paymentService.createWallet({
      userId: body.userId,
      currency: body.currency || 'USD',
    });

    return sendSuccess(wallet, 201);
  } catch (error) {
    logger.error('Wallet creation error:', error);
    return sendError(error);
  }
}
