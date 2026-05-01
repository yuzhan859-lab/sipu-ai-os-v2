/**
 * Content Engine 内容引擎
 *
 * 职责：
 * 根据产品对象、资产、知识，生成多平台外贸营销内容。
 *
 * 未来从 V1 迁移的能力：
 * - ai-chat 中的内容生成逻辑
 * - 多平台内容适配（Alibaba / Website / LinkedIn / YouTube / TikTok）
 * - SEO 关键词优化
 * - 多语言翻译
 */

import type { ProductObject } from "../../objects/product.object";
import type { AssetObject } from "../../objects/asset.object";
import type { KnowledgeObject } from "../../objects/knowledge.object";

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

export interface ContentEngineInput {
  product: ProductObject;
  platform: ContentPlatform;
  format: ContentFormat;
  language: string;
  assets?: AssetObject[];
  knowledge?: KnowledgeObject[];
  /** 关键词 */
  keywords?: string[];
  /** 目标客户类型 */
  buyerType?: string;
  /** 目标国家 */
  country?: string;
  /** 语气，例如 professional / friendly / urgent */
  tone?: string;
}

export interface ContentEngineOutput {
  /** 生成内容 */
  content: string;
  /** 内容标题 */
  title?: string;
  /** SEO 关键词 */
  seoKeywords?: string[];
  /** 建议配图资产 ID */
  suggestedAssetIds?: string[];
}

/**
 * 生成平台内容
 * 当前为骨架函数，未来接入 V1 ai-chat 内容生成逻辑
 */
export async function runContentEngine(
  _input: ContentEngineInput,
): Promise<ContentEngineOutput> {
  throw new Error("ContentEngine not implemented — migrate from V1 ai-chat content generation");
}
