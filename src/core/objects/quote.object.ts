/**
 * Quote Object 报价对象
 *
 * 作用：
 * 把报价从临时计算结果升级为 AI 可理解、可追踪、可复用的核心业务对象。
 *
 * 未来所有涉及报价的模块都会围绕 QuoteObject 工作：
 * - Quote Agent 报价 Agent
 * - Quote Engine 报价引擎
 * - Quote Harness 报价编排器
 * - Sales Agent 销售 Agent
 */

export interface QuoteProductItem {
  /** 产品 ID */
  productId: string;

  /** 产品名称 */
  productName: string;

  /** SKU */
  sku: string;

  /** 数量 */
  quantity: number;

  /** 数量单位 */
  unit: string;

  /** 单价 */
  unitPrice: number;

  /** 小计 */
  subtotal: number;
}

export interface QuotePricingBreakdown {
  /** 产品行明细 */
  productItems: QuoteProductItem[];

  /** 成本小计 */
  subtotal: number;

  /** 运费 */
  freight: number;

  /** 其他费用 */
  otherFees?: number;

  /** 总金额 */
  totalAmount: number;

  /** 利润率 % */
  marginPercent: number;

  /** 币种 */
  currency: "USD" | "CNY";
}

export type QuoteStatus =
  | "DRAFT"
  | "PENDING"
  | "SENT"
  | "ACCEPTED"
  | "REJECTED"
  | "EXPIRED"
  | "REVISED";

export interface QuoteObject {
  /** 报价唯一 ID */
  id: string;

  /** 报价编号，例如 Q-20260001 */
  quoteNumber: string;

  /** 关联询盘 ID */
  inquiryId: string;

  /** 客户 ID */
  customerId: string;

  /** 产品行明细 */
  productItems: QuoteProductItem[];

  /** 匹配的供应商 ID 列表 */
  matchedSupplierIds: string[];

  /** 价格拆解 */
  pricingBreakdown: QuotePricingBreakdown;

  /** 币种 */
  currency: "USD" | "CNY";

  /** 小计 */
  subtotal: number;

  /** 运费 */
  freight: number;

  /** 总金额 */
  totalAmount: number;

  /** 利润率 % */
  marginPercent: number;

  /** 报价状态 */
  status: QuoteStatus;

  /** 有效期至 */
  validUntil: string;

  /** 销售回复内容 */
  salesReply: string;

  /** 关联 PI ID */
  piId?: string;

  /** 创建时间 */
  createdAt: string;

  /** 更新时间 */
  updatedAt: string;
}
