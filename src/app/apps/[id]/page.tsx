import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllApps, getAppById, getRelatedApps } from '@/lib/data';
import TagBadge from '@/components/common/TagBadge';
import AppCard from '@/components/apps/AppCard';
import { getSourceLabel, getDesignLevelLabel } from '@/lib/utils';

interface AppDetailPageProps {
  params: { id: string };
}

export async function generateStaticParams() {
  const apps = getAllApps();
  return apps.map((app) => ({
    id: app.id,
  }));
}

export async function generateMetadata({ params }: AppDetailPageProps): Promise<Metadata> {
  const app = getAppById(params.id);
  if (!app) {
    return { title: '应用未找到' };
  }
  return {
    title: app.name,
    description: `${app.name} - ${app.category} - 支持 Material You 设计的 Android 应用`,
  };
}

export default function AppDetailPage({ params }: AppDetailPageProps) {
  const app = getAppById(params.id);

  if (!app) {
    notFound();
  }

  const relatedApps = getRelatedApps(app, 6);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <nav className="mb-8">
        <ol className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
          <li>
            <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400">首页</Link>
          </li>
          <li>/</li>
          <li>
            <Link href="/apps" className="hover:text-blue-600 dark:hover:text-blue-400">应用</Link>
          </li>
          <li>/</li>
          <li className="text-gray-900 dark:text-white">{app.name}</li>
        </ol>
      </nav>

      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-material-2 p-8 mb-8">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              {app.name}
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mb-4">{app.category}</p>
            <div className="flex flex-wrap gap-2">
              {app.tags.map((tag) => (
                <TagBadge key={tag} tag={tag} size="md" />
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <a
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 rounded-2xl font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-material-2"
            >
              访问应用
              <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-material-1 p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">应用信息</h2>
          <dl className="space-y-4">
            <div className="flex justify-between">
              <dt className="text-gray-600 dark:text-gray-400">来源</dt>
              <dd className="font-medium text-gray-900 dark:text-white">{getSourceLabel(app.source)}</dd>
            </div>
            {app.oem && (
              <div className="flex justify-between">
                <dt className="text-gray-600 dark:text-gray-400">厂商</dt>
                <dd>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">
                    {app.oem}
                  </span>
                </dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-gray-600 dark:text-gray-400">设计规范</dt>
              <dd className="font-medium text-gray-900 dark:text-white">{getDesignLevelLabel(app.designLevel)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-600 dark:text-gray-400">开源状态</dt>
              <dd>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${app.isOpenSource ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'}`}>
                  {app.isOpenSource ? '开源' : '闭源'}
                </span>
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-600 dark:text-gray-400">付费状态</dt>
              <dd>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${app.isPaid ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'}`}>
                  {app.isPaid ? '付费' : '免费'}
                </span>
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-600 dark:text-gray-400">维护状态</dt>
              <dd>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${app.isMaintained ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'}`}>
                  {app.isMaintained ? '维护中' : '已停更'}
                </span>
              </dd>
            </div>
          </dl>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-material-1 p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">设计规范说明</h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-medium text-gray-900 dark:text-white mb-1">当前等级</h3>
              <p className="text-gray-600 dark:text-gray-400">{getDesignLevelLabel(app.designLevel)}</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-white mb-1">什么是 Material You？</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Material You 是 Google 在 Android 12 中引入的新一代设计语言，强调个性化和动态取色。
                应用可以根据用户壁纸自动生成主题色彩，实现独特的个性化体验。
              </p>
            </div>
          </div>
        </div>
      </div>

      {relatedApps.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">相关应用</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedApps.map((relatedApp) => (
              <AppCard key={relatedApp.id} app={relatedApp} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
