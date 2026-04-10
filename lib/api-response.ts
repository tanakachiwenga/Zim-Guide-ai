import { NextRequest, NextResponse } from 'next/server';
import { APIError } from './errors';
import logger from './logger';

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  code?: string;
  statusCode: number;
}

export function sendSuccess<T>(data: T, statusCode: number = 200): NextResponse<ApiResponse<T>> {
  return NextResponse.json(
    {
      success: true,
      data,
      statusCode,
    },
    { status: statusCode }
  );
}

export function sendError(error: unknown, statusCode?: number): NextResponse<ApiResponse> {
  if (error instanceof APIError) {
    logger.error({
      error: error.message,
      code: error.code,
      statusCode: error.statusCode,
    });
    return NextResponse.json(
      {
        success: false,
        error: error.message,
        code: error.code,
        statusCode: error.statusCode,
      },
      { status: error.statusCode }
    );
  }

  const message = error instanceof Error ? error.message : 'Unknown error';
  const code = 'INTERNAL_SERVER_ERROR';

  logger.error({
    error: message,
    code,
    statusCode: 500,
  });

  return NextResponse.json(
    {
      success: false,
      error: message,
      code,
      statusCode: 500,
    },
    { status: 500 }
  );
}

export async function withErrorHandling(
  handler: (req: NextRequest) => Promise<NextResponse>
): Promise<(req: NextRequest) => Promise<NextResponse>> {
  return async (req: NextRequest) => {
    try {
      return await handler(req);
    } catch (error) {
      return sendError(error);
    }
  };
}
