/**
 * Pricing Engine 算价引擎
 *
 * 职责：
 * 根据产品结构、材料价格、公式段，计算成本、出厂价、销售价。
 *
 * 未来从 V1 迁移的能力：
 * - formulaEngine.ts：导体算价、材料算价、包装算价、附加费算价
 * - sipu-data.ts 中的硬编码材料价格表 → 数据库配置
 * - 铜价/铝价实时行情对接
 * - 多币种汇率转换
 */

import type { ProductObject } from "../../objects/product.object";

export type CostCategory =
  | "CONDUCTOR"
  | "INSULATION"
  | "JACKET"
  | "SHIELDING"
  | "PACKAGING"
  | "ADDON"
  | "LABOR"
  | "OVERHEAD";

export interface CostLineItem {
  category: CostCategory;
  name: string;
  /** 单位成本 */
  unitCost: number;
  /** 数量 */
  quantity: number;
  /** 小计 */
  subtotal: number;
  /** 币种 */
  currency: "USD" | "CNY";
}

export interface PricingEngineInput {
  product: ProductObject;
  /** 数量 */
  quantity?: number;
  /** 目标利润率 % */
  targetMarginPercent?: number;
  /** 汇率 USD/CNY */
  exchangeRate?: number;
  /** 材料价格覆盖（铜价等实时行情） */
  materialRateOverrides?: Record<string, number>;
  /** 公式段版本号 */
  formulaVersion?: string;
}

export interface PricingEngineOutput {
  /** 成本拆解明细 */
  costBreakdown: CostLineItem[];
  /** 工厂成本 */
  factoryCost: number;
  /** 出厂价 */
  exWorksPrice: number;
  /** 销售价 */
  salesPrice: number;
  /** 利润率 % */
  marginPercent: number;
  /** 是否有价格风险（如材料价格波动） */
  hasPriceRisk: boolean;
  /** 币种 */
  currency: "USD" | "CNY";
}

/**
 * 执行算价
 * 当前为骨架函数，未来接入 V1 formulaEngine.ts
 */
export async function runPricingEngine(
  _input: PricingEngineInput,
): Promise<PricingEngineOutput> {
  throw new Error("PricingEngine not implemented — migrate from V1 formulaEngine.ts");
}
