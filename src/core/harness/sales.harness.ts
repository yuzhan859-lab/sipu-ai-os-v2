/**
 * Sales Harness 销售编排器
 *
 * 作用：
 * 负责把“客户问题 + 产品对象 + 知识对象 + 提示词对象”
 * 编排成可直接用于外贸沟通的销售回复。
 *
 * 未来流程：
 * 1. 识别客户意图
 * 2. 匹配产品和场景
 * 3. 检索成功案例/异议处理知识
 * 4. 生成销售回复
 * 5. 判断是否需要人工审核
 */

import type { InquiryObject } from "../objects/inquiry.object";
import type { ProductObject } from "../objects/product.object";
import type { KnowledgeObject } from "../objects/knowledge.object";
import type {
  AgentInput,
  AgentOutput,
} from "../objects/agent-contract.object";

export type SalesScenario =
  | "FIRST_REPLY"
  | "PRICE_NEGOTIATION"
  | "QUALITY_OBJECTION"
  | "FOLLOW_UP"
  | "PAYMENT_DISCUSSION"
  | "SAMPLE_CONFIRMATION"
  | "TECHNICAL_EXPLANATION"
  | "OTHER";

export type SalesHarnessStep =
  | "DETECT_INTENT"
  | "LOAD_INQUIRY"
  | "MATCH_PRODUCT"
  | "LOAD_KNOWLEDGE"
  | "GENERATE_REPLY"
  | "CHECK_RISK"
  | "HUMAN_REVIEW";

export interface SalesHarnessInput {
  /** 客户原始消息 */
  customerMessage: string;

  /** 关联询盘 ID */
  inquiryId?: string;

  /** 关联产品 ID */
  productId?: string;

  /** 销售场景 */
  scenario: SalesScenario;

  /** 目标语言，例如 en / zh / es / ar / ru */
  language: string;

  /** 客户国家 */
  country?: string;

  /** 客户类型，例如 wholesaler / contractor / installer */
  buyerType?: string;
}

export interface SalesHarnessResult {
  /** 询盘对象 */
  inquiry?: InquiryObject;

  /** 产品对象 */
  product?: ProductObject;

  /** 匹配到的知识 */
  knowledge: KnowledgeObject[];

  /** 生成的销售回复 */
  reply: string;

  /** 推荐跟进动作 */
  nextActions: string[];

  /** 已执行步骤 */
  executedSteps: SalesHarnessStep[];

  /** 是否需要人工审核 */
  needsHumanReview: boolean;

  /** 人工审核原因 */
  humanReviewReasons: string[];
}

export interface SalesHarness {
  /** Harness 名称 */
  name: "SALES_HARNESS";

  /** 执行销售编排 */
  run(input: AgentInput<SalesHarnessInput>): Promise<AgentOutput<SalesHarnessResult>>;
}

/**
 * 注意：
 * 当前文件只定义 Sales Harness 协议，不实现真实 AI 调用。
 * 后续会把 V1 的 sales-chat/index.ts 拆分迁移到这里：
 * - SalesAgent
 * - IntentRouter
 * - RetrievalService
 * - PromptService
 */