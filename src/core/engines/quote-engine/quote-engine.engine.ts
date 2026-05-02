/**
 * Quote Engine 报价引擎
 *
 * 职责：
 * 处理报价计算、报价编号生成、报价单组装等纯计算逻辑。
 *
 * 未来从 V1 迁移的能力：
 * - Quoting.tsx 报价页面逻辑
 * - ai-chat/index.ts AI 报价聊天功能
 * - quotes 表操作
 * - 五级产品搜索匹配
 * - create_quote 数据库函数
 */

import type { QuoteObject, QuoteProductItem } from "../../objects/quote.object";

export interface QuoteEngineInput {
  /** 产品行明细 */
  productItems: QuoteProductItem[];

  /** 运费 */
  freight: number;

  /** 目标利润率 % */
  targetMarginPercent?: number;

  /** 币种 */
  currency: "USD" | "CNY";
}

export interface QuoteEngineOutput {
  /** 报价对象 */
  quote: Omit<QuoteObject, "id" | "createdAt" | "updatedAt">;

  /** 小计 */
  subtotal: number;

  /** 总金额 */
  totalAmount: number;

  /** 利润率 % */
  marginPercent: number;
}

/**
 * 生成报价编号
 */
export function generateQuoteNumber(): string {
  throw new Error("Quote number generation not implemented — migrate from V1 Quoting.tsx");
}

/**
 * 执行报价计算
 */
export async function runQuoteEngine(
  _input: QuoteEngineInput,
): Promise<QuoteEngineOutput> {
  throw new Error("QuoteEngine not implemented — migrate from V1 Quoting.tsx and create_quote");
}

/**
 * 计算报价合计
 */
export function calculateQuoteTotal(
  _items: QuoteProductItem[],
  _freight: number,
): { subtotal: number; totalAmount: number } {
  throw new Error("Quote total calculation not implemented — migrate from V1 pricing logic");
}
