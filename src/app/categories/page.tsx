import { Metadata } from 'next';
import Link from 'next/link';
import { getAllCategories } from '@/lib/data';
import { formatNumber } from '@/lib/utils';

export const metadata: Metadata = {
  title: '应用分类',
  description: '浏览 Material You 应用的所有分类',
};

export default function CategoriesPage() {
  const categories = getAllCategories();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          应用分类
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          浏览 {categories.length} 个精心整理的应用分类
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/categories/${category.id}`}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-material-1 hover:shadow-material-3 transition-all duration-300 hover:-translate-y-1 p-6"
          >
            <div className="flex items-start space-x-4">
              <span className="text-5xl">{category.icon}</span>
              <div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">
                  {category.name}
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                  {category.nameEn}
                </p>
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-3">
                  {category.description}
                </p>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                  {formatNumber(category.count)} 个应用
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
