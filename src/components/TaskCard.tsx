import { Calendar, Edit, Trash2, CheckCircle2, Circle } from 'lucide-react';
import { format } from 'date-fns';
import { Task } from '@/types';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/utils/cn';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onToggleComplete: (taskId: string, completed: boolean) => void;
}

/**
 * Individual task card component
 */
export const TaskCard = ({ task, onEdit, onDelete, onToggleComplete }: TaskCardProps) => {
  const isCompleted = task.status === 'completed';
  const isOverdue = !isCompleted && new Date(task.dueDate) < new Date();

  const priorityColors = {
    low: 'bg-green-500/10 text-green-700 dark:text-green-400',
    medium: 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-400',
    high: 'bg-red-500/10 text-red-700 dark:text-red-400',
  };

  return (
    <Card
      className={cn(
        'animate-slide-in transition-all hover:shadow-md',
        isCompleted && 'opacity-70'
      )}
    >
      <CardContent className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3 flex-1">
            <button
              onClick={() => onToggleComplete(task.id, !isCompleted)}
              className="mt-1 transition-colors hover:text-primary"
            >
              {isCompleted ? (
                <CheckCircle2 className="h-5 w-5 text-primary" />
              ) : (
                <Circle className="h-5 w-5" />
              )}
            </button>

            <div className="flex-1 space-y-2">
              <h3
                className={cn(
                  'font-semibold text-lg',
                  isCompleted && 'line-through text-muted-foreground'
                )}
              >
                {task.title}
              </h3>

              {task.description && (
                <p
                  className={cn(
                    'text-sm text-muted-foreground',
                    isCompleted && 'line-through'
                  )}
                >
                  {task.description}
                </p>
              )}

              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="text-xs">
                  {task.category}
                </Badge>
                <Badge className={cn('text-xs', priorityColors[task.priority])}>
                  {task.priority.toUpperCase()}
                </Badge>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Calendar className="h-3 w-3" />
                  <span className={cn(isOverdue && 'text-red-600 font-medium')}>
                    {format(new Date(task.dueDate), 'MMM dd, yyyy')}
                  </span>
                  {isOverdue && <span className="text-red-600">(Overdue)</span>}
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onEdit(task)}
              className="h-8 w-8"
            >
              <Edit className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onDelete(task.id)}
              className="h-8 w-8 text-destructive hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
