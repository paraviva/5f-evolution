// 六十四卦 · 5F 内容罗盘
// 配五行规则（先天八卦）：乾兑金、坤艮土、震巽木、坎水、离火 —— 每卦取上卦五行归入 5F 之柱。
// 一卦一问：每卦对应一个内容命题，作为 5F 内容体系的选题罗盘。
// 已成文的六篇，url 指向文章页；其余为待写命题，链接到所属支柱。

export interface Hexagram {
  /** 卦序（King Wen 序） */
  num: number
  /** 卦名 */
  short: string
  /** 全名 */
  name: string
  /** 卦符 */
  symbol: string
  /** 五行 */
  element: '木' | '火' | '土' | '金' | '水'
  /** 5F 支柱 */
  pillar: 'framework' | 'flow' | 'figures' | 'focus' | 'future'
  /** 卦德短语 */
  motto: string
  /** 内容命题（一卦一问） */
  question: string
  /** 已成文则链接文章 */
  url?: string
}

export const HEXAGRAMS: Hexagram[] = [
  { num: 1, short: '乾', name: '乾为天', symbol: '䷀', element: '金', pillar: 'focus', motto: '自强不息', question: '增长系统如何自强运转，不依赖任何人？' },
  { num: 2, short: '坤', name: '坤为地', symbol: '䷁', element: '土', pillar: 'figures', motto: '厚德载物', question: '为什么 WordPress 是最稳的内容底座？', url: '/framework/site-tech/wordpress/' },
  { num: 3, short: '屯', name: '水雷屯', symbol: '䷂', element: '水', pillar: 'future', motto: '起步维艰', question: '内容资产的第一卦，从哪一步起步？' },
  { num: 4, short: '蒙', name: '山水蒙', symbol: '䷃', element: '土', pillar: 'figures', motto: '启蒙育德', question: '新手团队如何系统学会读数据？' },
  { num: 5, short: '需', name: '水天需', symbol: '䷄', element: '水', pillar: 'future', motto: '等待时机', question: 'AI 搜索时代，何时进场布局最有利？' },
  { num: 6, short: '讼', name: '天水讼', symbol: '䷅', element: '金', pillar: 'focus', motto: '谋始息讼', question: '流程与合同纠纷如何在源头避免？' },
  { num: 7, short: '师', name: '地水师', symbol: '䷆', element: '土', pillar: 'figures', motto: '容民畜众', question: '如何带一支能打仗的增长小队？' },
  { num: 8, short: '比', name: '水地比', symbol: '䷇', element: '水', pillar: 'future', motto: '亲密相比', question: 'AI 时代如何与用户亲密同行？' },
  { num: 9, short: '小畜', name: '风天小畜', symbol: '䷈', element: '木', pillar: 'framework', motto: '密云不雨', question: '技术储备小步积累，何时发力？' },
  { num: 10, short: '履', name: '天泽履', symbol: '䷉', element: '金', pillar: 'focus', motto: '履险如夷', question: '外贸数字化的核心定力是什么？' },
  { num: 11, short: '泰', name: '地天泰', symbol: '䷊', element: '土', pillar: 'figures', motto: '天地交泰', question: '数据与业务如何上下贯通？' },
  { num: 12, short: '否', name: '天地否', symbol: '䷋', element: '金', pillar: 'focus', motto: '否极泰来', question: '停滞期如何守住定力？' },
  { num: 13, short: '同人', name: '天火同人', symbol: '䷌', element: '金', pillar: 'focus', motto: '同心同人', question: '如何找到同频的开发者与社群？' },
  { num: 14, short: '大有', name: '火天大有', symbol: '䷍', element: '火', pillar: 'flow', motto: '大有丰收', question: '流量丰收期如何放大战果？' },
  { num: 15, short: '谦', name: '地山谦', symbol: '䷎', element: '土', pillar: 'figures', motto: '谦尊而光', question: '数据如何谦逊地服务决策？' },
  { num: 16, short: '豫', name: '雷地豫', symbol: '䷏', element: '木', pillar: 'framework', motto: '顺以而动', question: '建站动作如何顺势而为？' },
  { num: 17, short: '随', name: '泽雷随', symbol: '䷐', element: '金', pillar: 'focus', motto: '随时而行', question: '如何跟上平台规则的节奏？' },
  { num: 18, short: '蛊', name: '山风蛊', symbol: '䷑', element: '土', pillar: 'figures', motto: '革故鼎新', question: '旧系统如何整治翻新？', url: '/framework/site-tech/headless-wordpress/' },
  { num: 19, short: '临', name: '地泽临', symbol: '䷒', element: '土', pillar: 'figures', motto: '监临而治', question: '如何以宽容之心看待数据波动？' },
  { num: 20, short: '观', name: '风地观', symbol: '䷓', element: '木', pillar: 'framework', motto: '观仰化育', question: '如何像观察风土一样审视站点？' },
  { num: 21, short: '噬嗑', name: '火雷噬嗑', symbol: '䷔', element: '火', pillar: 'flow', motto: '咬合断制', question: '内容里的硬骨头如何咬碎传播？' },
  { num: 22, short: '贲', name: '山火贲', symbol: '䷕', element: '土', pillar: 'figures', motto: '文饰有度', question: '仪表盘如何既美又有文采？' },
  { num: 23, short: '剥', name: '山地剥', symbol: '䷖', element: '土', pillar: 'figures', motto: '剥落守静', question: '流量衰退期如何止损？' },
  { num: 24, short: '复', name: '地雷复', symbol: '䷗', element: '土', pillar: 'figures', motto: '复归正道', question: '数据触底后如何确认回升信号？' },
  { num: 25, short: '无妄', name: '天雷无妄', symbol: '䷘', element: '金', pillar: 'focus', motto: '无妄守真', question: '不投机，如何专注长期主义？' },
  { num: 26, short: '大畜', name: '山天大畜', symbol: '䷙', element: '土', pillar: 'figures', motto: '畜德养贤', question: '知识库如何畜养组织经验？' },
  { num: 27, short: '颐', name: '山雷颐', symbol: '䷚', element: '土', pillar: 'figures', motto: '慎言节食', question: '数据输入如何节制而精当？' },
  { num: 28, short: '大过', name: '泽风大过', symbol: '䷛', element: '金', pillar: 'focus', motto: '独立不惧', question: '非常时期如何超常专注？' },
  { num: 29, short: '坎', name: '坎为水', symbol: '䷜', element: '水', pillar: 'future', motto: '险中常行', question: '双重不确定中如何常德前行？' },
  { num: 30, short: '离', name: '离为火', symbol: '䷝', element: '火', pillar: 'flow', motto: '重明附丽', question: '站内外 SEO 如何附着于搜索之光？', url: '/flow/seo/seo-basics/' },
  { num: 31, short: '咸', name: '泽山咸', symbol: '䷞', element: '金', pillar: 'focus', motto: '感而遂通', question: '如何与客户第一秒同频？' },
  { num: 32, short: '恒', name: '雷风恒', symbol: '䷟', element: '木', pillar: 'framework', motto: '持之以恒', question: '技术架构如何持久稳定？' },
  { num: 33, short: '遁', name: '天山遁', symbol: '䷠', element: '金', pillar: 'focus', motto: '退避保全', question: '何时该战略性收缩退守？' },
  { num: 34, short: '大壮', name: '雷天大壮', symbol: '䷡', element: '木', pillar: 'framework', motto: '正大而壮', question: '部署基建如何正大而壮？', url: '/framework/hosting/server-hosting/' },
  { num: 35, short: '晋', name: '火地晋', symbol: '䷢', element: '火', pillar: 'flow', motto: '昼日三接', question: '内容如何接连触达客户？' },
  { num: 36, short: '明夷', name: '地火明夷', symbol: '䷣', element: '土', pillar: 'figures', motto: '内明外晦', question: '数据受挫时如何内明外晦？' },
  { num: 37, short: '家人', name: '风火家人', symbol: '䷤', element: '木', pillar: 'framework', motto: '正家立规', question: '团队技术规范如何立家规？' },
  { num: 38, short: '睽', name: '火泽睽', symbol: '䷥', element: '火', pillar: 'flow', motto: '异中求同', question: '渠道意见相左时如何整合？' },
  { num: 39, short: '蹇', name: '水山蹇', symbol: '䷦', element: '水', pillar: 'future', motto: '险阻修德', question: '技术险阻当前，如何反身修德？' },
  { num: 40, short: '解', name: '雷水解', symbol: '䷧', element: '木', pillar: 'framework', motto: '解难赦过', question: '系统故障后如何快速解除？' },
  { num: 41, short: '损', name: '山泽损', symbol: '䷨', element: '土', pillar: 'figures', motto: '损欲从道', question: '哪些无效指标该砍掉？' },
  { num: 42, short: '益', name: '风雷益', symbol: '䷩', element: '木', pillar: 'framework', motto: '迁善增益', question: '架构如何持续增益改进？' },
  { num: 43, short: '夬', name: '泽天夬', symbol: '䷪', element: '金', pillar: 'focus', motto: '果决去恶', question: '关键决策如何果断清障？' },
  { num: 44, short: '姤', name: '天风姤', symbol: '䷫', element: '金', pillar: 'focus', motto: '遇合辨识', question: '不期而遇的机会如何识别？' },
  { num: 45, short: '萃', name: '泽地萃', symbol: '䷬', element: '金', pillar: 'focus', motto: '聚正成事', question: '如何聚拢核心资源成事？' },
  { num: 46, short: '升', name: '地风升', symbol: '䷭', element: '土', pillar: 'figures', motto: '积小成高', question: '数据如何积小胜为大胜？' },
  { num: 47, short: '困', name: '泽水困', symbol: '䷮', element: '金', pillar: 'focus', motto: '困而遂志', question: '预算受限时如何成就志向？' },
  { num: 48, short: '井', name: '水风井', symbol: '䷯', element: '水', pillar: 'future', motto: '井养不穷', question: '内容之井如何常打常新？', url: '/future/geo/geo-basics/' },
  { num: 49, short: '革', name: '泽火革', symbol: '䷰', element: '金', pillar: 'focus', motto: '顺天革故', question: '何时该坚定革新技术？' },
  { num: 50, short: '鼎', name: '火风鼎', symbol: '䷱', element: '火', pillar: 'flow', motto: '鼎新凝命', question: '新工具如何稳稳落地？' },
  { num: 51, short: '震', name: '震为雷', symbol: '䷲', element: '木', pillar: 'framework', motto: '震惊修省', question: '大改动之前如何震而知惧？' },
  { num: 52, short: '艮', name: '艮为山', symbol: '䷳', element: '土', pillar: 'figures', motto: '止于所止', question: '指标体系如何各安其位？' },
  { num: 53, short: '渐', name: '风山渐', symbol: '䷴', element: '木', pillar: 'framework', motto: '循序渐进', question: '技术迁移如何循序渐进？' },
  { num: 54, short: '归妹', name: '雷泽归妹', symbol: '䷵', element: '木', pillar: 'framework', motto: '善始善终', question: '外包协作如何善始善终？' },
  { num: 55, short: '丰', name: '雷火丰', symbol: '䷶', element: '木', pillar: 'framework', motto: '丰大守中', question: '流量鼎盛时架构如何稳住不塌？' },
  { num: 56, short: '旅', name: '火山旅', symbol: '䷷', element: '火', pillar: 'flow', motto: '旅次谨慎', question: '轻装上阵，站点如何便携部署？' },
  { num: 57, short: '巽', name: '巽为风', symbol: '䷸', element: '木', pillar: 'framework', motto: '随风入物', question: '技术方案如何像风一样渗透全局？' },
  { num: 58, short: '兑', name: '兑为泽', symbol: '䷹', element: '金', pillar: 'focus', motto: '和悦讲习', question: '如何以讲习切磋精进本领？' },
  { num: 59, short: '涣', name: '风水涣', symbol: '䷺', element: '木', pillar: 'framework', motto: '涣然重构', question: '前端框架怎么选，如何涣然重构？', url: '/framework/site-tech/frontend-frameworks/' },
  { num: 60, short: '节', name: '水泽节', symbol: '䷻', element: '水', pillar: 'future', motto: '节制有度', question: '自动化如何立节制规则？' },
  { num: 61, short: '中孚', name: '风泽中孚', symbol: '䷼', element: '木', pillar: 'framework', motto: '诚信中孚', question: '技术信任如何建立？' },
  { num: 62, short: '小过', name: '雷山小过', symbol: '䷽', element: '木', pillar: 'framework', motto: '小事可为', question: '小步快跑，何时可以飞鸟遗音？' },
  { num: 63, short: '既济', name: '水火既济', symbol: '䷾', element: '水', pillar: 'future', motto: '既济思患', question: '系统完成后如何思患预防？' },
  { num: 64, short: '未济', name: '火水未济', symbol: '䷿', element: '火', pillar: 'flow', motto: '未济而行', question: '增长永远未完成，如何持续优化？' },
]

/** 按支柱分组（木火土金水顺序） */
export function hexagramsByPillar(pillar: string): Hexagram[] {
  return HEXAGRAMS.filter((h) => h.pillar === pillar)
}
