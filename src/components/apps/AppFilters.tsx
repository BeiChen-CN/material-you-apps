'use client';

import { Category, Tag } from '@/types';
import TagBadge from '@/components/common/TagBadge';

interface AppFiltersProps {
  categories: Category[];
  tags: Tag[];
  selectedCategory: string | null;
  selectedTags: string[];
  selectedDesignLevel: string | null;
  selectedSource: string | null;
  selectedOEM: string | null;
  showOpenSourceOnly: boolean | null;
  showPaidOnly: boolean | null;
  showMaintainedOnly: boolean | null;
  onCategoryChange: (category: string | null) => void;
  onTagChange: (tag: string) => void;
  onDesignLevelChange: (level: string | null) => void;
  onSourceChange: (source: string | null) => void;
  onOEMChange: (oem: string | null) => void;
  onOpenSourceChange: (value: boolean | null) => void;
  onPaidChange: (value: boolean | null) => void;
  onMaintainedChange: (value: boolean | null) => void;
  onReset: () => void;
  className?: string;
}

const DESIGN_LEVELS = [
  { value: 'MD3E', label: 'Material 3 Expressive' },
  { value: 'Full', label: 'Full Material You' },
  { value: 'MY', label: 'Material You' },
  { value: 'Monet', label: 'Monet Dynamic Colors' },
  { value: 'MD', label: 'Material Design' },
];

const SOURCES = [
  { value: 'github', label: 'GitHub' },
  { value: 'play-store', label: 'Google Play' },
  { value: 'fdroid', label: 'F-Droid' },
  { value: 'gitlab', label: 'GitLab' },
];

const OEM_LIST = [
  { value: 'Google', label: 'Google' },
  { value: 'Nothing', label: 'Nothing' },
  { value: 'AOSP', label: 'AOSP' },
];

export default function AppFilters({
  categories,
  tags,
  selectedCategory,
  selectedTags,
  selectedDesignLevel,
  selectedSource,
  selectedOEM,
  showOpenSourceOnly,
  showPaidOnly,
  showMaintainedOnly,
  onCategoryChange,
  onTagChange,
  onDesignLevelChange,
  onSourceChange,
  onOEMChange,
  onOpenSourceChange,
  onPaidChange,
  onMaintainedChange,
  onReset,
  className = '',
}: AppFiltersProps) {
  const hasFilters = selectedCategory || selectedTags.length > 0 || selectedDesignLevel || selectedSource || selectedOEM || showOpenSourceOnly !== null || showPaidOnly !== null || showMaintainedOnly !== null;

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-2xl shadow-material-1 p-6 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">筛选</h3>
        {hasFilters && (
          <button
            onClick={onReset}
            className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
          >
            重置
          </button>
        )}
      </div>

      <div className="space-y-6">
        <div>
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">分类</h4>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => onCategoryChange(selectedCategory === category.id ? null : category.id)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {category.icon} {category.name}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">设计规范</h4>
          <div className="flex flex-wrap gap-2">
            {DESIGN_LEVELS.map((level) => (
              <button
                key={level.value}
                onClick={() => onDesignLevelChange(selectedDesignLevel === level.value ? null : level.value)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  selectedDesignLevel === level.value
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {level.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">来源</h4>
          <div className="flex flex-wrap gap-2">
            {SOURCES.map((source) => (
              <button
                key={source.value}
                onClick={() => onSourceChange(selectedSource === source.value ? null : source.value)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  selectedSource === source.value
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {source.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">OEM 厂商</h4>
          <div className="flex flex-wrap gap-2">
            {OEM_LIST.map((oem) => (
              <button
                key={oem.value}
                onClick={() => onOEMChange(selectedOEM === oem.value ? null : oem.value)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  selectedOEM === oem.value
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {oem.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">状态</h4>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => onOpenSourceChange(showOpenSourceOnly === true ? null : true)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                showOpenSourceOnly === true
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              开源
            </button>
            <button
              onClick={() => onPaidChange(showPaidOnly === true ? null : true)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                showPaidOnly === true
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              付费
            </button>
            <button
              onClick={() => onMaintainedChange(showMaintainedOnly === false ? null : false)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                showMaintainedOnly === false
                  ? 'bg-gray-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              已停更
            </button>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">标签</h4>
          <div className="flex flex-wrap gap-2">
            {tags.slice(0, 15).map((tag) => (
              <button
                key={tag.id}
                onClick={() => onTagChange(tag.name)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  selectedTags.includes(tag.name)
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {tag.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
