import prisma from '../config/database.js';
import {
  CreateUserRequest,
  UpdateUserRequest,
} from '../zod-schema/user.schema.js';

/**
 * User service containing all user-related business logic
 */
export const userService = {
  /**
   * Create a new user
   * @param data User creation data
   * @returns Created user object
   */
  async createUser(data: CreateUserRequest) {
    return prisma.user.create({ data });
  },

  /**
   * Retrieve a user by ID
   * @param id User ID
   * @returns User object or null if not found
   */
  async getUserById(id: string) {
    return prisma.user.findUnique({ where: { id } });
  },

  /**
   * Retrieve all users
   * @returns Array of user objects
   */
  async listUsers() {
    return prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
    });
  },

  /**
   * Update a user
   * @param id User ID
   * @param data Partial user data to update
   * @returns Updated user object
   */
  async updateUser(id: string, data: UpdateUserRequest) {
    return prisma.user.update({
      where: { id },
      data,
    });
  },

  /**
   * Delete a user
   * @param id User ID
   * @returns Deleted user object
   */
  async deleteUser(id: string) {
    return prisma.user.delete({ where: { id } });
  },
};
