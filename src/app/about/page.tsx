import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '关于',
  description: '关于 Material You Apps 项目',
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-material-2 p-8 mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
          关于 Material You Apps
        </h1>
        <div className="prose prose-lg dark:prose-invert max-w-none">
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Material You Apps 是一个开源项目，旨在收录和展示所有支持 Material You 设计语言的 Android 应用。
            我们的目标是帮助用户发现优秀的 Material You 应用，同时为开发者提供设计参考。
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            什么是 Material You？
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Material You 是 Google 在 Android 12 (API 31) 中引入的新一代设计语言。它是 Material Design 的演进版本，
            强调个性化、动态取色和更圆润的设计元素。Material You 的核心特性包括：
          </p>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 mb-6 space-y-2">
            <li>动态取色 (Dynamic Colors)：根据用户壁纸自动生成主题色彩</li>
            <li>Monet 取色引擎：Android 12 引入的系统级取色 API</li>
            <li>更圆润的设计元素：更大的圆角、更柔和的阴影</li>
            <li>Motion 设计：更流畅的动画和过渡效果</li>
            <li>Material 3 Expressive：最新的情感化设计规范</li>
          </ul>

          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            标签说明
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">设计规范标签</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                <li><code className="bg-gray-200 dark:bg-gray-600 px-1 rounded">MD</code> - Material Design 基础适配</li>
                <li><code className="bg-gray-200 dark:bg-gray-600 px-1 rounded">MY</code> - Material You 完整支持</li>
                <li><code className="bg-gray-200 dark:bg-gray-600 px-1 rounded">Monet</code> - 支持 Monet 动态取色</li>
                <li><code className="bg-gray-200 dark:bg-gray-600 px-1 rounded">MD3E</code> - Material 3 Expressive</li>
              </ul>
            </div>
            <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">状态标签</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                <li><code className="bg-gray-200 dark:bg-gray-600 px-1 rounded">FOSS</code> - 自由开源软件</li>
                <li><code className="bg-gray-200 dark:bg-gray-600 px-1 rounded">💰</code> - 付费应用</li>
                <li><code className="bg-gray-200 dark:bg-gray-600 px-1 rounded">🪦</code> - 停止维护</li>
                <li><code className="bg-gray-200 dark:bg-gray-600 px-1 rounded">🐾</code> - 作者推荐</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            数据来源
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            本项目的数据来源于社区贡献者维护的 GitHub 仓库。我们通过自动化脚本解析 Markdown 文件，
            提取应用信息并生成结构化的 JSON 数据。数据更新流程如下：
          </p>
          <ol className="list-decimal list-inside text-gray-600 dark:text-gray-300 mb-6 space-y-2">
            <li>社区贡献者在 GitHub 上提交应用信息</li>
            <li>维护者审核并合并 Pull Request</li>
            <li>运行数据解析脚本生成 JSON 文件</li>
            <li>网站自动部署更新</li>
          </ol>

          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            参与贡献
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            我们欢迎社区贡献！如果您发现有支持 Material You 但未被收录的应用，
            或者发现数据有误，请通过以下方式参与贡献：
          </p>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 mb-6 space-y-2">
            <li>在 GitHub 上提交 Issue</li>
            <li>提交 Pull Request 添加应用信息</li>
            <li>分享项目给更多人</li>
          </ul>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-center">
        <h2 className="text-2xl font-bold text-white mb-4">
          开始探索
        </h2>
        <p className="text-blue-100 mb-6">
          发现 1720+ 个支持 Material You 设计的 Android 应用
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/apps"
            className="inline-flex items-center justify-center px-8 py-3 rounded-2xl text-lg font-semibold bg-white text-blue-600 hover:bg-gray-100 transition-colors"
          >
            浏览应用
          </Link>
          <Link
            href="/categories"
            className="inline-flex items-center justify-center px-8 py-3 rounded-2xl text-lg font-semibold bg-transparent border-2 border-white text-white hover:bg-white/10 transition-colors"
          >
            查看分类
          </Link>
        </div>
      </div>
    </div>
  );
}
