import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllCategories, getCategoryById, getAppsByCategory } from '@/lib/data';
import AppList from '@/components/apps/AppList';
import { formatNumber } from '@/lib/utils';

interface CategoryPageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  const categories = getAllCategories();
  return categories.map((category) => ({
    slug: category.id,
  }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const category = getCategoryById(params.slug);
  if (!category) {
    return { title: '分类未找到' };
  }
  return {
    title: category.name,
    description: `${category.name} - ${category.description}`,
  };
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const category = getCategoryById(params.slug);

  if (!category) {
    notFound();
  }

  const apps = getAppsByCategory(params.slug);
  const isOEM = params.slug === 'oem';

  const oemGroups = isOEM
    ? Object.entries(
        apps.reduce((acc, app) => {
          const oem = app.oem || '其他';
          if (!acc[oem]) acc[oem] = [];
          acc[oem].push(app);
          return acc;
        }, {} as Record<string, typeof apps>)
      ).sort((a, b) => b[1].length - a[1].length)
    : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <nav className="mb-8">
        <ol className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
          <li>
            <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400">首页</Link>
          </li>
          <li>/</li>
          <li>
            <Link href="/categories" className="hover:text-blue-600 dark:hover:text-blue-400">分类</Link>
          </li>
          <li>/</li>
          <li className="text-gray-900 dark:text-white">{category.name}</li>
        </ol>
      </nav>

      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-material-2 p-8 mb-8">
        <div className="flex items-start space-x-6">
          <span className="text-6xl">{category.icon}</span>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              {category.name}
            </h1>
            <p className="text-gray-500 dark:text-gray-400 mb-3">{category.nameEn}</p>
            <p className="text-gray-600 dark:text-gray-300 mb-4">{category.description}</p>
            <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
              {formatNumber(apps.length)} 个应用
            </span>
          </div>
        </div>
      </div>

      {isOEM && oemGroups.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-material-1 p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">厂商分布</h2>
          <div className="flex flex-wrap gap-3">
            {oemGroups.map(([oem, oemApps]) => (
              <div
                key={oem}
                className="inline-flex items-center px-4 py-2 rounded-xl bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800"
              >
                <span className="text-sm font-medium text-purple-800 dark:text-purple-200">
                  {oem}
                </span>
                <span className="ml-2 px-2 py-0.5 rounded-full text-xs font-medium bg-purple-200 dark:bg-purple-800 text-purple-800 dark:text-purple-200">
                  {oemApps.length}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <AppList apps={apps} />
    </div>
  );
}
