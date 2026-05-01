/**
 * Inquiry Agent 询盘解析 Agent
 *
 * 职责：
 * 解析客户原始询盘文本，提取产品需求、客户画像、意图、风险。
 *
 * 未来接入：
 * - V1 parse-inquiry 解析逻辑
 * - 多语言询盘解析
 * - 缺失字段自动追问
 */

import type {
  AgentInput,
  AgentOutput,
} from "../objects/agent-contract.object";
import type { InquiryObject } from "../objects/inquiry.object";

export interface InquiryAgentPayload {
  rawMessage: string;
  source: string;
  country?: string;
  language?: string;
}

export interface InquiryAgentResult {
  inquiry: InquiryObject;
  missingFields: string[];
  recommendations: string[];
}

export type InquiryAgentInput = AgentInput<InquiryAgentPayload>;
export type InquiryAgentOutput = AgentOutput<InquiryAgentResult>;

export async function runInquiryAgent(
  _input: InquiryAgentInput,
): Promise<InquiryAgentOutput> {
  throw new Error("InquiryAgent not implemented — migrate from V1 parse-inquiry");
}
