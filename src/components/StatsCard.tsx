import { LucideIcon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import { cn } from '@/utils/cn';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  description?: string;
  iconColor?: string;
}

/**
 * Statistics card component for dashboard
 */
export const StatsCard = ({ title, value, icon: Icon, description, iconColor }: StatsCardProps) => {
  return (
    <Card className="animate-fade-in">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="text-3xl font-bold">{value}</p>
            {description && <p className="text-xs text-muted-foreground">{description}</p>}
          </div>
          <div className={cn('p-3 rounded-full', iconColor || 'bg-primary/10')}>
            <Icon className={cn('h-6 w-6', iconColor ? '' : 'text-primary')} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
