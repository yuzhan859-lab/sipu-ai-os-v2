/**
 * Knowledge Engine 知识引擎
 *
 * 职责：
 * 负责知识的检索、匹配、推荐。根据上下文找出最相关的知识条目。
 *
 * 未来从 V1 迁移的能力：
 * - sales-chat 中的知识检索逻辑
 * - 成功案例库
 * - 客户异议库
 * - 行业术语库
 * - 相似度匹配 / 向量检索
 */

import type { KnowledgeObject } from "../../objects/knowledge.object";

export type KnowledgeSearchStrategy =
  | "EXACT_MATCH"
  | "TAG_MATCH"
  | "SIMILARITY"
  | "VECTOR_SEARCH";

export interface KnowledgeEngineInput {
  /** 搜索关键词 */
  query: string;
  /** 匹配策略 */
  strategy: KnowledgeSearchStrategy;
  /** 限制条数 */
  limit?: number;
  /** 过滤产品 ID */
  productId?: string;
  /** 过滤客户国家 */
  country?: string;
  /** 过滤客户类型 */
  buyerType?: string;
  /** 知识类型过滤 */
  typeFilter?: string[];
}

export interface KnowledgeEngineOutput {
  /** 匹配的知识条目 */
  matches: KnowledgeObject[];
  /** 总匹配数 */
  totalMatches: number;
  /** 匹配策略 */
  strategyUsed: KnowledgeSearchStrategy;
}

/**
 * 检索知识
 * 当前为骨架函数，未来接入 V1 知识检索逻辑
 */
export async function searchKnowledge(
  _input: KnowledgeEngineInput,
): Promise<KnowledgeEngineOutput> {
  throw new Error("KnowledgeEngine not implemented — migrate from V1 knowledge retrieval");
}

/**
 * 推荐相关知识
 * 当前为骨架函数，未来接入向量检索
 */
export async function recommendKnowledge(
  _knowledgeId: string,
  _limit?: number,
): Promise<KnowledgeObject[]> {
  throw new Error("recommendKnowledge not implemented — migrate from V1 knowledge retrieval");
}
