import { useEffect, useState } from 'react';
import { subscribeToCategories } from '@/services/taskService';
import { getAvailableCategories, DEFAULT_CATEGORIES } from '@/services/categoryService';
import { useAuth } from '@/contexts/AuthContext';

/**
 * Hook to get all available categories (default + custom)
 */
export const useCategories = () => {
  const { currentUser } = useAuth();
  const [customCategories, setCustomCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!currentUser) {
      setCustomCategories([]);
      setLoading(false);
      return;
    }

    setLoading(true);

    const unsubscribe = subscribeToCategories(currentUser.uid, (categories) => {
      // Filter out default categories to get only custom ones
      const custom = categories.filter(
        (cat) => !DEFAULT_CATEGORIES.includes(cat as typeof DEFAULT_CATEGORIES[number])
      );
      setCustomCategories(custom);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [currentUser]);

  const allCategories = getAvailableCategories(customCategories);

  return { categories: allCategories, customCategories, loading };
};
