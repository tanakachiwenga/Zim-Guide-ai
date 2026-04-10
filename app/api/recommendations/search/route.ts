import { NextRequest } from 'next/server';
import { recommendationService } from '@/services/recommendation';
import { sendSuccess, sendError } from '@/lib/api-response';
import logger from '@/lib/logger';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const query = searchParams.get('q') || '';
    const latitude = searchParams.get('lat') ? parseFloat(searchParams.get('lat')!) : undefined;
    const longitude = searchParams.get('lon') ? parseFloat(searchParams.get('lon')!) : undefined;
    const radiusKm = searchParams.get('radius') ? parseFloat(searchParams.get('radius')!) : undefined;

    const vendors = await recommendationService.searchVendors({
      query,
      latitude,
      longitude,
      radiusKm,
    });

    return sendSuccess({
      count: vendors.length,
      vendors,
    });
  } catch (error) {
    logger.error('Vendor search error:', error);
    return sendError(error);
  }
}
