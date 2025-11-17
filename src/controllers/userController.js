import { validateUser, sanitizeUser } from '@qodo-test/shared-models';
import { generateId } from '../utils/helpers.js';
import * as db from '../db/database.js';

/**
 * Create a new user account
 * POST /api/users
 */
export const createUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    
    // Check if user already exists
    const existingUser = await db.findUserByEmail(email);
    if (existingUser) {
      return res.status(409).json({ 
        error: 'User with this email already exists' 
      });
    }
    
    // Create new user object
    const newUser = {
      id: generateId(),
      username,
      email,  // Uses 'email' field from shared-models
      passwordHash: await hashPassword(password),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    // Validate using shared-models validation
    validateUser(newUser);
    
    // Save to database
    const savedUser = await db.insertUser(newUser);
    
    // Return sanitized user (removes password)
    const safeUser = sanitizeUser(savedUser);
    
    res.status(201).json({ 
      message: 'User created successfully',
      user: safeUser 
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

/**
 * Get user profile by ID
 * GET /api/users/:id
 */
export const getUserProfile = async (req, res) => {
  try {
    const { id } = req.params;
    
    const user = await db.findUserById(id);
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    // Return user data with email field
    res.json({
      id: user.id,
      username: user.username,
      email: user.email,  // Returns 'email' field
      memberSince: user.createdAt,
      lastUpdated: user.updatedAt
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Update user profile
 * PUT /api/users/:id
 */
export const updateUserProfile = async (req, res) => {
  try {
    const { id } = req.params;
    const { username, email } = req.body;
    
    const user = await db.findUserById(id);
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    // Update fields
    const updatedUser = {
      ...user,
      username: username || user.username,
      email: email || user.email,  // Updates 'email' field
      updatedAt: new Date()
    };
    
    // Validate updated user
    validateUser(updatedUser);
    
    // Save changes
    await db.updateUser(id, updatedUser);
    
    // Return sanitized response
    const safeUser = sanitizeUser(updatedUser);
    
    res.json({ 
      message: 'Profile updated successfully',
      user: safeUser 
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

/**
 * Get all users (admin only)
 * GET /api/users
 */
export const getAllUsers = async (req, res) => {
  try {
    const users = await db.findAllUsers();
    
    // Sanitize all users
    const safeUsers = users.map(user => sanitizeUser(user));
    
    res.json({ 
      count: safeUsers.length,
      users: safeUsers 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Helper function (would normally be imported)
async function hashPassword(password) {
  // Placeholder - would use bcrypt in real implementation
  return `hashed_${password}`;
}
