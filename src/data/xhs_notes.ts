// 小红书笔记 × 六十四卦映射
// 数据来源：用户导出的小红书主页笔记列表（2026-12-03）。
// hex: 对应 hexagrams.ts 中的卦序号（null = 日常/非主题内容，不映射）。

export interface XhsNote {
  id: string
  url: string
  title: string
  /** 对应卦序（King Wen），null 为非主题内容 */
  hex: number | null
  /** 5F 支柱（hex 为 null 时亦为 null） */
  pillar: 'framework' | 'flow' | 'figures' | 'focus' | 'future' | null
}

export const XHS_PROFILE_URL = 'https://www.xiaohongshu.com/user/profile/65080e45000000001603a2df'

export const XHS_NOTES: XhsNote[] = [
  { id: '6b02aea30000000009022459', url: 'https://www.xiaohongshu.com/explore/6b02aea30000000009022459', title: '看看是AI还是真人，评论区告诉我', hex: 44, pillar: 'focus' },        // 姤 · 遇合辨识
  { id: '6b029800000000002b003805', url: 'https://www.xiaohongshu.com/explore/6b029800000000002b003805', title: 'AI 时代独立站怎么选架构？', hex: 59, pillar: 'framework' },               // 涣 · 涣然重构
  { id: '6afe7e26000000002b038157', url: 'https://www.xiaohongshu.com/explore/6afe7e26000000002b038157', title: '如何让AI读懂你的产品?JSON-LD', hex: 48, pillar: 'future' },               // 井 · AI 引用之井
  { id: '6afa46dd000000001c030a76', url: 'https://www.xiaohongshu.com/explore/6afa46dd000000001c030a76', title: 'GEO 的底层是 SEO', hex: 64, pillar: 'flow' },                              // 未济 · SEO→GEO 演进
  { id: '6afa45000000000009021adc', url: 'https://www.xiaohongshu.com/explore/6afa45000000000009021adc', title: 'GEO的底层是SEO', hex: 64, pillar: 'flow' },
  { id: '6af1894d000000003202343e', url: 'https://www.xiaohongshu.com/explore/6af1894d000000003202343e', title: '精密传动官网演示，齿轮解决方案', hex: 20, pillar: 'framework' },          // 观 · 观仰化育
  { id: '6ad8e385000000002c00cada', url: 'https://www.xiaohongshu.com/explore/6ad8e385000000002c00cada', title: '早上起来再看看吧', hex: null, pillar: null },                              // 日常
  { id: '6ad8d516000000002d005b23', url: 'https://www.xiaohongshu.com/explore/6ad8d516000000002d005b23', title: 'WORDPRESS的外贸跨境站长请注意', hex: 51, pillar: 'framework' },            // 震 · 震惊修省
  { id: '6a40e83d000000001101ca1e', url: 'https://www.xiaohongshu.com/explore/6a40e83d000000001101ca1e', title: '你们觉得如何？当然这个是sample的index', hex: 22, pillar: 'figures' },      // 贲 · 文饰有度
  { id: '6a40d2ef000000000f01fa44', url: 'https://www.xiaohongshu.com/explore/6a40d2ef000000000f01fa44', title: 'AI太强了，不光是coding', hex: 8, pillar: 'future' },                       // 比 · 与用户同行
  { id: '697de38c000000000b013150', url: 'https://www.xiaohongshu.com/explore/697de38c000000000b013150', title: '自建站询盘参考', hex: 46, pillar: 'figures' },                             // 升 · 积小成高
  { id: '6974b8e1000000000a033163', url: 'https://www.xiaohongshu.com/explore/6974b8e1000000000a033163', title: '外贸建站客户Grokipedia收录成功', hex: 48, pillar: 'future' },              // 井 · AI 收录
  { id: '68bd0f84000000001d003074', url: 'https://www.xiaohongshu.com/explore/68bd0f84000000001d003074', title: '建站请使用正版WordPress主题或插件', hex: 25, pillar: 'focus' },            // 无妄 · 守正
  { id: '68b7d2c4000000001d00bcb0', url: 'https://www.xiaohongshu.com/explore/68b7d2c4000000001d00bcb0', title: '勿忘国耻！吾辈自强！', hex: null, pillar: null },                          // 日常
  { id: '68946c690000000025012b2a', url: 'https://www.xiaohongshu.com/explore/68946c690000000025012b2a', title: '刚收到袜子客户的付款，可是没啥成就感', hex: 47, pillar: 'focus' },         // 困 · 困而遂志
  { id: '688ca9f200000000250281f7', url: 'https://www.xiaohongshu.com/explore/688ca9f200000000250281f7', title: '新logo，你们评价一下，哈哈哈', hex: 22, pillar: 'figures' },               // 贲 · 文饰有度
  { id: '683298db000000002203458b', url: 'https://www.xiaohongshu.com/explore/683298db000000002203458b', title: 'Wordpress疑难杂症之PayPal沙盒测试plus', hex: 40, pillar: 'framework' },    // 解 · 解难
  { id: '67dfc52e000000001c00bd15', url: 'https://www.xiaohongshu.com/explore/67dfc52e000000001c00bd15', title: 'WP疑难杂症之B2B外贸上线及SEO上线准备', hex: 63, pillar: 'future' },        // 既济 · 思患预防
  { id: '67d69523000000001c00b72f', url: 'https://www.xiaohongshu.com/explore/67d69523000000001c00b72f', title: 'seo进阶 外贸B2B常见问题之统一口径', hex: 38, pillar: 'flow' },             // 睽 · 异中求同
  { id: '67d54795000000001b03ae6c', url: 'https://www.xiaohongshu.com/explore/67d54795000000001b03ae6c', title: 'SEO进阶｜如何利用付费外链POST?PR是什么？', hex: 21, pillar: 'flow' },      // 噬嗑 · 咬合断制
  { id: '67d3e774000000001e001f43', url: 'https://www.xiaohongshu.com/explore/67d3e774000000001e001f43', title: 'SEO进阶/外贸B2B网站如何利用BackLinks', hex: 14, pillar: 'flow' },          // 大有 · 外链丰收
  { id: '67d2a771000000001d017251', url: 'https://www.xiaohongshu.com/explore/67d2a771000000001d017251', title: '外贸B2B网站除了Google和Bing,还能提交哪些', hex: 35, pillar: 'flow' },      // 晋 · 接连触达
  { id: '67d29869000000001d02d671', url: 'https://www.xiaohongshu.com/explore/67d29869000000001d02d671', title: 'WordPress seo sem之sitemap', hex: 52, pillar: 'figures' },                 // 艮 · 各安其位
  { id: '67d169f90000000029031337', url: 'https://www.xiaohongshu.com/explore/67d169f90000000029031337', title: 'WordPress SEOSEM之几个关键的链Links', hex: 11, pillar: 'figures' },        // 泰 · 上下贯通
  { id: '67cff73b0000000029039056', url: 'https://www.xiaohongshu.com/explore/67cff73b0000000029039056', title: 'WordPress seo/sem基础方法论逻辑和工具', hex: 26, pillar: 'figures' },      // 大畜 · 畜德养贤
  { id: '67cfe860000000002903c40e', url: 'https://www.xiaohongshu.com/explore/67cfe860000000002903c40e', title: 'WordPress Seo基础方法论逻辑和工具', hex: 26, pillar: 'figures' },
  { id: '67cfc07c0000000028037f22', url: 'https://www.xiaohongshu.com/explore/67cfc07c0000000028037f22', title: 'WP疑难杂症之Google Translate API', hex: 57, pillar: 'framework' },         // 巽 · 随风入物
  { id: '67ce60b7000000002803c77d', url: 'https://www.xiaohongshu.com/explore/67ce60b7000000002803c77d', title: '🔥 WooCommerce卖家必看之变体保姆教程！', hex: 53, pillar: 'framework' },   // 渐 · 循序渐进
  { id: '67cd55da0000000006038bc7', url: 'https://www.xiaohongshu.com/explore/67cd55da0000000006038bc7', title: 'Wordpress疑难杂症之Paypal沙盒测试第二篇', hex: 40, pillar: 'framework' },  // 解 · 解难
  { id: '67cd4ab1000000002902c5f2', url: 'https://www.xiaohongshu.com/explore/67cd4ab1000000002902c5f2', title: 'Wordpress疑难杂症之Paypal沙盒测试第一篇', hex: 40, pillar: 'framework' },  // 解 · 解难
]
