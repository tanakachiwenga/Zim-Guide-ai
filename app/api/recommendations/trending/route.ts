import { NextRequest } from 'next/server';
import { recommendationService } from '@/services/recommendation';
import { sendSuccess, sendError } from '@/lib/api-response';
import logger from '@/lib/logger';

export async function GET(request: NextRequest) {
  try {
    const trending = await recommendationService.getTrendingExperiences();

    return sendSuccess({
      count: trending.length,
      experiences: trending,
    });
  } catch (error) {
    logger.error('Trending experiences error:', error);
    return sendError(error);
  }
}
