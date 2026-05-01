/**
 * Inquiry Object 询盘对象
 *
 * 作用：
 * 把客户原始询盘，变成 AI 可解析、可报价、可跟进、可复盘的结构化商业需求。
 *
 * 未来会服务于：
 * - Inquiry Harness 询盘编排
 * - Pricing Engine 算价引擎
 * - Sales Agent 销售Agent
 * - PI Engine PI引擎
 */

export type InquirySource =
  | "ALIBABA"
  | "EMAIL"
  | "WHATSAPP"
  | "WEBSITE"
  | "LINKEDIN"
  | "OTHER";

export type InquiryIntent =
  | "PRICE_REQUEST"
  | "PRODUCT_SPEC_REQUEST"
  | "SAMPLE_REQUEST"
  | "OEM_REQUEST"
  | "TECHNICAL_QUESTION"
  | "QUALITY_CONCERN"
  | "FOLLOW_UP"
  | "OTHER";

export type InquiryUrgency =
  | "LOW"
  | "MEDIUM"
  | "HIGH"
  | "URGENT";

export type InquiryRiskType =
  | "MISSING_SPEC"
  | "UNCLEAR_MATERIAL"
  | "UNCLEAR_QUANTITY"
  | "LOW_PRICE_PRESSURE"
  | "QUALITY_DOUBT"
  | "PAYMENT_RISK"
  | "OTHER";

export interface InquiryCustomerProfile {
  /** 客户国家 */
  country?: string;

  /** 客户类型，例如 wholesaler / contractor / installer / retailer */
  buyerType?: string;

  /** 客户语言 */
  language?: string;

  /** 客户公司名 */
  companyName?: string;

  /** 联系方式 */
  contact?: string;
}

export interface InquiryProductRequirement {
  /** 产品分类，例如 CAT6 / CAT7 / PATCH_CORD */
  category?: string;

  /** 线缆类型，例如 UTP / FTP / SFTP */
  cableType?: string;

  /** 导体材料，例如 PURE_COPPER / CCA */
  material?: string;

  /** 长度，例如 305m / 1.5m */
  length?: string;

  /** 颜色 */
  color?: string;

  /** 数量 */
  quantity?: number;

  /** 数量单位，例如 box / roll / pcs */
  quantityUnit?: string;

  /** 使用场景，例如 CCTV / Office / Data Center */
  scenario?: string;

  /** 是否需要 OEM */
  oemRequired?: boolean;

  /** 是否需要认证 */
  certificationsRequired?: string[];
}

export interface InquiryRisk {
  /** 风险类型 */
  type: InquiryRiskType;

  /** 风险说明 */
  message: string;

  /** 风险等级 1-5 */
  level: 1 | 2 | 3 | 4 | 5;
}

export interface InquiryObject {
  /** 询盘唯一 ID */
  id: string;

  /** 询盘来源 */
  source: InquirySource;

  /** 客户原文 */
  rawMessage: string;

  /** 客户画像 */
  customer: InquiryCustomerProfile;

  /** 询盘意图 */
  intent: InquiryIntent;

  /** 紧急程度 */
  urgency: InquiryUrgency;

  /** 产品需求，可支持一个询盘多个产品 */
  requirements: InquiryProductRequirement[];

  /** AI 识别出的缺失信息 */
  missingFields: string[];

  /** 风险识别 */
  risks: InquiryRisk[];

  /** 关联产品 ID */
  matchedProductIds: string[];

  /** 关联报价 ID */
  quoteIds: string[];

  /** 关联 PI ID */
  piIds: string[];

  /** AI 解析置信度 0-1 */
  confidence: number;

  /** 创建时间 */
  createdAt: string;

  /** 更新时间 */
  updatedAt: string;
}