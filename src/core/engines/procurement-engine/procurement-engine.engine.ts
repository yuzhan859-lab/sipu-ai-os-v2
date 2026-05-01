/**
 * Procurement Engine 采购引擎
 *
 * 职责：
 * 根据采购需求和供应商数据，计算采购成本、比价、生成采购清单。
 *
 * 未来从 V1 迁移的能力：
 * - Procurement.tsx / Purchasing.tsx 的采购逻辑
 * - useProcurementDraft.ts 采购草稿
 * - useProcurementPatchPricingData.ts 跳线算价
 * - useProcurementPowerPricingData.ts 电源线算价
 * - procurement_pi_* / procurement_* 表结构
 */

import type { ProductObject } from "../../objects/product.object";

export interface SupplierPrice {
  supplierId: string;
  supplierName: string;
  /** 报价 */
  price: number;
  /** 币种 */
  currency: "USD" | "CNY";
  /** 交期 */
  leadTimeDays?: number;
  /** 最小起订量 */
  moq?: number;
  /** 备注 */
  notes?: string;
}

export interface ProcurementEngineInput {
  /** 产品规格 */
  product: ProductObject;
  /** 采购数量 */
  quantity: number;
  /** 目标价格 */
  targetPrice?: number;
  /** 期望交期 */
  expectedLeadTimeDays?: number;
}

export interface ProcurementEngineOutput {
  /** 供应商报价列表（按价格排序） */
  supplierPrices: SupplierPrice[];
  /** 最低价 */
  lowestPrice: number;
  /** 最高价 */
  highestPrice: number;
  /** 平均价 */
  averagePrice: number;
  /** 推荐供应商 ID */
  recommendedSupplierId?: string;
  /** 采购总成本 */
  totalCost: number;
}

/**
 * 执行采购比价
 * 当前为骨架函数，未来接入 V1 采购模块
 */
export async function runProcurementEngine(
  _input: ProcurementEngineInput,
): Promise<ProcurementEngineOutput> {
  throw new Error("ProcurementEngine not implemented — migrate from V1 Procurement module");
}
