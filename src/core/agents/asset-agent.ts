/**
 * Asset Agent 资产匹配 Agent
 *
 * 职责：
 * 根据产品和使用场景，匹配最合适的图片、视频、文档等资产。
 *
 * 未来接入：
 * - V1 素材库检索
 * - 多平台资产适配
 * - 资产质量评分
 */

import type {
  AgentInput,
  AgentOutput,
} from "../objects/agent-contract.object";
import type { AssetObject } from "../objects/asset.object";

export interface AssetAgentPayload {
  productId?: string;
  assetType?: string[];
  purpose?: string[];
  platform?: string;
  scenarios?: string[];
  limit?: number;
}

export interface AssetAgentResult {
  assets: AssetObject[];
  totalMatches: number;
}

export type AssetAgentInput = AgentInput<AssetAgentPayload>;
export type AssetAgentOutput = AgentOutput<AssetAgentResult>;

export async function runAssetAgent(
  _input: AssetAgentInput,
): Promise<AssetAgentOutput> {
  throw new Error("AssetAgent not implemented — migrate from V1 asset library");
}
