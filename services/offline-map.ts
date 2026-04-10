import { prisma } from '@/lib/db';
import logger from '@/lib/logger';
import { NotFoundError, InternalServerError } from '@/lib/errors';

export interface MapCacheRequest {
  userId: string;
  tripId?: string;
  latitude: number;
  longitude: number;
  zoomLevel: number;
  radiusKm?: number;
}

export interface EmergencySafetyInfo {
  nearestEmergencyContact: string;
  coordinates: [number, number];
  instructions: string;
}

export class OfflineMapService {
  /**
   * Cache maps for offline usage - "Sync-First" architecture
   */
  async cacheMapsForTrip(request: MapCacheRequest) {
    try {
      // Get trip details
      const trip = await prisma.trip.findUnique({
        where: { id: request.tripId || '' },
        include: { locations: true },
      });

      if (request.tripId && !trip) {
        throw new NotFoundError('Trip');
      }

      // Calculate cache expiration (30 days)
      const expiresAt = new Date();
      expiresAt.setDate(expiresAt.getDate() + 30);

      // Create offline map sync record
      const mapSync = await prisma.offlineMapSync.create({
        data: {
          userId: request.userId,
          tripId: request.tripId,
          latitude: request.latitude,
          longitude: request.longitude,
          zoomLevel: request.zoomLevel,
          mapDataPath: this.generateMapPath(request.latitude, request.longitude),
          expiresAt,
        },
      });

      logger.info(`Maps cached for user: ${request.userId}, Trip: ${request.tripId}`);

      return {
        mapSyncId: mapSync.id,
        expiresAt: mapSync.expiresAt,
        size: this.estimateMapSize(request.zoomLevel, request.radiusKm || 5),
      };
    } catch (error) {
      logger.error('Map caching error:', error);
      throw error;
    }
  }

  /**
   * Get cached maps for a user
   */
  async getCachedMaps(userId: string) {
    try {
      const cached = await prisma.offlineMapSync.findMany({
        where: {
          userId,
          expiresAt: {
            gte: new Date(),
          },
        },
        orderBy: {
          syncedAt: 'desc',
        },
      });

      return cached;
    } catch (error) {
      logger.error('Get cached maps error:', error);
      throw error;
    }
  }

  /**
   * Provide offline navigation intelligence
   */
  async getOfflineNavigation(
    latitude: number,
    longitude: number,
    destination: string
  ): Promise<Record<string, unknown>> {
    try {
      return {
        route: {
          start: { latitude, longitude },
          destination,
          estimatedDistance: '12.5 km',
          estimatedTime: '25 minutes',
          directions: [
            'Head north on Main Street for 2 km',
            'Turn right at the junction',
            'Continue for 10 km',
          ],
        },
        offlineDataRequirement: 'Maps for Main Street area',
        fallbackOptions: [
          'Use compass navigation',
          'Ask locals for directions',
          'Call emergency contact',
        ],
      };
    } catch (error) {
      logger.error('Offline navigation error:', error);
      throw new InternalServerError('Failed to generate offline navigation');
    }
  }

  /**
   * Get emergency safety information for offline mode
   */
  async getEmergencySafetyInfo(latitude: number, longitude: number): Promise<EmergencySafetyInfo> {
    try {
      // This would be populated with real emergency contacts and safe spots
      return {
        nearestEmergencyContact: 'Zimbabwe Emergency Services',
        coordinates: [latitude, longitude],
        instructions: `You are in a remote area. 
        1. Stay calm and in one location
        2. If possible, call +263 (Emergency Services)
        3. Mark your location using GPS coordinates: ${latitude}, ${longitude}
        4. Use offline map to navigate to nearest safe location
        5. Contact your accommodation or tour operator`,
      };
    } catch (error) {
      logger.error('Emergency safety info error:', error);
      throw error;
    }
  }

  /**
   * Sync offline data periodically
   */
  async syncOfflineData(userId: string) {
    try {
      const maps = await this.getCachedMaps(userId);

      // Check for expired maps
      const now = new Date();
      const expiredMaps = maps.filter((m) => m.expiresAt < now);

      // Delete expired maps
      if (expiredMaps.length > 0) {
        await prisma.offlineMapSync.deleteMany({
          where: {
            id: {
              in: expiredMaps.map((m) => m.id),
            },
          },
        });

        logger.info(`Deleted ${expiredMaps.length} expired maps for user: ${userId}`);
      }

      return {
        activeMaps: maps.filter((m) => m.expiresAt >= now).length,
        expiredMapsRemoved: expiredMaps.length,
      };
    } catch (error) {
      logger.error('Offline data sync error:', error);
      throw error;
    }
  }

  /**
   * Get offline critical facts for a location
   */
  async getOfflineLocationFacts(locationId: string): Promise<string[]> {
    try {
      const location = await prisma.location.findUnique({
        where: { id: locationId },
      });

      if (!location) {
        throw new NotFoundError('Location');
      }

      return [
        `Name: ${location.name}`,
        `Type: ${location.type}`,
        location.description || '',
        location.historicalContext || '',
        location.culturalSignificance || '',
        `Coordinates: ${location.latitude}, ${location.longitude}`,
      ].filter(Boolean);
    } catch (error) {
      logger.error('Offline facts retrieval error:', error);
      throw error;
    }
  }

  // Private utility methods
  private generateMapPath(latitude: number, longitude: number): string {
    return `/offline-maps/${latitude.toFixed(2)}_${longitude.toFixed(2)}.mbtiles`;
  }

  private estimateMapSize(zoomLevel: number, radiusKm: number): string {
    // Rough estimation: larger zoom and radius = larger file
    const baseSize = 5; // MB
    const sizeMultiplier = (zoomLevel / 15) * (radiusKm / 5);
    const totalSize = Math.round(baseSize * (1 + sizeMultiplier));
    return `${totalSize}MB`;
  }
}

export const offlineMapService = new OfflineMapService();
