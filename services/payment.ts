import { prisma } from '@/lib/db';
import { NotFoundError, ValidationError, InternalServerError } from '@/lib/errors';
import logger from '@/lib/logger';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2023-10-16',
});

export interface CreateWalletInput {
  userId: string;
  currency?: string;
}

export interface AddFundsInput {
  walletId: string;
  amount: number;
  paymentMethodId: string;
}

export interface ProcessPaymentInput {
  fromWalletId: string;
  toVendorId: string;
  amount: number;
  description: string;
}

export class PaymentService {
  async createWallet(input: CreateWalletInput) {
    try {
      const wallet = await prisma.wallet.create({
        data: {
          userId: input.userId,
          balance: 0,
          currency: input.currency || 'USD',
        },
      });

      logger.info(`Wallet created for user: ${input.userId}`);
      return wallet;
    } catch (error) {
      logger.error('Wallet creation error:', error);
      throw error;
    }
  }

  async getWallet(walletId: string) {
    try {
      const wallet = await prisma.wallet.findUnique({
        where: { id: walletId },
        include: {
          linkedCards: true,
          transactions: {
            orderBy: { createdAt: 'desc' },
            take: 10,
          },
        },
      });

      if (!wallet) {
        throw new NotFoundError('Wallet');
      }

      return wallet;
    } catch (error) {
      logger.error('Wallet retrieval error:', error);
      throw error;
    }
  }

  async linkCard(walletId: string, paymentMethodId: string) {
    try {
      const paymentMethod = await stripe.paymentMethods.retrieve(paymentMethodId);

      if (paymentMethod.type !== 'card') {
        throw new ValidationError('Invalid payment method type');
      }

      const card = paymentMethod.card;
      if (!card) {
        throw new ValidationError('Card information not found');
      }

      const linkedCard = await prisma.linkedCard.create({
        data: {
          walletId,
          stripePaymentMethodId: paymentMethodId,
          cardBrand: card.brand.toUpperCase(),
          last4: card.last4,
          expiryMonth: card.exp_month,
          expiryYear: card.exp_year,
        },
      });

      logger.info(`Card linked to wallet: ${walletId}`);
      return linkedCard;
    } catch (error) {
      logger.error('Card linking error:', error);
      throw error;
    }
  }

  async addFunds(input: AddFundsInput) {
    try {
      const wallet = await this.getWallet(input.walletId);

      // Create Stripe charge
      const charge = await stripe.charges.create({
        amount: Math.round(input.amount * 100), // Convert to cents
        currency: wallet.currency.toLowerCase(),
        payment_method: input.paymentMethodId,
        confirm: true,
        metadata: {
          walletId: input.walletId,
        },
      });

      if (charge.status !== 'succeeded') {
        throw new InternalServerError('Payment processing failed');
      }

      // Update wallet balance
      const updatedWallet = await prisma.wallet.update({
        where: { id: input.walletId },
        data: {
          balance: { increment: input.amount },
        },
      });

      // Create transaction record
      await prisma.transaction.create({
        data: {
          walletId: input.walletId,
          type: 'TOPUP',
          amount: input.amount,
          currency: wallet.currency,
          status: 'COMPLETED',
          stripeTransactionId: charge.id,
          description: 'Wallet top-up',
        },
      });

      logger.info(`Funds added to wallet: ${input.walletId}, Amount: ${input.amount}`);
      return updatedWallet;
    } catch (error) {
      logger.error('Add funds error:', error);
      throw error;
    }
  }

  async processPayment(input: ProcessPaymentInput) {
    try {
      const fromWallet = await this.getWallet(input.fromWalletId);

      if (fromWallet.balance < input.amount) {
        throw new ValidationError('Insufficient funds');
      }

      // Deduct from source wallet
      await prisma.wallet.update({
        where: { id: input.fromWalletId },
        data: {
          balance: { decrement: input.amount },
        },
      });

      // Get vendor's wallet
      const vendor = await prisma.user.findUnique({
        where: { id: input.toVendorId },
        include: { wallet: true },
      });

      if (!vendor?.wallet) {
        throw new NotFoundError('Vendor wallet');
      }

      // Add to vendor's wallet
      await prisma.wallet.update({
        where: { id: vendor.wallet.id },
        data: {
          balance: { increment: input.amount },
        },
      });

      // Create transaction records
      const transaction = await prisma.transaction.create({
        data: {
          walletId: input.fromWalletId,
          type: 'PAYMENT',
          amount: input.amount,
          currency: fromWallet.currency,
          status: 'COMPLETED',
          description: input.description,
        },
      });

      await prisma.transaction.create({
        data: {
          walletId: vendor.wallet.id,
          type: 'PAYMENT',
          amount: input.amount,
          currency: fromWallet.currency,
          status: 'COMPLETED',
          description: `Received: ${input.description}`,
        },
      });

      logger.info(`Payment processed: From ${input.fromWalletId} to ${input.toVendorId}`);
      return transaction;
    } catch (error) {
      logger.error('Payment processing error:', error);
      throw error;
    }
  }
}

export const paymentService = new PaymentService();
