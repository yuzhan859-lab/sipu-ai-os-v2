/**
 * Supplier Agent 供应商 Agent
 *
 * 职责：
 * - 供应商匹配
 * - 供应商产品范围识别
 * - 供应商质量等级判断
 * - 供应商交期与价格辅助判断
 *
 * 未来接入：
 * - V1 suppliers 表查询逻辑
 * - 供应商画像分析
 */

import type {
  AgentInput,
  AgentOutput,
} from "../objects/agent-contract.object";
import type { SupplierObject, QualityLevel } from "../objects/supplier.object";

export interface SupplierAgentPayload {
  /** 查询关键词 */
  query: string;

  /** 产品类别过滤 */
  productCategory?: string;

  /** 目标国家 */
  targetCountry?: string;

  /** 最低质量等级 */
  minQualityLevel?: QualityLevel;

  /** 返回上限 */
  limit?: number;
}

export interface SupplierMatchResult {
  /** 匹配的供应商 */
  supplier: SupplierObject;

  /** 匹配分数 0-1 */
  matchScore: number;

  /** 匹配原因 */
  matchReason: string;
}

export interface SupplierAgentResult {
  matches: SupplierMatchResult[];
  totalMatches: number;
}

export type SupplierAgentInput = AgentInput<SupplierAgentPayload>;
export type SupplierAgentOutput = AgentOutput<SupplierAgentResult>;

export async function runSupplierAgent(
  _input: SupplierAgentInput,
): Promise<SupplierAgentOutput> {
  throw new Error("SupplierAgent not implemented — migrate from V1 supplier matching");
}
