// 5F 信号档案 —— 首页弧形磁带书架的数据源
// 磁带 = 5F 文章；按支柱顺序排列（Framework → Flow → Future），
// 后续新增文章在此追加即可，书架/时间线自动扩展。

export interface ArchiveFilm {
  id: string
  /** 封面标题（SVG 内自动折行） */
  lines: string[]
  /** caption 副标题（小字 cobalt） */
  sub: string
  /** caption 元信息行 "支柱 — 类目 · 卦" */
  meta: string
  /** 本片卦符（六十四卦 · 一卦一问） */
  hex: { symbol: string; name: string; motto: string; /** 六爻 自下而上 1=阳 0=阴 */ lines: number[] }
  /** 时间线 5 节点中的支柱序号 0-4 */
  pillarIdx: number
  /** 支柱内序号（决定时间线 dot 在节点区间内的位置） */
  innerIdx: number
  innerCount: number
  synopsis: string
  url: string
  /** 丝印四色 */
  paper: string
  accent: string
  accent2: string
  /** 封面插画主题 */
  glyph: 'foundation' | 'decouple' | 'stack' | 'cloud' | 'magnify' | 'orbit'
}

export const ARCHIVE_FILMS: ArchiveFilm[] = [
  {
    id: 'wordpress',
    hex: { symbol: '䷁', name: '坤', motto: '厚德载物', lines: [0,0,0,0,0,0] },
    lines: ['WordPress 建站', '最稳的底座'],
    sub: 'WORDPRESS / CMS FOUNDATION',
    meta: '木 · FRAMEWORK — 建站技术 · ䷁坤',
    pillarIdx: 0,
    innerIdx: 0,
    innerCount: 4,
    synopsis:
      '为什么绝大多数外贸营销型网站仍选 WordPress？从 CMS 选型、主题/插件生态到与 SEO 的关系，讲清它在 5F Framework 渔网里的位置。',
    url: '/framework/site-tech/wordpress/',
    paper: '#E4DECE',
    accent: '#1F3FB0',
    accent2: '#D8451F',
    glyph: 'foundation',
  },
  {
    id: 'headless-wordpress',
    hex: { symbol: '䷑', name: '蛊', motto: '革故鼎新', lines: [1,1,0,1,0,0] },
    lines: ['Headless WP', '解耦架构'],
    sub: 'HEADLESS WP / DECOUPLED',
    meta: '木 · FRAMEWORK — 建站技术 · ䷑蛊',
    pillarIdx: 0,
    innerIdx: 1,
    innerCount: 4,
    synopsis:
      'Headless（无头）WordPress 把后台内容管理与前端展示彻底分离，用 REST/GraphQL 输出，前端可任选框架。讲清它适合什么、不适合什么。',
    url: '/framework/site-tech/headless-wordpress/',
    paper: '#E9E3D3',
    accent: '#D8451F',
    accent2: '#1F3FB0',
    glyph: 'decouple',
  },
  {
    id: 'frontend-frameworks',
    hex: { symbol: '䷺', name: '涣', motto: '风行水上', lines: [0,1,0,1,1,0] },
    lines: ['前端框架', '怎么选'],
    sub: 'ASTRO · VITE · REACT',
    meta: '木 · FRAMEWORK — 建站技术 · ䷺涣',
    pillarIdx: 0,
    innerIdx: 2,
    innerCount: 4,
    synopsis:
      '现代前端框架不止 Astro。对比 Astro、Vite、React（及 Next、Vue）在外贸官网与营销站场景下的取舍，帮你匹配 5F Framework 的建站技术分支。',
    url: '/framework/site-tech/frontend-frameworks/',
    paper: '#E2DCCE',
    accent: '#17766B',
    accent2: '#1F3FB0',
    glyph: 'stack',
  },
  {
    id: 'server-hosting',
    hex: { symbol: '䷡', name: '大壮', motto: '正大而壮', lines: [1,1,1,1,0,0] },
    lines: ['服务器部署', 'Vercel 还是 CF'],
    sub: 'VERCEL × CLOUDFLARE',
    meta: '木 · FRAMEWORK — 服务器与部署 · ䷡大壮',
    pillarIdx: 0,
    innerIdx: 3,
    innerCount: 4,
    synopsis:
      '从传统服务器到现代边缘部署。对比 VPS、静态托管、Vercel 与 Cloudflare Pages 在外贸官网场景下的取舍，并给出 5F Framework 下的落地建议。',
    url: '/framework/hosting/server-hosting/',
    paper: '#E7E1D1',
    accent: '#2A707C',
    accent2: '#141414',
    glyph: 'cloud',
  },
  {
    id: 'seo-basics',
    hex: { symbol: '䷝', name: '离', motto: '重明附丽', lines: [1,0,1,1,0,1] },
    lines: ['SEO 基本功', '站内·站外·外链'],
    sub: 'ON-PAGE · OFF-PAGE · LINKS',
    meta: '火 · FLOW — 搜索引擎优化 · ䷝离',
    pillarIdx: 1,
    innerIdx: 0,
    innerCount: 1,
    synopsis:
      '把 Flow 获客逻辑拆开——On-page SEO 管好站内，Off-page SEO（外链）积累站外权威，技术 SEO 打通抓取索引。一篇理清外贸站 SEO 的骨架。',
    url: '/flow/seo/seo-basics/',
    paper: '#E5DFD0',
    accent: '#1F3FB0',
    accent2: '#17766B',
    glyph: 'magnify',
  },
  {
    id: 'geo-basics',
    hex: { symbol: '䷯', name: '井', motto: '井养不穷', lines: [1,1,0,0,1,0] },
    lines: ['GEO 优化', '让 AI 引用你'],
    sub: 'GENERATIVE ENGINE OPT.',
    meta: '水 · FUTURE — GEO · ䷯井',
    pillarIdx: 4,
    innerIdx: 0,
    innerCount: 1,
    synopsis:
      'GEO（Generative Engine Optimization）是 5F Future 的 AI 决策分支。讲清 AI 搜索（ChatGPT/Claude/Perplexity/Gemini）的引用逻辑，以及结构化数据、实体与 LLM 友好内容怎么做。',
    url: '/future/geo/geo-basics/',
    paper: '#E3DDD0',
    accent: '#40527F',
    accent2: '#D8451F',
    glyph: 'orbit',
  },
]

/** 时间线 5 节点标签 */
export const PILLAR_NODES = [
  { name: 'FRAMEWORK', cn: '架构', element: '木' },
  { name: 'FLOW', cn: '流量', element: '火' },
  { name: 'FIGURES', cn: '数据', element: '土' },
  { name: 'FOCUS', cn: '定力', element: '金' },
  { name: 'FUTURE', cn: 'AI', element: '水' },
]
