import type { Locale } from "@/lib/i18n/types";
import type { Difficulty, ResourceType } from "@/lib/graph/schema";

export const copy = {
  en: {
    brand: "AI Knowledge Galaxy",
    learningPoints: (count: number) => `${count} learning points`,
    searchPlaceholder: "Search concepts, tools, courses",
    searchResults: "Search results",
    clusters: "Clusters",
    allClusters: "All clusters",
    allClustersHint: "Return to full galaxy",
    selectKnowledgePoint: "Select a knowledge point",
    selectKnowledgeHint: "Orbit the knowledge universe, search for a topic, or choose a cluster to begin.",
    whyItMatters: "Why it matters",
    learnNext: "Learn next",
    outcomes: "Outcomes",
    resources: "Resources",
    map: "Map",
    nodes: (count: number) => `${count} nodes`,
    relation: "Relation",
    depth: "Depth",
    labels: "Labels",
    camera: "Camera",
    quiet: "Quiet",
    clear: "Clear",
    dense: "Dense",
    orbit: "Orbit",
    fly: "Fly",
    toggleMinimap: "Toggle minimap",
    resetCamera: "Reset camera",
    focusRag: "Focus RAG",
    collapseClusters: "Collapse clusters",
    expandClusters: "Expand clusters",
    collapseInspector: "Collapse inspector",
    expandInspector: "Expand inspector",
    universe: "Universe",
    path: "Path",
    enterImmersive: "Enter immersive mode",
    exitImmersive: "Exit immersive mode",
    openLearningPanel: "Open learning details",
    closeLearningPanel: "Collapse learning details",
    learningDetails: "Learning details",
    save: "Save",
    todo: "Todo",
    learning: "Learning",
    done: "Done",
    bookmark: (title: string) => `Bookmark ${title}`,
    language: "Language",
    english: "EN",
    chinese: "中",
    resourceWhyFallback: "A curated learning resource for this knowledge point.",
    quality: "Quality",
    reviewed: "Reviewed",
    qualityTier: (tier: string) => `Tier ${tier}`,
    reportResource: "Report",
  },
  zh: {
    brand: "AI 知识星系",
    learningPoints: (count: number) => `${count} 个学习要点`,
    searchPlaceholder: "搜索概念、工具、课程",
    searchResults: "搜索结果",
    clusters: "集群",
    allClusters: "全部集群",
    allClustersHint: "回到完整星系",
    selectKnowledgePoint: "选择一个知识点",
    selectKnowledgeHint: "拖拽旋转知识宇宙，也可以搜索主题或选择左侧集群开始学习。",
    whyItMatters: "为什么重要",
    learnNext: "继续学习",
    outcomes: "学习目标",
    resources: "学习资源",
    map: "地图",
    nodes: (count: number) => `${count} 个节点`,
    relation: "关联",
    depth: "深度",
    labels: "标签",
    camera: "相机",
    quiet: "精简",
    clear: "清晰",
    dense: "密集",
    orbit: "环绕",
    fly: "飞行",
    toggleMinimap: "切换小地图",
    resetCamera: "重置相机",
    focusRag: "聚焦 RAG",
    collapseClusters: "收起集群栏",
    expandClusters: "展开集群栏",
    collapseInspector: "收起详情栏",
    expandInspector: "展开详情栏",
    universe: "宇宙",
    path: "路径",
    enterImmersive: "进入沉浸模式",
    exitImmersive: "退出沉浸模式",
    openLearningPanel: "展开学习详情",
    closeLearningPanel: "收起学习详情",
    learningDetails: "学习详情",
    save: "收藏",
    todo: "未开始",
    learning: "学习中",
    done: "已完成",
    bookmark: (title: string) => `收藏 ${title}`,
    language: "语言",
    english: "EN",
    chinese: "中",
    resourceWhyFallback: "围绕当前知识点整理的学习资料，适合继续阅读和实践。",
    quality: "质量",
    reviewed: "审核",
    qualityTier: (tier: string) => `${tier} 级`,
    reportResource: "纠错",
  },
} as const;

const difficultyZh: Record<Difficulty, string> = {
  starter: "入门",
  core: "核心",
  advanced: "进阶",
  frontier: "前沿",
};

const resourceTypeZh: Record<ResourceType, string> = {
  official_course: "官方课程",
  docs: "文档",
  visual_blog: "可视化博客",
  technical_blog: "技术博客",
  paper: "论文",
  video: "视频",
  practice: "实践",
  newsletter: "通讯",
  book: "书籍",
};

const relationZh: Record<string, string> = {
  prerequisite: "前置",
  similar: "相近",
  extends: "延伸",
  applies: "应用",
  tooling: "工具",
  evaluates: "评估",
  contrasts: "对比",
};

export function t(locale: Locale) {
  return copy[locale];
}

export function localizedDifficulty(value: Difficulty, locale: Locale) {
  return locale === "zh" ? difficultyZh[value] : value[0]?.toUpperCase() + value.slice(1);
}

export function localizedResourceType(value: ResourceType, locale: Locale) {
  return locale === "zh" ? resourceTypeZh[value] : value.replaceAll("_", " ");
}

export function localizedRelation(value: string, locale: Locale) {
  return locale === "zh" ? relationZh[value] ?? value : value;
}
