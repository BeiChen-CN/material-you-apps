import { cn, formatNumber } from '@/lib/utils';

interface StatsCardProps {
  title: string;
  value: number;
  icon: string;
  description?: string;
  trend?: 'up' | 'down' | 'neutral';
  className?: string;
}

export default function StatsCard({
  title,
  value,
  icon,
  description,
  trend = 'neutral',
  className,
}: StatsCardProps) {
  return (
    <div
      className={cn(
        'bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-material-1 hover:shadow-material-2 transition-shadow',
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
            {title}
          </p>
          <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
            {formatNumber(value)}
          </p>
          {description && (
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {description}
            </p>
          )}
        </div>
        <span className="text-4xl">{icon}</span>
      </div>
      {trend !== 'neutral' && (
        <div className="mt-4 flex items-center">
          <span
            className={cn(
              'text-sm font-medium',
              trend === 'up' ? 'text-green-600' : 'text-red-600'
            )}
          >
            {trend === 'up' ? '↑' : '↓'}
          </span>
          <span className="ml-2 text-sm text-gray-500">vs 上月</span>
        </div>
      )}
    </div>
  );
}
