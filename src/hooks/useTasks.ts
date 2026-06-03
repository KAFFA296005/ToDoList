import { useEffect, useState } from 'react';
import { Task, TaskFilters, DashboardStats } from '@/types';
import { subscribeToTasks } from '@/services/taskService';
import { useAuth } from '@/contexts/AuthContext';

/**
 * Hook to manage tasks with real-time updates and filtering
 */
export const useTasks = (filters?: TaskFilters) => {
  const { currentUser } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!currentUser) {
      setTasks([]);
      setLoading(false);
      return;
    }

    setLoading(true);

    // Subscribe to Firestore tasks
    const unsubscribe = subscribeToTasks(
      currentUser.uid,
      (updatedTasks) => {
        setTasks(updatedTasks);
        setLoading(false);
      },
      {
        status: filters?.status,
        priority: filters?.priority,
        category: filters?.category,
      }
    );

    return () => unsubscribe();
  }, [currentUser, filters?.status, filters?.priority, filters?.category]);

  // Apply search filter on the client side
  const filteredTasks = tasks.filter((task) => {
    if (!filters?.searchQuery) return true;
    const query = filters.searchQuery.toLowerCase();
    return (
      task.title.toLowerCase().includes(query) ||
      task.description.toLowerCase().includes(query) ||
      task.category.toLowerCase().includes(query)
    );
  });

  return { tasks: filteredTasks, loading };
};

/**
 * Hook to calculate dashboard statistics
 */
export const useDashboardStats = (): DashboardStats & { loading: boolean } => {
  const { tasks, loading } = useTasks();

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.status === 'completed').length;
  const pendingTasks = tasks.filter((task) => task.status === 'pending').length;
  const completionPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return {
    totalTasks,
    completedTasks,
    pendingTasks,
    completionPercentage,
    loading,
  };
};

/**
 * Hook to get recent tasks (last 5)
 */
export const useRecentTasks = () => {
  const { tasks, loading } = useTasks();
  const recentTasks = tasks.slice(0, 5);

  return { recentTasks, loading };
};
