/**
 * Agent Contract Agent协作协议
 *
 * 作用：
 * 规定每个 AI Agent 的输入、输出、错误、上下文格式。
 *
 * 未来会服务于：
 * - Harness Engineering 编排层
 * - Sales Agent 销售Agent
 * - Inquiry Agent 询盘Agent
 * - Pricing Agent 算价Agent
 * - Procurement Agent 采购Agent
 * - Content Agent 内容Agent
 */

export type AgentName =
  | "INQUIRY_AGENT"
  | "PRODUCT_AGENT"
  | "PRICING_AGENT"
  | "PROCUREMENT_AGENT"
  | "PI_AGENT"
  | "SALES_AGENT"
  | "CONTENT_AGENT"
  | "KNOWLEDGE_AGENT"
  | "ASSET_AGENT"
  | "SUPPLIER_AGENT"
  | "QUOTE_AGENT"
  | "UPLOAD_AGENT"
  | "OTHER";

export type AgentTaskStatus =
  | "PENDING"
  | "RUNNING"
  | "SUCCESS"
  | "FAILED"
  | "NEEDS_HUMAN_REVIEW";

export type AgentRiskLevel =
  | "LOW"
  | "MEDIUM"
  | "HIGH"
  | "CRITICAL";

export interface AgentContext {
  /** 当前用户 ID */
  userId?: string;

  /** 当前客户 ID */
  customerId?: string;

  /** 当前询盘 ID */
  inquiryId?: string;

  /** 当前产品 ID */
  productId?: string;

  /** 当前报价 ID */
  quoteId?: string;

  /** 当前 PI ID */
  piId?: string;

  /** 当前语言 */
  language?: string;

  /** 当前平台，例如 Alibaba / WhatsApp / Email */
  platform?: string;
}

export interface AgentInput<TPayload = unknown> {
  /** 请求唯一 ID */
  requestId: string;

  /** 调用的 Agent 名称 */
  agent: AgentName;

  /** 任务名称，例如 parse_inquiry / generate_quote / create_sales_reply */
  task: string;

  /** 上下文 */
  context: AgentContext;

  /** 输入数据 */
  payload: TPayload;

  /** 创建时间 */
  createdAt: string;
}

export interface AgentOutput<TResult = unknown> {
  /** 请求唯一 ID */
  requestId: string;

  /** 执行状态 */
  status: AgentTaskStatus;

  /** 输出结果 */
  result?: TResult;

  /** 风险等级 */
  riskLevel?: AgentRiskLevel;

  /** 需要人工确认的原因 */
  humanReviewReason?: string;

  /** 错误信息 */
  error?: AgentError;

  /** 执行日志 */
  logs: AgentLog[];

  /** 完成时间 */
  completedAt: string;
}

export interface AgentError {
  /** 错误代码 */
  code: string;

  /** 错误说明 */
  message: string;

  /** 是否可重试 */
  retryable: boolean;
}

export interface AgentLog {
  /** 日志时间 */
  timestamp: string;

  /** 日志级别 */
  level: "INFO" | "WARN" | "ERROR";

  /** 日志内容 */
  message: string;
}

export interface AgentContract<TPayload = unknown, TResult = unknown> {
  /** 协议 ID */
  id: string;

  /** Agent 名称 */
  agent: AgentName;

  /** 支持的任务 */
  task: string;

  /** 输入示例 */
  inputExample: AgentInput<TPayload>;

  /** 输出示例 */
  outputExample: AgentOutput<TResult>;

  /** 是否启用 */
  isActive: boolean;

  /** 创建时间 */
  createdAt: string;

  /** 更新时间 */
  updatedAt: string;
}