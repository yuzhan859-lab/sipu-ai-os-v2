/**
 * Prompt Object 提示词对象
 *
 * 作用：
 * 把 V1 里写死在代码中的 Prompt，升级成可管理、可版本化、可被不同 Agent 调用的系统资产。
 *
 * 未来会服务于：
 * - Sales Agent 销售Agent
 * - Inquiry Harness 询盘编排
 * - Content Factory 内容工厂
 * - Pricing / PI / Procurement 等业务引擎
 */

export type PromptType =
  | "SYSTEM"
  | "TASK"
  | "TOOL"
  | "REVIEW"
  | "CONTENT_GENERATION"
  | "SALES_REPLY"
  | "INQUIRY_PARSE"
  | "OTHER";

export type PromptStatus =
  | "DRAFT"
  | "ACTIVE"
  | "ARCHIVED";

export type PromptTargetAgent =
  | "SALES_AGENT"
  | "INQUIRY_AGENT"
  | "CONTENT_AGENT"
  | "PRICING_AGENT"
  | "PROCUREMENT_AGENT"
  | "PI_AGENT"
  | "KNOWLEDGE_AGENT"
  | "SUPPLIER_AGENT"
  | "QUOTE_AGENT"
  | "UPLOAD_AGENT"
  | "OTHER";

export interface PromptVariable {
  /** 变量名，例如 PRODUCT_NAME */
  name: string;

  /** 中文说明 */
  description: string;

  /** 是否必填 */
  required: boolean;

  /** 默认值 */
  defaultValue?: string;
}

export interface PromptVersion {
  /** 版本号，例如 v1.0.0 */
  version: string;

  /** 提示词正文 */
  content: string;

  /** 修改说明 */
  changeLog?: string;

  /** 创建时间 */
  createdAt: string;
}

export interface PromptObject {
  /** 提示词唯一 ID */
  id: string;

  /** 提示词名称 */
  name: string;

  /** 提示词类型 */
  type: PromptType;

  /** 目标 Agent */
  targetAgent: PromptTargetAgent;

  /** 当前状态 */
  status: PromptStatus;

  /** 当前启用版本 */
  activeVersion: string;

  /** 所有版本 */
  versions: PromptVersion[];

  /** 可替换变量 */
  variables: PromptVariable[];

  /** 适用场景，例如 Alibaba报价 / WhatsApp跟进 / 国际站详情页 */
  useCases: string[];

  /** 适用语言，例如 en / zh / es / ar / ru */
  languages: string[];

  /** 是否允许模型自动优化 */
  allowAutoImprove: boolean;

  /** 创建时间 */
  createdAt: string;

  /** 更新时间 */
  updatedAt: string;
}