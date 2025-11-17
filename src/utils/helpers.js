/**
 * Utility helper functions
 */

/**
 * Generate a unique ID
 */
export const generateId = () => {
  return `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Format date for API responses
 */
export const formatDate = (date) => {
  return new Date(date).toISOString();
};
