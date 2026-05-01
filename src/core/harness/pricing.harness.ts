/**
 * Pricing Harness 算价编排器
 *
 * 作用：
 * 负责把“产品对象 + 询盘需求 + 算价模型 + 材料价格”
 * 编排成标准报价结果。
 *
 * 未来流程：
 * 1. 读取产品对象
 * 2. 读取客户询盘需求
 * 3. 读取材料价格和公式段
 * 4. 执行 Pricing Engine
 * 5. 输出成本、出厂价、销售价、风险提示
 */

import type { ProductObject } from "../objects/product.object";
import type { InquiryObject } from "../objects/inquiry.object";
import type {
  AgentInput,
  AgentOutput,
} from "../objects/agent-contract.object";

export type PricingHarnessStep =
  | "LOAD_PRODUCT"
  | "LOAD_INQUIRY"
  | "LOAD_PRICING_MODEL"
  | "LOAD_MATERIAL_RATES"
  | "RUN_PRICING_ENGINE"
  | "CHECK_MARGIN"
  | "CHECK_RISK"
  | "GENERATE_PRICE_RESULT";

export interface PricingHarnessInput {
  /** 产品 ID */
  productId: string;

  /** 询盘 ID，可选 */
  inquiryId?: string;

  /** 数量 */
  quantity?: number;

  /** 数量单位，例如 box / roll / pcs */
  quantityUnit?: string;

  /** 目标币种 */
  currency: "USD" | "CNY";

  /** 是否使用实时材料价格 */
  useLiveMaterialRates?: boolean;

  /** 手动覆盖参数 */
  overrides?: Record<string, unknown>;
}

export interface PricingBreakdown {
  /** 导体成本 */
  conductorCost?: number;

  /** 材料成本 */
  materialCost?: number;

  /** 包装成本 */
  packagingCost?: number;

  /** 附加费用 */
  addonCost?: number;

  /** 工厂成本 */
  factoryCost?: number;

  /** 销售价格 */
  salesPrice?: number;

  /** 利润率 */
  marginPercent?: number;
}

export interface PricingHarnessResult {
  /** 产品对象 */
  product: ProductObject;

  /** 询盘对象 */
  inquiry?: InquiryObject;

  /** 成本拆解 */
  breakdown: PricingBreakdown;

  /** 最终报价 */
  finalPrice: number;

  /** 币种 */
  currency: "USD" | "CNY";

  /** 已执行步骤 */
  executedSteps: PricingHarnessStep[];

  /** 是否需要人工审核 */
  needsHumanReview: boolean;

  /** 人工审核原因 */
  humanReviewReasons: string[];
}

export interface PricingHarness {
  /** Harness 名称 */
  name: "PRICING_HARNESS";

  /** 执行算价编排 */
  run(input: AgentInput<PricingHarnessInput>): Promise<AgentOutput<PricingHarnessResult>>;
}

/**
 * 注意：
 * 当前文件只定义 Pricing Harness 协议，不实现真实算价。
 * 后续会把 V1 的 formulaEngine.ts 作为核心算价引擎迁移进来，
 * 再逐步把 sipu-data.ts 里的硬编码数据转成数据库配置。
 */