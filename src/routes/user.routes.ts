import { Router } from 'express';
import { userController } from '../controllers/user.controller.js';
import { validate } from '../middleware/validate.js';
import {
  createUserSchema,
  updateUserSchema,
} from '../zod-schema/user.schema.js';

const router = Router();

/**
 * POST /api/users
 * Create a new user
 */
router.post('/', validate(createUserSchema), userController.create);

/**
 * GET /api/users
 * List all users
 */
router.get('/', userController.list);

/**
 * GET /api/users/:id
 * Get a specific user by ID
 */
router.get('/:id', userController.getById);

/**
 * PUT /api/users/:id
 * Update a user
 */
router.put('/:id', validate(updateUserSchema), userController.update);

/**
 * DELETE /api/users/:id
 * Delete a user
 */
router.delete('/:id', userController.delete);

export default router;
