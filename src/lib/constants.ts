export const SITE_NAME = 'Material You Apps';
export const SITE_DESCRIPTION = 'A comprehensive collection of 1720+ Android apps supporting Material You design language';
export const SITE_URL = 'https://material-you-apps.vercel.app';

export const ITEMS_PER_PAGE = 24;

export const NAV_ITEMS = [
  { href: '/', label: '首页', labelEn: 'Home' },
  { href: '/apps', label: '应用', labelEn: 'Apps' },
  { href: '/categories', label: '分类', labelEn: 'Categories' },
  { href: '/statistics', label: '统计', labelEn: 'Statistics' },
  { href: '/about', label: '关于', labelEn: 'About' },
];

export const TAG_CATEGORIES = {
  design: { label: '设计规范', labelEn: 'Design', color: 'blue' },
  source: { label: '来源类型', labelEn: 'Source', color: 'green' },
  status: { label: '状态标识', labelEn: 'Status', color: 'yellow' },
  other: { label: '其他', labelEn: 'Other', color: 'gray' },
} as const;

export const SOURCE_LABELS: Record<string, string> = {
  'play-store': 'Google Play',
  'github': 'GitHub',
  'gitlab': 'GitLab',
  'fdroid': 'F-Droid',
  'other': '其他',
};

export const DESIGN_LEVELS = [
  { value: 'MD3E', label: 'Material 3 Expressive', description: '最新的 Material 3 Expressive 设计规范' },
  { value: 'Full', label: 'Full Material You', description: '完整支持 Material You 设计' },
  { value: 'MY', label: 'Material You', description: '支持 Material You 设计语言' },
  { value: 'Monet', label: 'Monet Dynamic Colors', description: '支持 Monet 动态取色' },
  { value: 'MD', label: 'Material Design', description: '基础 Material Design 适配' },
];
