export interface App {
  id: string;
  name: string;
  url: string;
  category: string;
  categoryId: string;
  tags: string[];
  source: 'play-store' | 'github' | 'gitlab' | 'fdroid' | 'other';
  isOpenSource: boolean;
  isPaid: boolean;
  isMaintained: boolean;
  designLevel: string;
  oem?: string;
}

export interface Category {
  id: string;
  name: string;
  nameEn: string;
  count: number;
  icon: string;
  description: string;
}

export interface Tag {
  id: string;
  name: string;
  description: string;
  category: 'design' | 'source' | 'status' | 'other';
  count: number;
}

export interface Statistics {
  totalApps: number;
  totalCategories: number;
  totalTags: number;
  openSourceApps: number;
  paidApps: number;
  maintainedApps: number;
  categoryDistribution: { name: string; count: number }[];
  designDistribution: { name: string; count: number }[];
  sourceDistribution: { name: string; count: number }[];
  oemDistribution: { name: string; count: number }[];
  topTags: Tag[];
}

export interface Filters {
  category: string | null;
  tags: string[];
  isOpenSource: boolean | null;
  isPaid: boolean | null;
  isMaintained: boolean | null;
  designLevel: string | null;
  source: string | null;
  searchQuery: string;
}
