/**
 * PI Harness PI编排器
 *
 * 作用：
 * 负责把“报价结果 + 产品明细 + 客户信息 + 公司模板”
 * 编排成 PI 草稿、PI 预览、PI 导出文件。
 *
 * 未来流程：
 * 1. 读取报价/采购数据
 * 2. 读取 PI 模板
 * 3. 生成 PI 编号
 * 4. 组装 PI 条目
 * 5. 生成预览
 * 6. 导出 Excel / PDF
 */

import type { ProductObject } from "../objects/product.object";
import type {
  AgentInput,
  AgentOutput,
} from "../objects/agent-contract.object";

export type PIHarnessStep =
  | "LOAD_BUSINESS_DATA"
  | "LOAD_PI_TEMPLATE"
  | "GENERATE_PI_NUMBER"
  | "BUILD_PI_ITEMS"
  | "CALCULATE_TOTALS"
  | "GENERATE_PREVIEW"
  | "EXPORT_EXCEL"
  | "EXPORT_PDF"
  | "HUMAN_REVIEW";

export type PIType =
  | "SALES_PI"
  | "PROCUREMENT_PI";

export interface PIHarnessInput {
  /** PI 类型：销售 PI 或采购 PI */
  piType: PIType;

  /** 客户或供应商名称 */
  partyName: string;

  /** 关联询盘 ID */
  inquiryId?: string;

  /** 关联报价 ID */
  quoteId?: string;

  /** 关联采购单 ID */
  procurementId?: string;

  /** 模板 ID */
  templateId?: string;

  /** 是否导出 Excel */
  exportExcel?: boolean;

  /** 是否导出 PDF */
  exportPdf?: boolean;
}

export interface PIItem {
  /** 产品 ID */
  productId?: string;

  /** 产品对象 */
  product?: ProductObject;

  /** 产品描述 */
  description: string;

  /** 数量 */
  quantity: number;

  /** 单位 */
  unit: string;

  /** 单价 */
  unitPrice: number;

  /** 总价 */
  totalPrice: number;

  /** 产品图片资产 ID */
  imageAssetId?: string;
}

export interface PIHarnessResult {
  /** PI 编号 */
  piNumber: string;

  /** PI 类型 */
  piType: PIType;

  /** 客户或供应商名称 */
  partyName: string;

  /** PI 条目 */
  items: PIItem[];

  /** 小计 */
  subtotal: number;

  /** 运费 */
  freight?: number;

  /** 总金额 */
  totalAmount: number;

  /** 币种 */
  currency: "USD" | "CNY";

  /** Excel 文件地址 */
  excelUrl?: string;

  /** PDF 文件地址 */
  pdfUrl?: string;

  /** 已执行步骤 */
  executedSteps: PIHarnessStep[];

  /** 是否需要人工审核 */
  needsHumanReview: boolean;

  /** 人工审核原因 */
  humanReviewReasons: string[];
}

export interface PIHarness {
  /** Harness 名称 */
  name: "PI_HARNESS";

  /** 执行 PI 编排 */
  run(input: AgentInput<PIHarnessInput>): Promise<AgentOutput<PIHarnessResult>>;
}

/**
 * 注意：
 * 当前文件只定义 PI Harness 协议，不实现真实导出。
 * 后续会从 V1 迁移：
 * - pi-template.ts
 * - pi-export.ts
 * - pi-item-utils.ts
 * - usePIDraft.ts
 * - usePITemplate.ts
 * - useProcurementDraft.ts
 */