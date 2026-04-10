import { NextRequest } from 'next/server';
import { groupExpenseService } from '@/services/group-expense';
import { sendSuccess, sendError } from '@/lib/api-response';
import logger from '@/lib/logger';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const expense = await groupExpenseService.addExpense({
      groupId: body.groupId,
      payerId: body.payerId,
      amount: body.amount,
      currency: body.currency || 'USD',
      category: body.category,
      description: body.description,
      splitWith: body.splitWith || [],
    });

    return sendSuccess(expense, 201);
  } catch (error) {
    logger.error('Add expense error:', error);
    return sendError(error);
  }
}
