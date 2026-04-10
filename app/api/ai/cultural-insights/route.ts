import { NextRequest } from 'next/server';
import { aiService } from '@/services/ai';
import { sendSuccess, sendError } from '@/lib/api-response';
import logger from '@/lib/logger';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const insights = await aiService.getCulturalInsights({
      location: body.location,
      latitude: body.latitude,
      longitude: body.longitude,
      language: body.language || 'en',
    });

    return sendSuccess({
      location: body.location,
      insights,
    });
  } catch (error) {
    logger.error('Cultural insights error:', error);
    return sendError(error);
  }
}
