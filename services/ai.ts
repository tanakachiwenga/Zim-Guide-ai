import { prisma } from '@/lib/db';
import logger from '@/lib/logger';
import { InternalServerError, NotFoundError } from '@/lib/errors';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export interface CulturalInsightRequest {
  location: string;
  latitude: number;
  longitude: number;
  language?: string;
}

export interface TranslationRequest {
  text: string;
  targetLanguage: string; // "en", "sn" (Shona), "nd" (Ndebele)
}

export interface ITineraryRequest {
  tripId: string;
  destinations: string[];
  interests: string[];
  duration: number;
}

export class AIService {
  /**
   * Get cultural and historical insights for a location using RAG pattern
   */
  async getCulturalInsights(request: CulturalInsightRequest): Promise<string> {
    try {
      const systemPrompt = `You are an expert tour guide for Zimbabwe tourism. Provide deep, verifiable historical and cultural insights 
      about the location mentioned. Focus on:
      - Historical significance
      - Cultural heritage
      - Local traditions and customs
      - Authentic experiences visitors should have
      - Ubuntu philosophy and Ubuntu-centered engagement
      
      Keep responses factual, engaging, and suitable for modern travelers seeking authentic experiences.`;

      const userPrompt = `Provide detailed cultural and historical insights about ${request.location} at coordinates (${request.latitude}, ${request.longitude}). 
      Focus on authentic experiences and cultural significance. Language preference: ${request.language || 'English'}.`;

      const response = await openai.chat.completions.create({
        model: 'gpt-4-turbo-preview',
        messages: [
          {
            role: 'system',
            content: systemPrompt,
          },
          {
            role: 'user',
            content: userPrompt,
          },
        ],
        temperature: 0.7,
        max_tokens: 1000,
      });

      const insights = response.choices[0]?.message?.content || '';
      logger.info(`Cultural insights generated for: ${request.location}`);
      return insights;
    } catch (error) {
      logger.error('Cultural insights error:', error);
      throw new InternalServerError('Failed to generate cultural insights');
    }
  }

  /**
   * Translate text with cultural context awareness
   */
  async translateWithContext(request: TranslationRequest): Promise<string> {
    try {
      const languageMap: Record<string, string> = {
        en: 'English',
        sn: 'Shona',
        nd: 'Ndebele',
      };

      const targetLanguageName = languageMap[request.targetLanguage] || 'English';

      const systemPrompt = `You are a cultural translation expert for Zimbabwe. Translate the given text to ${targetLanguageName} 
      while maintaining cultural etiquette and appropriate greetings. Provide the translation in a natural, respectful manner.`;

      const userPrompt = `Translate the following to ${targetLanguageName}: "${request.text}"
      
      Also provide:
      1. The translation
      2. Cultural etiquette tips for using this phrase
      3. Alternative expressions if applicable`;

      const response = await openai.chat.completions.create({
        model: 'gpt-4-turbo-preview',
        messages: [
          {
            role: 'system',
            content: systemPrompt,
          },
          {
            role: 'user',
            content: userPrompt,
          },
        ],
        temperature: 0.5,
        max_tokens: 500,
      });

      const translation = response.choices[0]?.message?.content || '';
      logger.info(`Translation completed: ${request.targetLanguage}`);
      return translation;
    } catch (error) {
      logger.error('Translation error:', error);
      throw new InternalServerError('Failed to translate content');
    }
  }

  /**
   * Generate AI-powered itinerary for a trip
   */
  async generateItinerary(request: ITineraryRequest): Promise<Record<string, unknown>> {
    try {
      const systemPrompt = `You are an expert travel planner for Zimbabwe tourism. Generate a detailed, authentic itinerary that:
      - Prioritizes local, authentic experiences over mass tourism
      - Includes hidden gems and community-based tourism opportunities
      - Respects cultural sensitivities
      - Includes practical information (timing, costs, accessibility)
      - Incorporates Ubuntu philosophy and meaningful connections
      
      Structure the response as a day-by-day itinerary with activities, locations, and local insights.`;

      const userPrompt = `Create a ${request.duration}-day itinerary for Zimbabwe visiting: ${request.destinations.join(', ')}
      
      Interests: ${request.interests.join(', ')}
      
      Prioritize authentic, local experiences that connect travelers with Zimbabwean culture and heritage.
      Format as JSON with days array containing activities.`;

      const response = await openai.chat.completions.create({
        model: 'gpt-4-turbo-preview',
        messages: [
          {
            role: 'system',
            content: systemPrompt,
          },
          {
            role: 'user',
            content: userPrompt,
          },
        ],
        temperature: 0.7,
        max_tokens: 2000,
      });

      const itineraryText = response.choices[0]?.message?.content || '';

      // Save itinerary to database
      const aiItinerary = await prisma.aIItinerary.create({
        data: {
          tripId: request.tripId,
          itineraryData: {
            content: itineraryText,
            destinations: request.destinations,
            interests: request.interests,
            duration: request.duration,
          },
        },
      });

      logger.info(`Itinerary generated for trip: ${request.tripId}`);

      return {
        id: aiItinerary.id,
        content: itineraryText,
        generatedAt: aiItinerary.generatedAt,
      };
    } catch (error) {
      logger.error('Itinerary generation error:', error);
      throw new InternalServerError('Failed to generate itinerary');
    }
  }

  /**
   * Get etiquette and cultural guidance for travelers
   */
  async getEtiquideGuidance(culturalContext: string): Promise<string> {
    try {
      const systemPrompt = `You are a cultural consul tant for Zimbabwe. Provide practical, respectful guidance on local etiquette,
      greetings, gift-giving norms, and social customs. Focus on helping travelers engage authentically with Ubuntu philosophy.`;

      const userPrompt = `Provide etiquette and cultural guidance for: ${culturalContext}
      
      Include:
      1. Appropriate greetings
      2. Cultural taboos to avoid
      3. Gift-giving customs
      4. Dining etiquette
      5. Photography/interaction norms`;

      const response = await openai.chat.completions.create({
        model: 'gpt-4-turbo-preview',
        messages: [
          {
            role: 'system',
            content: systemPrompt,
          },
          {
            role: 'user',
            content: userPrompt,
          },
        ],
        temperature: 0.6,
        max_tokens: 1000,
      });

      const guidance = response.choices[0]?.message?.content || '';
      return guidance;
    } catch (error) {
      logger.error('Etiquette guidance error:', error);
      throw new InternalServerError('Failed to generate guidance');
    }
  }

  /**
   * Generate voice-ready response for voice assistant
   */
  async generateVoiceResponse(query: string, context: string): Promise<string> {
    try {
      const response = await openai.chat.completions.create({
        model: 'gpt-4-turbo-preview',
        messages: [
          {
            role: 'system',
            content: `You are a friendly, knowledgeable voice assistant for Zimbabwe tourism. Provide concise, conversational responses.
            Context: ${context}`,
          },
          {
            role: 'user',
            content: query,
          },
        ],
        temperature: 0.7,
        max_tokens: 300,
      });

      return response.choices[0]?.message?.content || 'Unable to generate response';
    } catch (error) {
      logger.error('Voice response generation error:', error);
      throw new InternalServerError('Failed to generate response');
    }
  }
}

export const aiService = new AIService();
