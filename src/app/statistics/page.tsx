import { Metadata } from 'next';
import { getStatistics } from '@/lib/data';
import StatsCard from '@/components/common/StatsCard';
import { formatNumber } from '@/lib/utils';

export const metadata: Metadata = {
  title: '数据统计',
  description: 'Material You 应用数据统计概览',
};

export default function StatisticsPage() {
  const statistics = getStatistics();

  const maxCategoryCount = Math.max(...statistics.categoryDistribution.map(c => c.count));
  const maxDesignCount = Math.max(...statistics.designDistribution.map(d => d.count));
  const maxSourceCount = Math.max(...statistics.sourceDistribution.map(s => s.count));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          数据统计
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Material You 应用生态数据概览
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
        <StatsCard
          title="应用总数"
          value={statistics.totalApps}
          icon="📱"
        />
        <StatsCard
          title="开源应用"
          value={statistics.openSourceApps}
          icon="🔓"
        />
        <StatsCard
          title="付费应用"
          value={statistics.paidApps}
          icon="💰"
        />
        <StatsCard
          title="维护中"
          value={statistics.maintainedApps}
          icon="✅"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-material-1 p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">分类分布</h2>
          <div className="space-y-4">
            {statistics.categoryDistribution.map((category) => (
              <div key={category.name} className="flex items-center">
                <span className="w-32 text-sm text-gray-600 dark:text-gray-400 truncate">
                  {category.name}
                </span>
                <div className="flex-1 mx-4 bg-gray-200 dark:bg-gray-700 rounded-full h-4 overflow-hidden">
                  <div
                    className="bg-blue-600 h-full rounded-full transition-all duration-500"
                    style={{ width: `${(category.count / maxCategoryCount) * 100}%` }}
                  />
                </div>
                <span className="w-12 text-right text-sm font-medium text-gray-900 dark:text-white">
                  {formatNumber(category.count)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-material-1 p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">设计规范分布</h2>
          <div className="space-y-4">
            {statistics.designDistribution.map((design) => (
              <div key={design.name} className="flex items-center">
                <span className="w-20 text-sm text-gray-600 dark:text-gray-400 truncate">
                  {design.name}
                </span>
                <div className="flex-1 mx-4 bg-gray-200 dark:bg-gray-700 rounded-full h-4 overflow-hidden">
                  <div
                    className="bg-purple-600 h-full rounded-full transition-all duration-500"
                    style={{ width: `${(design.count / maxDesignCount) * 100}%` }}
                  />
                </div>
                <span className="w-12 text-right text-sm font-medium text-gray-900 dark:text-white">
                  {formatNumber(design.count)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-material-1 p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">来源分布</h2>
          <div className="space-y-4">
            {statistics.sourceDistribution.map((source) => (
              <div key={source.name} className="flex items-center">
                <span className="w-20 text-sm text-gray-600 dark:text-gray-400 truncate">
                  {source.name}
                </span>
                <div className="flex-1 mx-4 bg-gray-200 dark:bg-gray-700 rounded-full h-4 overflow-hidden">
                  <div
                    className="bg-green-600 h-full rounded-full transition-all duration-500"
                    style={{ width: `${(source.count / maxSourceCount) * 100}%` }}
                  />
                </div>
                <span className="w-12 text-right text-sm font-medium text-gray-900 dark:text-white">
                  {formatNumber(source.count)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-material-1 p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">热门标签</h2>
          <div className="flex flex-wrap gap-2">
            {statistics.topTags.map((tag) => (
              <span
                key={tag.id}
                className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
              >
                {tag.name}
                <span className="ml-1.5 text-xs text-gray-500 dark:text-gray-400">
                  {formatNumber(tag.count)}
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {statistics.oemDistribution && statistics.oemDistribution.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-material-1 p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">OEM 厂商分布</h2>
          <div className="space-y-4">
            {statistics.oemDistribution.map((oem) => {
              const maxOemCount = Math.max(...statistics.oemDistribution.map(o => o.count));
              return (
                <div key={oem.name} className="flex items-center">
                  <span className="w-20 text-sm text-gray-600 dark:text-gray-400 truncate">
                    {oem.name}
                  </span>
                  <div className="flex-1 mx-4 bg-gray-200 dark:bg-gray-700 rounded-full h-4 overflow-hidden">
                    <div
                      className="bg-purple-600 h-full rounded-full transition-all duration-500"
                      style={{ width: `${(oem.count / maxOemCount) * 100}%` }}
                    />
                  </div>
                  <span className="w-12 text-right text-sm font-medium text-gray-900 dark:text-white">
                    {formatNumber(oem.count)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-center">
        <h2 className="text-2xl font-bold text-white mb-4">
          数据来源于开源社区
        </h2>
        <p className="text-blue-100 max-w-2xl mx-auto">
          这份数据由社区贡献者维护，收录了所有已知支持 Material You 设计语言的 Android 应用。
          如果您发现有遗漏或错误，欢迎通过 GitHub 提交贡献。
        </p>
      </div>
    </div>
  );
}
