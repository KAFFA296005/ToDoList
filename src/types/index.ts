/**
 * Task priority levels
 */
export type Priority = 'low' | 'medium' | 'high';

/**
 * Task status
 */
export type TaskStatus = 'pending' | 'completed';

/**
 * Task interface
 */
export interface Task {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: Priority;
  dueDate: string;
  status: TaskStatus;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * User interface
 */
export interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
}

/**
 * Dashboard statistics
 */
export interface DashboardStats {
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
  completionPercentage: number;
}

/**
 * Task filter options
 */
export interface TaskFilters {
  status?: TaskStatus | 'all';
  priority?: Priority | 'all';
  category?: string | 'all';
  searchQuery?: string;
}
