import { ListTodo, CheckCircle2, Clock, TrendingUp } from 'lucide-react';
import { useDashboardStats, useRecentTasks } from '@/hooks/useTasks';
import { StatsCard } from '@/components/StatsCard';
import { TaskCard } from '@/components/TaskCard';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { EmptyState } from '@/components/EmptyState';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useNavigate } from 'react-router-dom';
import { completeTask, uncompleteTask, deleteTask } from '@/services/taskService';
import { toast } from 'sonner';
import { Task } from '@/types';

/**
 * Dashboard page component
 * Displays statistics and recent tasks
 */
export const Dashboard = () => {
  const { totalTasks, completedTasks, pendingTasks, completionPercentage, loading: statsLoading } =
    useDashboardStats();
  const { recentTasks, loading: tasksLoading } = useRecentTasks();
  const navigate = useNavigate();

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
    navigate('/tasks', { state: { editingTask: task } });
  };

  if (statsLoading || tasksLoading) {
    return <LoadingSpinner text="Loading dashboard..." />;
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Statistics */}
      <div>
        <h2 className="text-3xl font-bold mb-6">Dashboard Overview</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Total Tasks"
            value={totalTasks}
            icon={ListTodo}
            iconColor="bg-blue-500/10 text-blue-600 dark:text-blue-400"
          />
          <StatsCard
            title="Completed"
            value={completedTasks}
            icon={CheckCircle2}
            iconColor="bg-green-500/10 text-green-600 dark:text-green-400"
          />
          <StatsCard
            title="Pending"
            value={pendingTasks}
            icon={Clock}
            iconColor="bg-yellow-500/10 text-yellow-600 dark:text-yellow-400"
          />
          <StatsCard
            title="Completion Rate"
            value={`${completionPercentage}%`}
            icon={TrendingUp}
            iconColor="bg-purple-500/10 text-purple-600 dark:text-purple-400"
          />
        </div>
      </div>

      {/* Recent Tasks */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Recent Tasks</CardTitle>
          <Button onClick={() => navigate('/tasks')}>View All</Button>
        </CardHeader>
        <CardContent>
          {recentTasks.length === 0 ? (
            <EmptyState
              icon={ListTodo}
              title="No tasks yet"
              description="Start by creating your first task to stay organized and productive."
              action={
                <Button onClick={() => navigate('/tasks')}>Create Your First Task</Button>
              }
            />
          ) : (
            <div className="space-y-4">
              {recentTasks.map((task) => (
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
        </CardContent>
      </Card>
    </div>
  );
};
