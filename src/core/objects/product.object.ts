/**
 * Product Object 产品对象
 *
 * 作用：
 * 把“一个产品”从普通 SKU 升级成 AI 可理解、可调用、可报价、可生成内容的核心对象。
 *
 * 未来所有模块都会围绕 ProductObject 工作：
 * - Pricing Engine 算价引擎
 * - Content Factory 内容工厂
 * - Sales Agent 销售 Agent
 * - Inquiry Harness 询盘编排
 */

export type ProductCategory =
  | "CAT5E"
  | "CAT6"
  | "CAT6A"
  | "CAT7"
  | "PATCH_CORD"
  | "HDMI"
  | "POWER_CORD"
  | "OTHER";

export type ConductorMaterial =
  | "PURE_COPPER"
  | "CCA"
  | "CCS"
  | "HCA"
  | "OFC"
  | "OTHER";

export type JacketMaterial =
  | "PVC"
  | "LSZH"
  | "PE"
  | "OTHER";

export type ShieldingType =
  | "UTP"
  | "FTP"
  | "SFTP"
  | "STP"
  | "OTHER";

export type ProductScenario =
  | "OFFICE"
  | "CCTV"
  | "DATA_CENTER"
  | "HOME_NETWORK"
  | "GAMING"
  | "OUTDOOR"
  | "PROJECT"
  | "WHOLESALE"
  | "OTHER";

export interface ProductPerformance {
  /** 支持网速，例如 1Gbps / 10Gbps */
  speed?: string;

  /** 是否支持 PoE */
  poeSupported?: boolean;

  /** 是否通过 FLUKE 测试 */
  flukePassed?: boolean;

  /** 频率，例如 250MHz / 500MHz / 600MHz */
  frequencyMHz?: number;

  /** 认证，例如 CE / RoHS / FCC */
  certifications?: string[];
}

export interface ProductStructure {
  /** 导体材料 */
  conductorMaterial: ConductorMaterial;

  /** 线规，例如 23AWG / 24AWG */
  awg?: string;

  /** 外被材料 */
  jacketMaterial?: JacketMaterial;

  /** 屏蔽类型 */
  shielding?: ShieldingType;

  /** 是否有十字骨架 */
  crossFiller?: boolean;

  /** 长度，例如 305m / 1.5m */
  length?: string;

  /** 颜色，例如 Blue / Black / Grey */
  color?: string;
}

export interface ProductMarketing {
  /** 核心卖点 */
  sellingPoints: string[];

  /** 客户痛点 */
  painPoints: string[];

  /** SEO 关键词 */
  keywords: string[];

  /** 适用场景 */
  scenarios: ProductScenario[];
}

export interface ProductPricingProfile {
  /** 是否启用算价引擎 */
  pricingEnabled: boolean;

  /** 对应的算价模型 ID */
  pricingModelId?: string;

  /** 默认利润率 */
  defaultMarginPercent?: number;

  /** 默认币种 */
  currency?: "USD" | "CNY";
}

export interface ProductObject {
  /** 产品唯一 ID */
  id: string;

  /** 产品编码，例如 CAT6-305M-UTP-BC */
  sku: string;

  /** 产品名称 */
  name: string;

  /** 产品分类 */
  category: ProductCategory;

  /** 产品结构 */
  structure: ProductStructure;

  /** 性能参数 */
  performance: ProductPerformance;

  /** 营销信息 */
  marketing: ProductMarketing;

  /** 算价配置 */
  pricing: ProductPricingProfile;

  /** 关联资产 ID，例如图片、视频、测试报告 */
  assetIds: string[];

  /** 关联知识 ID，例如销售话术、成功案例、FAQ */
  knowledgeIds: string[];

  /** 是否启用 */
  isActive: boolean;

  /** 创建时间 */
  createdAt: string;

  /** 更新时间 */
  updatedAt: string;
}