/**
 * Procurement Agent 采购 Agent
 *
 * 职责：
 * 根据采购需求，匹配供应商、比价、生成采购方案。
 *
 * 未来接入：
 * - V1 采购模块逻辑
 * - 供应商管理
 * - 采购比价
 */

import type {
  AgentInput,
  AgentOutput,
} from "../objects/agent-contract.object";
import type { ProductObject } from "../objects/product.object";

export interface ProcurementAgentPayload {
  product: ProductObject;
  quantity: number;
  expectedLeadTimeDays?: number;
}

export interface SupplierCandidate {
  supplierId: string;
  supplierName: string;
  price: number;
  currency: "USD" | "CNY";
  leadTimeDays?: number;
  moq?: number;
}

export interface ProcurementAgentResult {
  candidates: SupplierCandidate[];
  recommendedSupplierId?: string;
  totalCost: number;
  hasRisk: boolean;
  riskNotes?: string;
}

export type ProcurementAgentInput = AgentInput<ProcurementAgentPayload>;
export type ProcurementAgentOutput = AgentOutput<ProcurementAgentResult>;

export async function runProcurementAgent(
  _input: ProcurementAgentInput,
): Promise<ProcurementAgentOutput> {
  throw new Error("ProcurementAgent not implemented — migrate from V1 Procurement module");
}
