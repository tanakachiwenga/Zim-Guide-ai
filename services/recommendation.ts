import { prisma } from '@/lib/db';
import logger from '@/lib/logger';
import { NotFoundError, InternalServerError } from '@/lib/errors';
import { coordinateDistance } from '@/lib/utils';

export interface RecommendationFilter {
  latitude?: number;
  longitude?: number;
  radiusKm?: number;
  type?: string;
  minRating?: number;
  interests?: string[];
}

export interface VendorSearchInput {
  query: string;
  latitude?: number;
  longitude?: number;
  radiusKm?: number;
}

export class RecommendationService {
  /**
   * Get personalized recommendations based on user interests
   */
  async getPersonalizedRecommendations(
    userId: string,
    filter: RecommendationFilter = {}
  ) {
    try {
      // Get user preferences
      const userPrefs = await prisma.user.findUnique({
        where: { id: userId },
        select: {
          aiPreferences: true,
          trips: {
            orderBy: { createdAt: 'desc' },
            take: 1,
          },
        },
      });

      if (!userPrefs) {
        throw new NotFoundError('User');
      }

      const interests = filter.interests || userPrefs.aiPreferences?.interests || [];

      // Find vendors matching interests
      let query = prisma.recommendation.findMany({
        where: {
          score: {
            gte: filter.minRating || 3.5,
          },
        },
        include: {
          vendorProfile: true,
        },
        orderBy: {
          score: 'desc',
        },
        take: 10,
      });

      const recommendations = await query;

      // If location provided, sort by distance
      if (filter.latitude && filter.longitude) {
        const radiusKm = filter.radiusKm || 10;

        const nearby = recommendations.filter((rec) => {
          if (!rec.vendorProfile.latitude || !rec.vendorProfile.longitude) {
            return false;
          }

          const distance = coordinateDistance(
            filter.latitude!,
            filter.longitude!,
            rec.vendorProfile.latitude,
            rec.vendorProfile.longitude
          );

          return distance <= radiusKm;
        });

        return nearby;
      }

      return recommendations;
    } catch (error) {
      logger.error('Recommendation retrieval error:', error);
      throw error;
    }
  }

  /**
   * Search for vendors by type or name
   */
  async searchVendors(input: VendorSearchInput) {
    try {
      const vendors = await prisma.vendorProfile.findMany({
        where: {
          OR: [
            { businessName: { contains: input.query, mode: 'insensitive' } },
            { description: { contains: input.query, mode: 'insensitive' } },
          ],
        },
        include: {
          reviews: true,
          user: true,
        },
        take: 20,
      });

      // Filter by location if provided
      if (input.latitude && input.longitude) {
        const radiusKm = input.radiusKm || 10;

        const nearby = vendors.filter((vendor) => {
          if (!vendor.latitude || !vendor.longitude) {
            return false;
          }

          const distance = coordinateDistance(
            input.latitude!,
            input.longitude!,
            vendor.latitude,
            vendor.longitude
          );

          return distance <= radiusKm;
        });

        return nearby;
      }

      return vendors;
    } catch (error) {
      logger.error('Vendor search error:', error);
      throw error;
    }
  }

  /**
   * Get trending vendors/experiences
   */
  async getTrendingExperiences() {
    try {
      const trending = await prisma.recommendation.findMany({
        where: {
          recommendationType: 'TRENDING',
        },
        include: {
          vendorProfile: true,
        },
        orderBy: {
          createdAt: 'desc',
        },
        take: 10,
      });

      return trending;
    } catch (error) {
      logger.error('Trending experiences error:', error);
      throw error;
    }
  }

  /**
   * Get community favorites
   */
  async getCommunityFavorites() {
    try {
      const favorites = await prisma.vendorProfile.findMany({
        where: {
          averageRating: {
            gte: 4.5,
          },
          totalReviews: {
            gte: 5,
          },
        },
        include: {
          reviews: {
            take: 5,
            orderBy: { createdAt: 'desc' },
          },
          user: true,
        },
        orderBy: {
          averageRating: 'desc',
        },
        take: 10,
      });

      return favorites;
    } catch (error) {
      logger.error('Community favorites error:', error);
      throw error;
    }
  }

  /**
   * Get authentic experiences (community-based tourism)
   */
  async getAuthenticExperiences() {
    try {
      const authentic = await prisma.recommendation.findMany({
        where: {
          recommendationType: 'AUTHENTIC_EXPERIENCE',
        },
        include: {
          vendorProfile: true,
        },
        orderBy: {
          score: 'desc',
        },
        take: 10,
      });

      return authentic;
    } catch (error) {
      logger.error('Authentic experiences error:', error);
      throw error;
    }
  }

  /**
   * Get budget-friendly options
   */
  async getBudgetFriendly() {
    try {
      const budgetFriendly = await prisma.recommendation.findMany({
        where: {
          recommendationType: 'BUDGET_FRIENDLY',
        },
        include: {
          vendorProfile: true,
        },
        orderBy: {
          score: 'desc',
        },
        take: 10,
      });

      return budgetFriendly;
    } catch (error) {
      logger.error('Budget-friendly recommendations error:', error);
      throw error;
    }
  }

  /**
   * Record a recommendation interaction for analytics
   */
  async recordInteraction(
    userId: string,
    vendorId: string,
    type: 'view' | 'click' | 'booking'
  ) {
    try {
      logger.info(`Recommendation interaction: ${userId} - ${vendorId} - ${type}`);
      // Could be extended to track analytics and improve recommendations
    } catch (error) {
      logger.error('Interaction recording error:', error);
    }
  }
}

export const recommendationService = new RecommendationService();
