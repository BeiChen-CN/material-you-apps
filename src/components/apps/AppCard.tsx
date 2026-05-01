import Link from 'next/link';
import { App } from '@/types';
import TagBadge from '@/components/common/TagBadge';
import { getSourceLabel } from '@/lib/utils';

interface AppCardProps {
  app: App;
  className?: string;
}

export default function AppCard({ app, className = '' }: AppCardProps) {
  return (
    <Link
      href={`/apps/${app.id}`}
      className={`block bg-white dark:bg-gray-800 rounded-2xl shadow-material-1 hover:shadow-material-3 transition-all duration-300 hover:-translate-y-1 overflow-hidden ${className}`}
    >
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white line-clamp-1">
            {app.name}
          </h3>
          <div className="flex-shrink-0 ml-2 flex items-center gap-1.5">
            {app.oem && (
              <span className="px-2 py-1 text-xs font-medium rounded-full bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">
                {app.oem}
              </span>
            )}
            <span className="px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
              {getSourceLabel(app.source)}
            </span>
          </div>
        </div>

        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
          {app.category}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {app.tags.slice(0, 4).map((tag) => (
            <TagBadge key={tag} tag={tag} size="sm" />
          ))}
          {app.tags.length > 4 && (
            <span className="inline-flex items-center px-2 py-0.5 text-xs text-gray-500">
              +{app.tags.length - 4}
            </span>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {app.isOpenSource && (
              <span className="inline-flex items-center px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                开源
              </span>
            )}
            {app.isPaid && (
              <span className="inline-flex items-center px-2 py-1 text-xs font-medium rounded-full bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">
                付费
              </span>
            )}
            {!app.isMaintained && (
              <span className="inline-flex items-center px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200">
                停更
              </span>
            )}
          </div>

          <span className="text-blue-600 dark:text-blue-400 text-sm font-medium hover:underline">
            详情 →
          </span>
        </div>
      </div>
    </Link>
  );
}
