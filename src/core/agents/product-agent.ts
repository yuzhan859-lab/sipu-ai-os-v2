/**
 * Product Agent 产品匹配 Agent
 *
 * 职责：
 * 根据询盘需求匹配最合适的产品，返回产品候选列表。
 *
 * 未来接入：
 * - V1 产品匹配逻辑
 * - 多条件产品搜索（分类 / 材料 / 规格）
 */

import type {
  AgentInput,
  AgentOutput,
} from "../objects/agent-contract.object";
import type { ProductObject } from "../objects/product.object";
import type { InquiryProductRequirement } from "../objects/inquiry.object";

export interface ProductAgentPayload {
  requirements: InquiryProductRequirement[];
  limit?: number;
}

export interface ProductAgentResult {
  matches: ProductObject[];
  confidence: number;
  explanation: string;
}

export type ProductAgentInput = AgentInput<ProductAgentPayload>;
export type ProductAgentOutput = AgentOutput<ProductAgentResult>;

export async function runProductAgent(
  _input: ProductAgentInput,
): Promise<ProductAgentOutput> {
  throw new Error("ProductAgent not implemented — migrate from V1 product matching");
}
