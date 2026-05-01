/**
 * Procurement Harness 采购编排器
 *
 * 作用：
 * 负责把“采购需求 + 供应商 + 产品规格 + 采购价格”
 * 编排成采购询价、采购 PI、供应商比价等流程。
 *
 * 未来流程：
 * 1. 解析采购需求
 * 2. 匹配供应商和产品
 * 3. 读取采购价格模型
 * 4. 生成采购清单
 * 5. 生成采购 PI / 采购订单
 */

import type { ProductObject } from "../objects/product.object";
import type {
  AgentInput,
  AgentOutput,
} from "../objects/agent-contract.object";

export type ProcurementHarnessStep =
  | "PARSE_PROCUREMENT_REQUEST"
  | "MATCH_SUPPLIER"
  | "MATCH_PRODUCT"
  | "LOAD_PROCUREMENT_PRICE"
  | "GENERATE_PROCUREMENT_LIST"
  | "CREATE_PROCUREMENT_PI"
  | "CHECK_RISK"
  | "HUMAN_REVIEW";

export interface ProcurementHarnessInput {
  /** 采购原始需求 */
  rawRequest: string;

  /** 供应商 ID，可选 */
  supplierId?: string;

  /** 产品 ID，可选 */
  productId?: string;

  /** 数量 */
  quantity?: number;

  /** 数量单位，例如 box / roll / pcs */
  quantityUnit?: string;

  /** 币种 */
  currency: "USD" | "CNY";

  /** 是否自动生成采购 PI */
  autoCreateProcurementPI?: boolean;
}

export interface ProcurementSupplierCandidate {
  /** 供应商 ID */
  supplierId: string;

  /** 供应商名称 */
  supplierName: string;

  /** 报价 */
  price?: number;

  /** 交期 */
  leadTime?: string;

  /** 备注 */
  notes?: string;
}

export interface ProcurementHarnessResult {
  /** 匹配到的产品 */
  product?: ProductObject;

  /** 供应商候选 */
  suppliers: ProcurementSupplierCandidate[];

  /** 采购建议价 */
  suggestedPurchasePrice?: number;

  /** 是否生成采购 PI */
  procurementPICreated: boolean;

  /** 已执行步骤 */
  executedSteps: ProcurementHarnessStep[];

  /** 是否需要人工审核 */
  needsHumanReview: boolean;

  /** 人工审核原因 */
  humanReviewReasons: string[];
}

export interface ProcurementHarness {
  /** Harness 名称 */
  name: "PROCUREMENT_HARNESS";

  /** 执行采购编排 */
  run(
    input: AgentInput<ProcurementHarnessInput>
  ): Promise<AgentOutput<ProcurementHarnessResult>>;
}

/**
 * 注意：
 * 当前文件只定义 Procurement Harness 协议，不实现真实采购逻辑。
 * 后续会从 V1 的采购专区迁移：
 * - Procurement.tsx
 * - Purchasing.tsx
 * - ProcurementPreview.tsx
 * - useProcurementDraft.ts
 * - useProcurementPatchPricingData.ts
 * - useProcurementPowerPricingData.ts
 * - procurement_pi_* / procurement_* 表结构
 */