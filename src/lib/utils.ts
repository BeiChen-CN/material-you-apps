import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat().format(num);
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fa5]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function getSourceLabel(source: string): string {
  const labels: Record<string, string> = {
    'play-store': 'Google Play',
    'github': 'GitHub',
    'gitlab': 'GitLab',
    'fdroid': 'F-Droid',
    'other': 'Other',
  };
  return labels[source] || source;
}

export function getSourceColor(source: string): string {
  const colors: Record<string, string> = {
    'play-store': 'bg-green-100 text-green-800',
    'github': 'bg-gray-100 text-gray-800',
    'gitlab': 'bg-orange-100 text-orange-800',
    'fdroid': 'bg-blue-100 text-blue-800',
    'other': 'bg-purple-100 text-purple-800',
  };
  return colors[source] || 'bg-gray-100 text-gray-800';
}

export function getDesignLevelLabel(level: string): string {
  const labels: Record<string, string> = {
    'MD3E': 'Material 3 Expressive',
    'M3E': 'Material 3 Expressive',
    'Full': 'Full Material You',
    'MY': 'Material You',
    'MDY': 'Material You',
    'Monet': 'Monet Dynamic Colors',
    'MD': 'Material Design',
    'MD-': 'Partial Material Design',
  };
  return labels[level] || level;
}

export function getDesignLevelColor(level: string): string {
  const colors: Record<string, string> = {
    'MD3E': 'bg-violet-100 text-violet-800',
    'M3E': 'bg-violet-100 text-violet-800',
    'Full': 'bg-indigo-100 text-indigo-800',
    'MY': 'bg-blue-100 text-blue-800',
    'MDY': 'bg-blue-100 text-blue-800',
    'Monet': 'bg-cyan-100 text-cyan-800',
    'MD': 'bg-teal-100 text-teal-800',
    'MD-': 'bg-emerald-100 text-emerald-800',
  };
  return colors[level] || 'bg-gray-100 text-gray-800';
}
