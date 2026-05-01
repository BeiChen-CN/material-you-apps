import Link from 'next/link';
import { getAllCategories, getStatistics, getAllApps } from '@/lib/data';
import StatsCard from '@/components/common/StatsCard';
import AppCard from '@/components/apps/AppCard';
import { formatNumber } from '@/lib/utils';

export default function Home() {
  const categories = getAllCategories();
  const statistics = getStatistics();
  const apps = getAllApps();

  const featuredApps = apps
    .filter(app => app.designLevel === 'MD3E' || app.designLevel === 'Full')
    .slice(0, 6);

  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 py-20">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl animate-float"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute bottom-10 left-1/2 w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply filter blur-xl animate-float" style={{ animationDelay: '4s' }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Material You
              <span className="block gradient-primary bg-clip-text text-transparent">
                应用集合
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
              最全面的 Material You 应用索引，收录 {formatNumber(statistics.totalApps)} 个支持 Material Design 3 设计语言的 Android 应用
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/apps"
                className="inline-flex items-center justify-center px-8 py-3 rounded-2xl text-lg font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-material-2 hover:shadow-material-3"
              >
                浏览应用
              </Link>
              <Link
                href="/categories"
                className="inline-flex items-center justify-center px-8 py-3 rounded-2xl text-lg font-semibold bg-white dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors shadow-material-1 hover:shadow-material-2"
              >
                查看分类
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <StatsCard
              title="应用总数"
              value={statistics.totalApps}
              icon="📱"
              description="收录的应用数量"
            />
            <StatsCard
              title="开源应用"
              value={statistics.openSourceApps}
              icon="🔓"
              description="自由开源软件"
            />
            <StatsCard
              title="应用分类"
              value={statistics.totalCategories}
              icon="📂"
              description="涵盖的类别"
            />
            <StatsCard
              title="设计标签"
              value={statistics.totalTags}
              icon="🏷️"
              description="可筛选的标签"
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              精选应用
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              这些应用已完全适配最新的 Material 3 Expressive 设计规范，代表了 Android 应用设计的最高水准
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredApps.map((app) => (
              <AppCard key={app.id} app={app} />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/apps"
              className="inline-flex items-center px-6 py-3 rounded-2xl font-semibold text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
            >
              查看所有应用 →
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              应用分类
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              浏览 {formatNumber(statistics.totalCategories)} 个精心整理的应用分类
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/categories/${category.id}`}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-material-1 hover:shadow-material-3 transition-all duration-300 hover:-translate-y-1 text-center"
              >
                <span className="text-4xl mb-3 block">{category.icon}</span>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                  {category.name}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {formatNumber(category.count)} 个应用
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            什么是 Material You？
          </h2>
          <p className="text-blue-100 max-w-3xl mx-auto mb-8 text-lg">
            Material You 是 Google 在 Android 12 中引入的新一代设计语言，强调个性化和动态取色。
            应用可以根据用户壁纸自动生成主题色彩，实现独特的个性化体验。
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6">
              <h3 className="text-xl font-semibold text-white mb-2">动态取色</h3>
              <p className="text-blue-100 text-sm">
                根据壁纸自动生成主题色彩，每个用户都有独特的视觉体验
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6">
              <h3 className="text-xl font-semibold text-white mb-2">圆润设计</h3>
              <p className="text-blue-100 text-sm">
                更大的圆角、更柔和的阴影，营造舒适的视觉感受
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6">
              <h3 className="text-xl font-semibold text-white mb-2">Expressive</h3>
              <p className="text-blue-100 text-sm">
                Material 3 Expressive 带来更丰富的动效和情感化设计
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
