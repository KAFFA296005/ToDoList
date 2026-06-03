import { useState, useEffect } from 'react';
import { Plus, ListTodo } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { Task, TaskFilters as TaskFiltersType } from '@/types';
import { useTasks } from '@/hooks/useTasks';
import { useCategories } from '@/hooks/useCategories';
import { TaskCard } from '@/components/TaskCard';
import { TaskFilters } from '@/components/TaskFilters';
import { TaskFormModal } from '@/components/TaskFormModal';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { EmptyState } from '@/components/EmptyState';
import { Button } from '@/components/ui/Button';
import { completeTask, uncompleteTask, deleteTask } from '@/services/taskService';
import { toast } from 'sonner';

/**
 * Tasks page component
 * Displays all tasks with filtering and search capabilities
 */
export const Tasks = () => {
  const location = useLocation();
  const [filters, setFilters] = useState<TaskFiltersType>({
    status: 'all',
    priority: 'all',
    category: 'all',
    searchQuery: '',
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const { tasks, loading: tasksLoading } = useTasks(filters);
  const { categories, loading: categoriesLoading } = useCategories();

  // Handle editing task from navigation state
  useEffect(() => {
    if (location.state?.editingTask) {
      setEditingTask(location.state.editingTask);
      setIsModalOpen(true);
      // Clear the state
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  const handleToggleComplete = async (taskId: string, completed: boolean) => {
    try {
      if (completed) {
        await completeTask(taskId);
        toast.success('Task marked as completed');
      } else {
        await uncompleteTask(taskId);
        toast.success('Task marked as pending');
      }
    } catch (error) {
      toast.error('Failed to update task');
    }
  };

  const handleDelete = async (taskId: string) => {
    try {
      await deleteTask(taskId);
      toast.success('Task deleted successfully');
    } catch (error) {
      toast.error('Failed to delete task');
    }
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleCreateNew = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setEditingTask(null);
  };

  if (tasksLoading || categoriesLoading) {
    return <LoadingSpinner text="Loading tasks..." />;
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold">My Tasks</h2>
          <p className="text-muted-foreground mt-1">
            Manage and organize your tasks efficiently
          </p>
        </div>
        <Button onClick={handleCreateNew} className="w-full sm:w-auto">
          <Plus className="h-4 w-4 mr-2" />
          New Task
        </Button>
      </div>

      {/* Filters */}
      <TaskFilters filters={filters} onFiltersChange={setFilters} categories={categories} />

      {/* Tasks List */}
      {tasks.length === 0 ? (
        <EmptyState
          icon={ListTodo}
          title={filters.searchQuery || filters.status !== 'all' ? 'No tasks found' : 'No tasks yet'}
          description={
            filters.searchQuery || filters.status !== 'all'
              ? 'Try adjusting your filters or search query.'
              : 'Start by creating your first task to stay organized and productive.'
          }
          action={
            !filters.searchQuery && filters.status === 'all' && (
              <Button onClick={handleCreateNew}>
                <Plus className="h-4 w-4 mr-2" />
                Create Your First Task
              </Button>
            )
          }
        />
      ) : (
        <div className="space-y-4">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onToggleComplete={handleToggleComplete}
            />
          ))}
        </div>
      )}

      {/* Task Form Modal */}
      <TaskFormModal
        open={isModalOpen}
        onOpenChange={handleModalClose}
        editingTask={editingTask}
      />
    </div>
  );
};
