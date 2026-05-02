/**
 * Quote Harness 智能报价编排器
 *
 * 作用：
 * 负责把客户询盘、产品匹配、供应商匹配、算价、销售回复
 * 编排成标准报价流程。
 *
 * 未来流程：
 * 1. 读取客户询盘
 * 2. 调用 Inquiry Agent 解析需求
 * 3. 调用 Product Agent 匹配产品
 * 4. 调用 Supplier Agent 匹配供应商
 * 5. 调用 Pricing Agent 算价
 * 6. 调用 Sales Agent 生成报价回复
 * 7. 调用 PI Agent 可选生成 PI 草稿
 */

import type {
  AgentInput,
  AgentOutput,
} from "../objects/agent-contract.object";
import type { QuoteObject } from "../objects/quote.object";
import type { InquiryObject } from "../objects/inquiry.object";
import type { ProductObject } from "../objects/product.object";

export type QuoteHarnessStep =
  | "LOAD_INQUIRY"
  | "PARSE_INQUIRY"
  | "MATCH_PRODUCT"
  | "MATCH_SUPPLIER"
  | "CALCULATE_PRICING"
  | "GENERATE_SALES_REPLY"
  | "CREATE_PI_DRAFT"
  | "OUTPUT_QUOTE";

export interface QuoteHarnessInput {
  /** 询盘 ID */
  inquiryId: string;

  /** 可选 — 报价币种 */
  currency?: "USD" | "CNY";

  /** 可选 — 目标利润率 */
  targetMarginPercent?: number;
}

export interface QuoteHarnessResult {
  /** 生成的报价对象 */
  quote: QuoteObject;

  /** 解析后的询盘对象 */
  inquiry: InquiryObject;

  /** 匹配的产品列表 */
  matchedProducts: ProductObject[];

  /** 匹配的供应商 ID 列表 */
  matchedSupplierIds: string[];

  /** 报价回复内容 */
  salesReply: string;

  /** 是否生成了 PI 草稿 */
  piDraftCreated: boolean;

  /** PI 草稿 ID */
  piDraftId?: string;

  /** 已执行步骤 */
  executedSteps: QuoteHarnessStep[];

  /** 是否需要人工审核 */
  needsHumanReview: boolean;

  /** 人工审核原因 */
  humanReviewReasons: string[];
}

export interface QuoteHarness {
  /** Harness 名称 */
  name: "QUOTE_HARNESS";

  /** 执行智能报价编排 */
  run(input: AgentInput<QuoteHarnessInput>): Promise<AgentOutput<QuoteHarnessResult>>;
}

/**
 * 注意：
 * 当前文件只定义 Quote Harness 协议，不实现真实报价。
 * 后续把 V1 的 Quoting.tsx、ai-chat/index.ts、create_quote 等迁移进来。
 */
