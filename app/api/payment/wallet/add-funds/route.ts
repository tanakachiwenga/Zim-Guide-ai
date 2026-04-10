import { NextRequest } from 'next/server';
import { paymentService } from '@/services/payment';
import { sendSuccess, sendError } from '@/lib/api-response';
import logger from '@/lib/logger';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const result = await paymentService.addFunds({
      walletId: body.walletId,
      amount: body.amount,
      paymentMethodId: body.paymentMethodId,
    });

    return sendSuccess(result, 200);
  } catch (error) {
    logger.error('Add funds error:', error);
    return sendError(error);
  }
}
