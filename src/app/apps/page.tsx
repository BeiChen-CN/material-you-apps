import { Metadata } from 'next';
import { getAllApps, getAllCategories, getAllTags } from '@/lib/data';
import AppsPageClient from '@/components/apps/AppsPageClient';

export const metadata: Metadata = {
  title: '浏览应用',
  description: '发现 1720+ 个支持 Material You 设计的 Android 应用',
};

export default function AppsPage() {
  const apps = getAllApps();
  const categories = getAllCategories();
  const tags = getAllTags();

  return (
    <AppsPageClient
      initialApps={apps}
      categories={categories}
      tags={tags}
    />
  );
}
