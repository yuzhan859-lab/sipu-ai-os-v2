/**
 * Sales Agent 销售 Agent
 *
 * 职责：
 * 根据客户问题和上下文，生成销售回复、推荐跟进动作。
 *
 * 未来接入：
 * - V1 sales-chat 销售话术
 * - 意图路由
 * - 知识检索
 * - Prompt 模板
 */

import type {
  AgentInput,
  AgentOutput,
} from "../objects/agent-contract.object";
import type { InquiryObject } from "../objects/inquiry.object";
import type { ProductObject } from "../objects/product.object";
import type { KnowledgeObject } from "../objects/knowledge.object";

export type SalesScenario =
  | "FIRST_REPLY"
  | "PRICE_NEGOTIATION"
  | "QUALITY_OBJECTION"
  | "FOLLOW_UP"
  | "PAYMENT_DISCUSSION"
  | "SAMPLE_CONFIRMATION"
  | "TECHNICAL_EXPLANATION";

export interface SalesAgentPayload {
  customerMessage: string;
  scenario: SalesScenario;
  inquiry?: InquiryObject;
  product?: ProductObject;
  knowledge?: KnowledgeObject[];
  language: string;
  country?: string;
  buyerType?: string;
}

export interface SalesAgentResult {
  reply: string;
  nextActions: string[];
  needsHumanReview: boolean;
  humanReviewReason?: string;
}

export type SalesAgentInput = AgentInput<SalesAgentPayload>;
export type SalesAgentOutput = AgentOutput<SalesAgentResult>;

export async function runSalesAgent(
  _input: SalesAgentInput,
): Promise<SalesAgentOutput> {
  throw new Error("SalesAgent not implemented — migrate from V1 sales-chat");
}
