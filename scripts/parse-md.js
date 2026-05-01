const fs = require('fs');
const path = require('path');

const MD_FILE_PATH = path.join(__dirname, '../../MATERIAL_YOU_APPS_UNIFIED.md');
const OUTPUT_DIR = path.join(__dirname, '../data');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

const CATEGORIES = {
  'OEM 与系统应用': { id: 'oem', nameEn: 'OEM & System Apps', icon: '📱', description: 'Google 官方、Nothing、Moto 等 OEM 系统应用' },
  '社交与通讯': { id: 'social', nameEn: 'Social & Communication', icon: '💬', description: '社交网络、即时通讯、论坛客户端' },
  '个性化与主题': { id: 'personalization', nameEn: 'Personalization', icon: '🎨', description: '启动器、图标包、壁纸、小部件、键盘' },
  '媒体与娱乐': { id: 'media', nameEn: 'Media & Entertainment', icon: '🎵', description: '音乐播放器、视频播放器、图库、播客' },
  '效率、阅读与创作': { id: 'productivity', nameEn: 'Productivity & Reading', icon: '📝', description: '笔记、日历、计算器、阅读器、漫画阅读器' },
  '系统工具与实用工具': { id: 'tools', nameEn: 'System & Utility Tools', icon: '🔧', description: '文件管理器、Root 工具、ADB 工具、系统监控' },
  '网络与连接': { id: 'network', nameEn: 'Network & Connectivity', icon: '🌐', description: '浏览器、VPN、下载管理器、种子客户端' },
  '开发者与高级用户': { id: 'developer', nameEn: 'Developer & Power User', icon: '💻', description: 'IDE、AI 助手、Material 组件库、开发工具' },
  '生活、健康与财务': { id: 'lifestyle', nameEn: 'Lifestyle & Finance', icon: '🏠', description: '天气、记账、健身、饮食追踪、加密货币' },
  '安全与隐私': { id: 'security', nameEn: 'Security & Privacy', icon: '🔒', description: '密码管理器、2FA、广告拦截、隐私工具' },
  '游戏与模拟器': { id: 'gaming', nameEn: 'Gaming & Emulators', icon: '🎮', description: '棋盘游戏、游戏模拟器' },
  '未分类': { id: 'uncategorized', nameEn: 'Uncategorized', icon: '📦', description: '其他列表索引和频道' },
};

const TAG_DESCRIPTIONS = {
  'MD': { description: 'Material Design 基础适配', category: 'design' },
  'MD-': { description: '部分 Material Design 适配', category: 'design' },
  'MY': { description: 'Material You 完整支持', category: 'design' },
  'Monet': { description: '支持 Monet 动态取色引擎 (Android 12+)', category: 'design' },
  'MDY': { description: 'Material Design You 适配', category: 'design' },
  'Full': { description: '完整适配 Material You 设计规范', category: 'design' },
  'MD3E': { description: 'Material 3 Expressive 适配（最新规范）', category: 'design' },
  'M3E': { description: 'Material 3 Expressive', category: 'design' },
  'FOSS': { description: '自由开源软件', category: 'source' },
  'FORK': { description: '分叉版本', category: 'source' },
  'MOD': { description: '第三方修改版', category: 'source' },
  'PORT': { description: '移植版', category: 'source' },
  'TODO': { description: '有线索但未正式发布', category: 'status' },
  '💰': { description: '付费应用', category: 'status' },
  '💴': { description: '订阅/含付费功能', category: 'status' },
  '🪦': { description: '停止维护或长期停更', category: 'status' },
  '👻': { description: '项目已废弃', category: 'status' },
  '🐾': { description: '原列表作者个人使用标记', category: 'other' },
  'Multi': { description: '支持多语言或多平台', category: 'other' },
};

function getSourceFromUrl(url) {
  if (url.includes('play.google.com')) return 'play-store';
  if (url.includes('github.com')) return 'github';
  if (url.includes('gitlab.com')) return 'gitlab';
  if (url.includes('f-droid.org')) return 'fdroid';
  if (url.includes('izzyondroid')) return 'fdroid';
  return 'other';
}

function detectOEM(url, name, categoryId) {
  if (categoryId !== 'oem') return undefined;
  
  if (url.includes('play.google.com') && (url.includes('com.google.android') || name.startsWith('Google'))) {
    return 'Google';
  }
  if (url.includes('nothing-technology-limited') || url.includes('nothing.tech')) {
    return 'Nothing';
  }
  if (url.includes('pling.com/p/1884299')) {
    return 'AOSP';
  }
  if (url.includes('lanzou') || url.includes('kawaii.lanzoui')) {
    return 'AOSP';
  }
  if (name.startsWith('Google') || name === 'GPay' || name === 'Android Device Policy' || name === 'Personal Safety') {
    return 'Google';
  }
  return 'AOSP';
}

let appIdCounter = 0;
const usedIds = new Set();

function generateId() {
  appIdCounter++;
  const id = `app-${appIdCounter}`;
  usedIds.add(id);
  return id;
}

function parseMarkdown() {
  const content = fs.readFileSync(MD_FILE_PATH, 'utf-8');
  const lines = content.split('\n');

  const apps = [];
  let currentCategory = '';
  const tagCounts = {};

  const appLineRegex = /^- \[(.+?)\]\((.+?)\)(?:\s+`([^`]+)`)*\s*$/;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();

    const categoryMatch = line.match(/^###?\s+(.+)/);
    if (categoryMatch) {
      const categoryName = categoryMatch[1].trim();
      if (CATEGORIES[categoryName]) {
        currentCategory = categoryName;
      }
    }

    if (line.startsWith('- [') && line.includes('](')) {
      const tags = [];
      const tagRegex = /`([^`]+)`/g;
      let tagMatch;
      while ((tagMatch = tagRegex.exec(line)) !== null) {
        tags.push(tagMatch[1]);
      }

      const nameMatch = line.match(/- \[(.+?)\]\((.+?)\)/);
      if (nameMatch) {
        const name = nameMatch[1];
        const url = nameMatch[2];

        tags.forEach(tag => {
          tagCounts[tag] = (tagCounts[tag] || 0) + 1;
        });

        const source = getSourceFromUrl(url);
        const isOpenSource = tags.includes('FOSS') || source === 'github' || source === 'gitlab';
        const isPaid = tags.includes('💰') || tags.includes('💴');
        const isMaintained = !tags.includes('🪦') && !tags.includes('👻');

        let designLevel = 'MD';
        if (tags.includes('MD3E') || tags.includes('M3E')) designLevel = 'MD3E';
        else if (tags.includes('Full')) designLevel = 'Full';
        else if (tags.includes('MY') || tags.includes('MDY')) designLevel = 'MY';
        else if (tags.includes('Monet')) designLevel = 'Monet';

        apps.push({
          id: generateId(),
          name,
          url,
          category: currentCategory || '未分类',
          categoryId: CATEGORIES[currentCategory]?.id || 'uncategorized',
          tags,
          source,
          isOpenSource,
          isPaid,
          isMaintained,
          designLevel,
          oem: detectOEM(url, name, CATEGORIES[currentCategory]?.id || 'uncategorized'),
        });
      }
    }
  }

  return { apps, tagCounts };
}

function generateCategories(apps) {
  const categoryCounts = {};
  apps.forEach(app => {
    categoryCounts[app.categoryId] = (categoryCounts[app.categoryId] || 0) + 1;
  });

  return Object.entries(CATEGORIES).map(([name, info]) => ({
    id: info.id,
    name,
    nameEn: info.nameEn,
    count: categoryCounts[info.id] || 0,
    icon: info.icon,
    description: info.description,
  }));
}

function generateTags(tagCounts) {
  return Object.entries(tagCounts)
    .map(([name, count]) => ({
      id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      name,
      description: TAG_DESCRIPTIONS[name]?.description || '',
      category: TAG_DESCRIPTIONS[name]?.category || 'other',
      count,
    }))
    .sort((a, b) => b.count - a.count);
}

function generateStatistics(apps, categories, tags) {
  const designDistribution = {};
  apps.forEach(app => {
    designDistribution[app.designLevel] = (designDistribution[app.designLevel] || 0) + 1;
  });

  const sourceDistribution = {};
  apps.forEach(app => {
    sourceDistribution[app.source] = (sourceDistribution[app.source] || 0) + 1;
  });

  const oemDistribution = {};
  apps.filter(app => app.oem).forEach(app => {
    oemDistribution[app.oem] = (oemDistribution[app.oem] || 0) + 1;
  });

  return {
    totalApps: apps.length,
    totalCategories: categories.length,
    totalTags: tags.length,
    openSourceApps: apps.filter(a => a.isOpenSource).length,
    paidApps: apps.filter(a => a.isPaid).length,
    maintainedApps: apps.filter(a => a.isMaintained).length,
    categoryDistribution: categories.map(c => ({ name: c.name, count: c.count })),
    designDistribution: Object.entries(designDistribution).map(([name, count]) => ({ name, count })),
    sourceDistribution: Object.entries(sourceDistribution).map(([name, count]) => ({ name, count })),
    oemDistribution: Object.entries(oemDistribution).map(([name, count]) => ({ name, count })),
    topTags: tags.slice(0, 20),
  };
}

try {
  console.log('Parsing MATERIAL_YOU_APPS_UNIFIED.md...');
  const { apps, tagCounts } = parseMarkdown();
  console.log(`Found ${apps.length} apps`);

  const categories = generateCategories(apps);
  console.log(`Generated ${categories.length} categories`);

  const tags = generateTags(tagCounts);
  console.log(`Generated ${tags.length} tags`);

  const statistics = generateStatistics(apps, categories, tags);

  fs.writeFileSync(
    path.join(OUTPUT_DIR, 'apps.json'),
    JSON.stringify(apps, null, 2),
    'utf-8'
  );
  console.log('Saved apps.json');

  fs.writeFileSync(
    path.join(OUTPUT_DIR, 'categories.json'),
    JSON.stringify(categories, null, 2),
    'utf-8'
  );
  console.log('Saved categories.json');

  fs.writeFileSync(
    path.join(OUTPUT_DIR, 'tags.json'),
    JSON.stringify(tags, null, 2),
    'utf-8'
  );
  console.log('Saved tags.json');

  fs.writeFileSync(
    path.join(OUTPUT_DIR, 'statistics.json'),
    JSON.stringify(statistics, null, 2),
    'utf-8'
  );
  console.log('Saved statistics.json');

  console.log('\nData extraction completed successfully!');
  console.log('Output files:');
  console.log(`  - ${path.join(OUTPUT_DIR, 'apps.json')}`);
  console.log(`  - ${path.join(OUTPUT_DIR, 'categories.json')}`);
  console.log(`  - ${path.join(OUTPUT_DIR, 'tags.json')}`);
  console.log(`  - ${path.join(OUTPUT_DIR, 'statistics.json')}`);
} catch (error) {
  console.error('Error parsing markdown:', error);
  process.exit(1);
}
