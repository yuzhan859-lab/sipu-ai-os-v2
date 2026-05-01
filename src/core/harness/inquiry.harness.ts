/**
 * Inquiry Harness 询盘编排器
 *
 * 作用：
 * 负责把“客户原始询盘”编排成一条完整 AI 工作流。
 *
 * 未来流程：
 * 1. Inquiry Agent 解析询盘
 * 2. Product Agent 匹配产品
 * 3. Pricing Agent 初步算价
 * 4. Sales Agent 生成回复策略
 * 5. PI Agent 可选生成 PI 草稿
 */

import type { InquiryObject } from "../objects/inquiry.object";
import type {
  AgentInput,
  AgentOutput,
} from "../objects/agent-contract.object";

export type InquiryHarnessStep =
  | "PARSE_INQUIRY"
  | "MATCH_PRODUCT"
  | "CHECK_MISSING_FIELDS"
  | "DETECT_RISK"
  | "GENERATE_SALES_REPLY"
  | "GENERATE_QUOTE"
  | "CREATE_PI_DRAFT";

export interface InquiryHarnessInput {
  /** 客户原始询盘 */
  rawMessage: string;

  /** 询盘来源，例如 Alibaba / WhatsApp / Email */
  source: string;

  /** 客户国家 */
  country?: string;

  /** 客户语言 */
  language?: string;

  /** 是否自动生成报价 */
  autoQuote?: boolean;

  /** 是否自动生成 PI 草稿 */
  autoCreatePI?: boolean;
}

export interface InquiryHarnessResult {
  /** 结构化询盘对象 */
  inquiry: InquiryObject;

  /** 已执行步骤 */
  executedSteps: InquiryHarnessStep[];

  /** Agent 执行结果 */
  agentOutputs: AgentOutput[];

  /** 是否需要人工审核 */
  needsHumanReview: boolean;

  /** 人工审核原因 */
  humanReviewReasons: string[];
}

export interface InquiryHarness {
  /** Harness 名称 */
  name: "INQUIRY_HARNESS";

  /** 执行询盘编排 */
  run(input: AgentInput<InquiryHarnessInput>): Promise<AgentOutput<InquiryHarnessResult>>;
}

/**
 * 注意：
 * 当前文件只定义 Harness 协议，不实现真实 AI 调用。
 * 后续我们会把 V1 的 parse-inquiry、ai-chat、sales-chat 逻辑逐步迁移进来。
 */