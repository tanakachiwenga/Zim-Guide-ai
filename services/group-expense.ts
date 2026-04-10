import { prisma } from '@/lib/db';
import { NotFoundError, ValidationError, InternalServerError } from '@/lib/errors';
import logger from '@/lib/logger';
import { calculateExpenseSplit } from '@/lib/utils';

export interface CreateGroupInput {
  creatorId: string;
  name: string;
  description?: string;
  memberIds: string[];
}

export interface AddExpenseInput {
  groupId: string;
  payerId: string;
  amount: number;
  currency: string;
  category: string;
  description: string;
  splitWith: string[]; // User IDs to split with
}

export interface SettleExpenseInput {
  expenseId: string;
  fromUserId: string;
  toUserId: string;
  amount: number;
}

export class GroupExpenseService {
  /**
   * Create a new travel group
   */
  async createGroup(input: CreateGroupInput) {
    try {
      const group = await prisma.group.create({
        data: {
          creatorId: input.creatorId,
          name: input.name,
          description: input.description,
          members: {
            create: [
              {
                memberId: input.creatorId,
                role: 'ADMIN',
              },
              ...input.memberIds
                .filter((id) => id !== input.creatorId)
                .map((id) => ({
                  memberId: id,
                  role: 'MEMBER' as const,
                })),
            ],
          },
          purse: {
            create: {
              balance: 0,
              description: `Group purse for ${input.name}`,
            },
          },
        },
        include: {
          members: true,
          purse: true,
        },
      });

      logger.info(`Group created: ${group.id} by user: ${input.creatorId}`);
      return group;
    } catch (error) {
      logger.error('Group creation error:', error);
      throw error;
    }
  }

  /**
   * Add an expense to the group
   */
  async addExpense(input: AddExpenseInput) {
    try {
      // Validate group exists
      const group = await prisma.group.findUnique({
        where: { id: input.groupId },
      });

      if (!group) {
        throw new NotFoundError('Group');
      }

      // Validate payer is in group
      const isMember = await prisma.groupMember.findUnique({
        where: {
          groupId_memberId: {
            groupId: input.groupId,
            memberId: input.payerId,
          },
        },
      });

      if (!isMember) {
        throw new ValidationError('Payer is not a group member');
      }

      // Calculate splits
      const participants = [input.payerId, ...input.splitWith].filter(
        (v, i, a) => a.indexOf(v) === i
      ); // Remove duplicates
      const splits = calculateExpenseSplit(input.amount, participants);

      // Create expense
      const expense = await prisma.expense.create({
        data: {
          groupId: input.groupId,
          payerId: input.payerId,
          description: input.description,
          amount: input.amount,
          currency: input.currency,
          category: input.category as any,
          splits: {
            create: Object.entries(splits).map(([userId, amount]) => ({
              userId,
              amount,
            })),
          },
        },
        include: {
          splits: true,
        },
      });

      logger.info(`Expense added to group: ${input.groupId}, Amount: ${input.amount}`);
      return expense;
    } catch (error) {
      logger.error('Add expense error:', error);
      throw error;
    }
  }

  /**
   * Get group balance and settlement summary
   */
  async getGroupSettlement(groupId: string) {
    try {
      const group = await prisma.group.findUnique({
        where: { id: groupId },
        include: {
          expenses: {
            include: {
              splits: true,
            },
          },
          members: true,
          purse: {
            include: {
              contributions: true,
            },
          },
        },
      });

      if (!group) {
        throw new NotFoundError('Group');
      }

      // Calculate who owes whom
      const settlements: Record<string, Record<string, number>> = {};

      group.members.forEach((member) => {
        settlements[member.memberId] = {};
        group.members.forEach((other) => {
          if (member.memberId !== other.memberId) {
            settlements[member.memberId][other.memberId] = 0;
          }
        });
      });

      // Calculate balances
      group.expenses.forEach((expense) => {
        expense.splits.forEach((split) => {
          if (split.userId !== expense.payerId) {
            const amount = expense.amount / expense.splits.length;

            if (!settlements[split.userId]) {
              settlements[split.userId] = {};
            }

            settlements[split.userId][expense.payerId] =
              (settlements[split.userId][expense.payerId] || 0) + amount;
          }
        });
      });

      return {
        groupId,
        groupName: group.name,
        totalExpenses: group.expenses.length,
        totalAmount: group.expenses.reduce((sum, e) => sum + e.amount, 0),
        purseBalance: group.purse?.balance || 0,
        settlements,
        members: group.members.map((m) => ({
          memberId: m.memberId,
          role: m.role,
        })),
      };
    } catch (error) {
      logger.error('Group settlement error:', error);
      throw error;
    }
  }

  /**
   * Contribute to group purse
   */
  async contributeToGroupPurse(groupId: string, userId: string, amount: number) {
    try {
      const group = await prisma.group.findUnique({
        where: { id: groupId },
        include: { purse: true },
      });

      if (!group) {
        throw new NotFoundError('Group');
      }

      if (!group.purse) {
        throw new InternalServerError('Group purse not found');
      }

      // Create contribution
      const contribution = await prisma.purseContribution.create({
        data: {
          purseId: group.purse.id,
          contributorId: userId,
          amount,
        },
      });

      // Update purse balance
      await prisma.groupPurse.update({
        where: { id: group.purse.id },
        data: {
          balance: { increment: amount },
        },
      });

      logger.info(`Contribution to group purse: ${groupId}, User: ${userId}, Amount: ${amount}`);

      return contribution;
    } catch (error) {
      logger.error('Contribution error:', error);
      throw error;
    }
  }

  /**
   * Get expense summary for a user in a group
   */
  async getUserExpenseSummary(groupId: string, userId: string) {
    try {
      const expenses = await prisma.expense.findMany({
        where: {
          groupId,
          OR: [{ payerId: userId }, { splits: { some: { userId } } }],
        },
        include: {
          splits: true,
        },
      });

      let totalSpent = 0;
      let totalOwes = 0;

      expenses.forEach((expense) => {
        if (expense.payerId === userId) {
          totalSpent += expense.amount;
        }

        const userSplit = expense.splits.find((s) => s.userId === userId);
        if (userSplit) {
          totalOwes += userSplit.amount;
        }
      });

      return {
        userId,
        groupId,
        totalSpent,
        totalOwes,
        balance: totalSpent - totalOwes,
        expenseCount: expenses.length,
      };
    } catch (error) {
      logger.error('User expense summary error:', error);
      throw error;
    }
  }
}

export const groupExpenseService = new GroupExpenseService();
