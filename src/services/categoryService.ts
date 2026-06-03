/**
 * Default task categories
 */
export const DEFAULT_CATEGORIES = ['Work', 'Study', 'Personal'] as const;

/**
 * Get all available categories (default + custom)
 */
export const getAvailableCategories = (customCategories: string[]): string[] => {
  const allCategories = [...DEFAULT_CATEGORIES, ...customCategories];
  // Remove duplicates and sort
  return Array.from(new Set(allCategories)).sort();
};

/**
 * Check if a category is a default category
 */
export const isDefaultCategory = (category: string): boolean => {
  return DEFAULT_CATEGORIES.includes(category as typeof DEFAULT_CATEGORIES[number]);
};
