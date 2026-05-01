/**
 * Content Harness 内容编排器
 *
 * 作用：
 * 负责把“产品对象 + 资产对象 + 提示词对象 + 知识对象”
 * 编排成多平台可用的外贸内容。
 *
 * 未来流程：
 * 1. Product Agent 读取产品对象
 * 2. Asset Agent 匹配图片/视频/测试报告
 * 3. Knowledge Agent 调用卖点/案例/FAQ
 * 4. Content Agent 生成平台内容
 * 5. Human Review 人工审核后输出
 */

import type { ProductObject } from "../objects/product.object";
import type { AssetObject } from "../objects/asset.object";
import type { KnowledgeObject } from "../objects/knowledge.object";
import type {
  AgentInput,
  AgentOutput,
} from "../objects/agent-contract.object";

export type ContentPlatform =
  | "ALIBABA"
  | "WEBSITE"
  | "LINKEDIN"
  | "YOUTUBE"
  | "TIKTOK"
  | "WHATSAPP"
  | "EMAIL"
  | "OTHER";

export type ContentOutputType =
  | "PRODUCT_TITLE"
  | "PRODUCT_DESCRIPTION"
  | "DETAIL_PAGE"
  | "BANNER_COPY"
  | "MAIN_IMAGE_PROMPT"
  | "VIDEO_SCRIPT"
  | "SOCIAL_POST"
  | "SALES_REPLY"
  | "FAQ"
  | "OTHER";

export type ContentHarnessStep =
  | "LOAD_PRODUCT"
  | "MATCH_ASSETS"
  | "LOAD_KNOWLEDGE"
  | "GENERATE_CONTENT"
  | "CHECK_QUALITY"
  | "HUMAN_REVIEW";

export interface ContentHarnessInput {
  /** 产品 ID */
  productId: string;

  /** 目标平台 */
  platform: ContentPlatform;

  /** 输出类型 */
  outputType: ContentOutputType;

  /** 目标语言，例如 en / zh / es / ar / ru */
  language: string;

  /** 目标客户类型，例如 wholesaler / contractor / installer */
  buyerType?: string;

  /** 目标国家 */
  country?: string;

  /** 是否需要人工审核 */
  requireHumanReview?: boolean;
}

export interface ContentHarnessResult {
  /** 产品对象 */
  product: ProductObject;

  /** 匹配到的资产 */
  assets: AssetObject[];

  /** 匹配到的知识 */
  knowledge: KnowledgeObject[];

  /** 生成内容 */
  content: string;

  /** 已执行步骤 */
  executedSteps: ContentHarnessStep[];

  /** 是否需要人工审核 */
  needsHumanReview: boolean;

  /** 人工审核原因 */
  humanReviewReasons: string[];
}

export interface ContentHarness {
  /** Harness 名称 */
  name: "CONTENT_HARNESS";

  /** 执行内容编排 */
  run(input: AgentInput<ContentHarnessInput>): Promise<AgentOutput<ContentHarnessResult>>;
}

/**
 * 注意：
 * 当前文件只定义 Content Harness 协议，不实现真实 AI 调用。
 * 后续我们会把 V1 的素材库、AI 图片、销售知识库、Prompt 逻辑逐步迁移进来。
 */