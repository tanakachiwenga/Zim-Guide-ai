import { NextRequest } from 'next/server';
import { aiService } from '@/services/ai';
import { sendSuccess, sendError } from '@/lib/api-response';
import logger from '@/lib/logger';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const translation = await aiService.translateWithContext({
      text: body.text,
      targetLanguage: body.targetLanguage,
    });

    return sendSuccess({
      originalText: body.text,
      targetLanguage: body.targetLanguage,
      translation,
    });
  } catch (error) {
    logger.error('Translation error:', error);
    return sendError(error);
  }
}
