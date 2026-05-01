/**
 * Pricing Agent 算价 Agent
 *
 * 职责：
 * 根据产品和客户需求，调用 Pricing Engine 生成报价方案。
 *
 * 未来接入：
 * - V1 formulaEngine.ts 算价逻辑
 * - 实时材料价格查询
 * - 利润率策略
 */

import type {
  AgentInput,
  AgentOutput,
} from "../objects/agent-contract.object";
import type { ProductObject } from "../objects/product.object";
import type { InquiryProductRequirement } from "../objects/inquiry.object";

export interface PricingAgentPayload {
  product: ProductObject;
  requirement: InquiryProductRequirement;
  targetMarginPercent?: number;
  currency?: "USD" | "CNY";
}

export interface PricingAgentResult {
  unitPrice: number;
  totalPrice: number;
  currency: "USD" | "CNY";
  marginPercent: number;
  costBreakdown: Record<string, number>;
  hasRisk: boolean;
  riskNotes?: string;
}

export type PricingAgentInput = AgentInput<PricingAgentPayload>;
export type PricingAgentOutput = AgentOutput<PricingAgentResult>;

export async function runPricingAgent(
  _input: PricingAgentInput,
): Promise<PricingAgentOutput> {
  throw new Error("PricingAgent not implemented — migrate from V1 formulaEngine.ts");
}
