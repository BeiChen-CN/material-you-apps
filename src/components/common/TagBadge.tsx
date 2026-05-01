import { cn } from '@/lib/utils';

interface TagBadgeProps {
  tag: string;
  variant?: 'default' | 'design' | 'source' | 'status' | 'other';
  size?: 'sm' | 'md';
  className?: string;
}

const tagVariants: Record<string, string> = {
  'MD': 'bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-200',
  'MD-': 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200',
  'MY': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  'MDY': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  'Monet': 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-200',
  'Full': 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200',
  'MD3E': 'bg-violet-100 text-violet-800 dark:bg-violet-900 dark:text-violet-200',
  'M3E': 'bg-violet-100 text-violet-800 dark:bg-violet-900 dark:text-violet-200',
  'FOSS': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  'FORK': 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
  'MOD': 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200',
  'PORT': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  'TODO': 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
  '💰': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  '💴': 'bg-rose-100 text-rose-800 dark:bg-rose-900 dark:text-rose-200',
  '🪦': 'bg-stone-100 text-stone-800 dark:bg-stone-700 dark:text-stone-200',
  '👻': 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-200',
  '🐾': 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200',
  'Multi': 'bg-sky-100 text-sky-800 dark:bg-sky-900 dark:text-sky-200',
};

export default function TagBadge({ tag, size = 'sm', className }: TagBadgeProps) {
  const variantClass = tagVariants[tag] || 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full font-medium',
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm',
        variantClass,
        className
      )}
    >
      {tag}
    </span>
  );
}
