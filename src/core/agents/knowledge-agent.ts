/**
 * Knowledge Agent 知识检索 Agent
 *
 * 职责：
 * 根据上下文检索最相关的知识条目，为销售和内容生成提供知识支持。
 *
 * 未来接入：
 * - V1 知识检索
 * - 向量检索
 * - 知识推荐
 */

import type {
  AgentInput,
  AgentOutput,
} from "../objects/agent-contract.object";
import type { KnowledgeObject } from "../objects/knowledge.object";

export interface KnowledgeAgentPayload {
  query: string;
  productId?: string;
  country?: string;
  buyerType?: string;
  typeFilter?: string[];
  limit?: number;
}

export interface KnowledgeAgentResult {
  matches: KnowledgeObject[];
  totalMatches: number;
}

export type KnowledgeAgentInput = AgentInput<KnowledgeAgentPayload>;
export type KnowledgeAgentOutput = AgentOutput<KnowledgeAgentResult>;

export async function runKnowledgeAgent(
  _input: KnowledgeAgentInput,
): Promise<KnowledgeAgentOutput> {
  throw new Error("KnowledgeAgent not implemented — migrate from V1 knowledge retrieval");
}
