'use client';

import { useState, useMemo } from 'react';
import { App, Category, Tag } from '@/types';
import SearchBar from '@/components/common/SearchBar';
import AppList from '@/components/apps/AppList';
import AppFilters from '@/components/apps/AppFilters';

interface AppsPageClientProps {
  initialApps: App[];
  categories: Category[];
  tags: Tag[];
}

export default function AppsPageClient({
  initialApps,
  categories,
  tags,
}: AppsPageClientProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedDesignLevel, setSelectedDesignLevel] = useState<string | null>(null);
  const [selectedSource, setSelectedSource] = useState<string | null>(null);
  const [selectedOEM, setSelectedOEM] = useState<string | null>(null);
  const [showOpenSourceOnly, setShowOpenSourceOnly] = useState<boolean | null>(null);
  const [showPaidOnly, setShowPaidOnly] = useState<boolean | null>(null);
  const [showMaintainedOnly, setShowMaintainedOnly] = useState<boolean | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const filteredApps = useMemo(() => {
    let filtered = [...initialApps];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        app =>
          app.name.toLowerCase().includes(query) ||
          app.category.toLowerCase().includes(query) ||
          app.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }

    if (selectedCategory) {
      filtered = filtered.filter(app => app.categoryId === selectedCategory);
    }

    if (selectedTags.length > 0) {
      filtered = filtered.filter(app =>
        selectedTags.some(tag => app.tags.includes(tag))
      );
    }

    if (selectedDesignLevel) {
      filtered = filtered.filter(app => app.designLevel === selectedDesignLevel);
    }

    if (selectedSource) {
      filtered = filtered.filter(app => app.source === selectedSource);
    }

    if (selectedOEM) {
      filtered = filtered.filter(app => app.oem === selectedOEM);
    }

    if (showOpenSourceOnly === true) {
      filtered = filtered.filter(app => app.isOpenSource);
    }

    if (showPaidOnly === true) {
      filtered = filtered.filter(app => app.isPaid);
    }

    if (showMaintainedOnly === false) {
      filtered = filtered.filter(app => !app.isMaintained);
    }

    return filtered;
  }, [
    initialApps,
    searchQuery,
    selectedCategory,
    selectedTags,
    selectedDesignLevel,
    selectedSource,
    selectedOEM,
    showOpenSourceOnly,
    showPaidOnly,
    showMaintainedOnly,
  ]);

  const handleTagChange = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const handleReset = () => {
    setSearchQuery('');
    setSelectedCategory(null);
    setSelectedTags([]);
    setSelectedDesignLevel(null);
    setSelectedSource(null);
    setSelectedOEM(null);
    setShowOpenSourceOnly(null);
    setShowPaidOnly(null);
    setShowMaintainedOnly(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          浏览应用
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          发现 {initialApps.length} 个支持 Material You 设计的 Android 应用
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:hidden">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="w-full px-4 py-2 rounded-xl bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            {showFilters ? '隐藏筛选' : '显示筛选'}
          </button>
        </div>

        <aside className={`lg:w-72 flex-shrink-0 ${showFilters ? 'block' : 'hidden lg:block'}`}>
          <div className="sticky top-24">
            <SearchBar
              onSearch={setSearchQuery}
              placeholder="搜索应用名称、分类或标签..."
              className="mb-4"
            />
            <AppFilters
              categories={categories}
              tags={tags}
              selectedCategory={selectedCategory}
              selectedTags={selectedTags}
              selectedDesignLevel={selectedDesignLevel}
              selectedSource={selectedSource}
              selectedOEM={selectedOEM}
              showOpenSourceOnly={showOpenSourceOnly}
              showPaidOnly={showPaidOnly}
              showMaintainedOnly={showMaintainedOnly}
              onCategoryChange={setSelectedCategory}
              onTagChange={handleTagChange}
              onDesignLevelChange={setSelectedDesignLevel}
              onSourceChange={setSelectedSource}
              onOEMChange={setSelectedOEM}
              onOpenSourceChange={setShowOpenSourceOnly}
              onPaidChange={setShowPaidOnly}
              onMaintainedChange={setShowMaintainedOnly}
              onReset={handleReset}
            />
          </div>
        </aside>

        <div className="flex-1">
          <AppList apps={filteredApps} />
        </div>
      </div>
    </div>
  );
}
