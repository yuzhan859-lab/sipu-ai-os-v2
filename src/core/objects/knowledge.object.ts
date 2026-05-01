/**
 * Knowledge Object 知识对象
 *
 * 作用：
 * 把成功案例、客户异议、行业术语、销售经验、产品知识，升级成 AI 可检索、可复用、可沉淀的知识资产。
 *
 * 未来会服务于：
 * - Sales Agent 销售Agent
 * - Knowledge Agent 知识Agent
 * - Inquiry Harness 询盘编排
 * - Content Factory 内容工厂
 */

export type KnowledgeType =
  | "SUCCESS_STORY"
  | "SALES_SCRIPT"
  | "CUSTOMER_OBJECTION"
  | "PRODUCT_KNOWLEDGE"
  | "INDUSTRY_TERM"
  | "COUNTRY_MARKET"
  | "FOLLOW_UP_STRATEGY"
  | "FAQ"
  | "OTHER";

export type KnowledgeStatus =
  | "DRAFT"
  | "ACTIVE"
  | "ARCHIVED";

export type KnowledgeSource =
  | "MANUAL"
  | "CHAT_HISTORY"
  | "CUSTOMER_CASE"
  | "PRODUCT_DOCUMENT"
  | "AI_GENERATED"
  | "OTHER";

export interface KnowledgeTag {
  /** 标签名，例如 FLUKE / CCA / Pure Copper / Price Objection */
  name: string;

  /** 标签分类，例如 product / quality / sales / country */
  category?: string;
}

export interface KnowledgeUsageStats {
  /** 被 AI 调用次数 */
  usedByAgentCount: number;

  /** 被人工引用次数 */
  usedByHumanCount: number;

  /** 是否帮助成交 */
  helpedCloseDealCount?: number;
}

export interface KnowledgeObject {
  /** 知识唯一 ID */
  id: string;

  /** 知识标题 */
  title: string;

  /** 知识类型 */
  type: KnowledgeType;

  /** 知识来源 */
  source: KnowledgeSource;

  /** 状态 */
  status: KnowledgeStatus;

  /** 知识正文 */
  content: string;

  /** 简短摘要，方便 AI 快速判断是否调用 */
  summary: string;

  /** 适用产品 ID */
  productIds: string[];

  /** 适用客户国家 */
  countries: string[];

  /** 适用客户类型，例如 wholesaler / contractor / installer */
  buyerTypes: string[];

  /** 标签 */
  tags: KnowledgeTag[];

  /** 相关询盘 ID */
  relatedInquiryIds: string[];

  /** 相关 PI / 报价 ID */
  relatedBusinessIds: string[];

  /** 使用数据 */
  usage: KnowledgeUsageStats;

  /** AI 置信度 0-1 */
  confidence: number;

  /** 创建时间 */
  createdAt: string;

  /** 更新时间 */
  updatedAt: string;
}