/**
 * Content Agent 内容生成 Agent
 *
 * 职责：
 * 根据产品、资产、知识数据，生成多平台营销内容。
 *
 * 未来接入：
 * - V1 ai-chat 内容生成
 * - 多平台适配
 * - SEO 优化
 */

import type {
  AgentInput,
  AgentOutput,
} from "../objects/agent-contract.object";
import type { ProductObject } from "../objects/product.object";
import type { AssetObject } from "../objects/asset.object";
import type { KnowledgeObject } from "../objects/knowledge.object";

export type ContentPlatform =
  | "ALIBABA"
  | "WEBSITE"
  | "LINKEDIN"
  | "YOUTUBE"
  | "TIKTOK"
  | "WHATSAPP"
  | "EMAIL";

export type ContentFormat =
  | "PRODUCT_TITLE"
  | "PRODUCT_DESCRIPTION"
  | "DETAIL_PAGE"
  | "BANNER_COPY"
  | "VIDEO_SCRIPT"
  | "SOCIAL_POST"
  | "SALES_REPLY"
  | "FAQ";

export interface ContentAgentPayload {
  product: ProductObject;
  platform: ContentPlatform;
  format: ContentFormat;
  language: string;
  assets?: AssetObject[];
  knowledge?: KnowledgeObject[];
  keywords?: string[];
  tone?: string;
}

export interface ContentAgentResult {
  content: string;
  title?: string;
  seoKeywords?: string[];
  suggestedAssetIds?: string[];
}

export type ContentAgentInput = AgentInput<ContentAgentPayload>;
export type ContentAgentOutput = AgentOutput<ContentAgentResult>;

export async function runContentAgent(
  _input: ContentAgentInput,
): Promise<ContentAgentOutput> {
  throw new Error("ContentAgent not implemented — migrate from V1 ai-chat");
}
