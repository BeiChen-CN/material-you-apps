import { App, Category, Tag, Statistics } from '@/types';
import appsData from '../../data/apps.json';
import categoriesData from '../../data/categories.json';
import tagsData from '../../data/tags.json';
import statisticsData from '../../data/statistics.json';

export function getAllApps(): App[] {
  return appsData as App[];
}

export function getAppById(id: string): App | undefined {
  return (appsData as App[]).find(app => app.id === id);
}

export function getAppsByCategory(categoryId: string): App[] {
  return (appsData as App[]).filter(app => app.categoryId === categoryId);
}

export function getAppsByTag(tag: string): App[] {
  return (appsData as App[]).filter(app => app.tags.includes(tag));
}

export function searchApps(query: string): App[] {
  const lowerQuery = query.toLowerCase();
  return (appsData as App[]).filter(
    app =>
      app.name.toLowerCase().includes(lowerQuery) ||
      app.category.toLowerCase().includes(lowerQuery) ||
      app.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  );
}

export function filterApps(filters: {
  category?: string | null;
  tags?: string[];
  isOpenSource?: boolean | null;
  isPaid?: boolean | null;
  isMaintained?: boolean | null;
  designLevel?: string | null;
  source?: string | null;
  searchQuery?: string;
}): App[] {
  let filtered = appsData as App[];

  if (filters.searchQuery) {
    const query = filters.searchQuery.toLowerCase();
    filtered = filtered.filter(
      app =>
        app.name.toLowerCase().includes(query) ||
        app.category.toLowerCase().includes(query) ||
        app.tags.some(tag => tag.toLowerCase().includes(query))
    );
  }

  if (filters.category) {
    filtered = filtered.filter(app => app.categoryId === filters.category);
  }

  if (filters.tags && filters.tags.length > 0) {
    filtered = filtered.filter(app =>
      filters.tags!.some(tag => app.tags.includes(tag))
    );
  }

  if (filters.isOpenSource !== null && filters.isOpenSource !== undefined) {
    filtered = filtered.filter(app => app.isOpenSource === filters.isOpenSource);
  }

  if (filters.isPaid !== null && filters.isPaid !== undefined) {
    filtered = filtered.filter(app => app.isPaid === filters.isPaid);
  }

  if (filters.isMaintained !== null && filters.isMaintained !== undefined) {
    filtered = filtered.filter(app => app.isMaintained === filters.isMaintained);
  }

  if (filters.designLevel) {
    filtered = filtered.filter(app => app.designLevel === filters.designLevel);
  }

  if (filters.source) {
    filtered = filtered.filter(app => app.source === filters.source);
  }

  return filtered;
}

export function getAllCategories(): Category[] {
  return categoriesData as Category[];
}

export function getCategoryById(id: string): Category | undefined {
  return (categoriesData as Category[]).find(cat => cat.id === id);
}

export function getAllTags(): Tag[] {
  return tagsData as Tag[];
}

export function getTagsByCategory(category: string): Tag[] {
  return (tagsData as Tag[]).filter(tag => tag.category === category);
}

export function getStatistics(): Statistics {
  return statisticsData as Statistics;
}

export function getRelatedApps(app: App, limit: number = 6): App[] {
  const allApps = appsData as App[];
  return allApps
    .filter(a => a.id !== app.id)
    .map(a => ({
      app: a,
      score:
        (a.categoryId === app.categoryId ? 3 : 0) +
        a.tags.filter(t => app.tags.includes(t)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(a => a.app);
}
