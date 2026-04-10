import { NextRequest } from 'next/server';
import { offlineMapService } from '@/services/offline-map';
import { sendSuccess, sendError } from '@/lib/api-response';
import logger from '@/lib/logger';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const result = await offlineMapService.cacheMapsForTrip({
      userId: body.userId,
      tripId: body.tripId,
      latitude: body.latitude,
      longitude: body.longitude,
      zoomLevel: body.zoomLevel || 15,
      radiusKm: body.radiusKm || 5,
    });

    return sendSuccess(result, 201);
  } catch (error) {
    logger.error('Map caching error:', error);
    return sendError(error);
  }
}
