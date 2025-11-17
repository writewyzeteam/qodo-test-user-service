/**
 * Simple in-memory database for testing
 * In production, this would connect to PostgreSQL/MongoDB
 */

let users = [];

/**
 * Find user by email address
 */
export const findUserByEmail = async (email) => {
  return users.find(user => user.email === email);  // Uses 'email' field
};

/**
 * Find user by ID
 */
export const findUserById = async (id) => {
  return users.find(user => user.id === id);
};

/**
 * Insert new user
 */
export const insertUser = async (user) => {
  users.push(user);
  return user;
};

/**
 * Update existing user
 */
export const updateUser = async (id, updatedUser) => {
  const index = users.findIndex(user => user.id === id);
  if (index !== -1) {
    users[index] = updatedUser;
    return updatedUser;
  }
  throw new Error('User not found');
};

/**
 * Find all users
 */
export const findAllUsers = async () => {
  return users;
};

/**
 * Delete user
 */
export const deleteUser = async (id) => {
  const index = users.findIndex(user => user.id === id);
  if (index !== -1) {
    users.splice(index, 1);
    return true;
  }
  return false;
};

/**
 * Clear all users (for testing)
 */
export const clearDatabase = () => {
  users = [];
};
