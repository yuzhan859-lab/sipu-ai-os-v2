/**
 * PI Agent PI 生成 Agent
 *
 * 职责：
 * 根据报价结果和客户信息，生成 PI 草稿。
 *
 * 未来接入：
 * - V1 PI 模板渲染
 * - PI 编号生成
 * - Excel / PDF 导出
 */

import type {
  AgentInput,
  AgentOutput,
} from "../objects/agent-contract.object";

export interface PIAgentPayload {
  piType: "SALES_PI" | "PROCUREMENT_PI";
  partyName: string;
  items: Array<{
    description: string;
    quantity: number;
    unit: string;
    unitPrice: number;
  }>;
  currency: "USD" | "CNY";
  freight?: number;
  remarks?: string;
}

export interface PIAgentResult {
  piNumber: string;
  items: PIAgentPayload["items"];
  subtotal: number;
  totalAmount: number;
  currency: "USD" | "CNY";
  previewHtml?: string;
  exportUrl?: string;
}

export type PIAgentInput = AgentInput<PIAgentPayload>;
export type PIAgentOutput = AgentOutput<PIAgentResult>;

export async function runPIAgent(
  _input: PIAgentInput,
): Promise<PIAgentOutput> {
  throw new Error("PIAgent not implemented — migrate from V1 PI module");
}
