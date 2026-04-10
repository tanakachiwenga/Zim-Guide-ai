import { NextRequest } from 'next/server';
import { groupExpenseService } from '@/services/group-expense';
import { sendSuccess, sendError } from '@/lib/api-response';
import logger from '@/lib/logger';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const group = await groupExpenseService.createGroup({
      creatorId: body.creatorId,
      name: body.name,
      description: body.description,
      memberIds: body.memberIds || [body.creatorId],
    });

    return sendSuccess(group, 201);
  } catch (error) {
    logger.error('Group creation error:', error);
    return sendError(error);
  }
}
