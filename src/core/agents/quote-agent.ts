/**
 * Quote Agent 智能报价 Agent
 *
 * 职责：
 * - 把询盘、产品、供应商、算价结果组合成 Quote Object
 * - 生成报价建议
 * - 生成报价状态
 *
 * 未来接入：
 * - V1 Quoting.tsx 报价生成逻辑
 * - V1 ai-chat/index.ts AI 报价聊天逻辑
 * - V1 create_quote 数据库函数
 */

import type {
  AgentInput,
  AgentOutput,
} from "../objects/agent-contract.object";
import type { QuoteObject, QuoteStatus } from "../objects/quote.object";
import type { InquiryObject } from "../objects/inquiry.object";
import type { ProductObject } from "../objects/product.object";
import type { SupplierMatchResult } from "./supplier-agent";

export interface QuoteAgentPayload {
  /** 询盘对象 */
  inquiry: InquiryObject;

  /** 匹配的产品列表 */
  matchedProducts: ProductObject[];

  /** 匹配的供应商结果 */
  matchedSuppliers: SupplierMatchResult[];

  /** 算价结果 */
  pricingResult: Record<string, unknown>;

  /** 目标币种 */
  currency: "USD" | "CNY";

  /** 目标利润率 */
  targetMarginPercent?: number;
}

export interface QuoteAgentResult {
  /** 生成的报价对象 */
  quote: QuoteObject;

  /** 报价建议 */
  suggestions: string[];

  /** 报价状态建议 */
  suggestedStatus: QuoteStatus;

  /** 是否需要人工审核 */
  needsHumanReview: boolean;

  /** 人工审核原因 */
  humanReviewReason?: string;
}

export type QuoteAgentInput = AgentInput<QuoteAgentPayload>;
export type QuoteAgentOutput = AgentOutput<QuoteAgentResult>;

export async function runQuoteAgent(
  _input: QuoteAgentInput,
): Promise<QuoteAgentOutput> {
  throw new Error("QuoteAgent not implemented — migrate from V1 Quoting.tsx and ai-chat");
}
