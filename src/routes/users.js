import express from 'express';
import * as userController from '../controllers/userController.js';

const router = express.Router();

/**
 * User Routes
 */

// Create new user
router.post('/', userController.createUser);

// Get all users
router.get('/', userController.getAllUsers);

// Get user by ID
router.get('/:id', userController.getUserProfile);

// Update user profile
router.put('/:id', userController.updateUserProfile);

export default router;
