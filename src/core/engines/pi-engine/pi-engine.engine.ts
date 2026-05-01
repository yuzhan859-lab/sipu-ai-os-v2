/**
 * PI Engine PI引擎
 *
 * 职责：
 * 根据报价/采购数据、公司模板，生成 PI 草稿、预览、导出文件。
 *
 * 未来从 V1 迁移的能力：
 * - pi-template.ts PI 模板渲染
 * - pi-export.ts Excel / PDF 导出
 * - pi-item-utils.ts PI 条目工具
 * - usePIDraft.ts PI 草稿状态管理
 * - usePITemplate.ts PI 模板状态管理
 */

import type { ProductObject } from "../../objects/product.object";

export interface PIItemInput {
  product?: ProductObject;
  description: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  /** 产品图片 URL */
  imageUrl?: string;
}

export interface PIEngineInput {
  /** PI 类型 */
  piType: "SALES_PI" | "PROCUREMENT_PI";
  /** 客户/供应商名称 */
  partyName: string;
  /** 条目列表 */
  items: PIItemInput[];
  /** 币种 */
  currency: "USD" | "CNY";
  /** 运费 */
  freight?: number;
  /** 备注 */
  remarks?: string;
  /** 模板 ID */
  templateId?: string;
}

export interface PIEngineOutput {
  /** PI 编号 */
  piNumber: string;
  /** 条目 */
  items: PIItemInput[];
  /** 小计 */
  subtotal: number;
  /** 运费 */
  freight: number;
  /** 总金额 */
  totalAmount: number;
  /** 币种 */
  currency: "USD" | "CNY";
  /** 模板渲染后的 HTML */
  previewHtml?: string;
  /** 导出文件 URL */
  exportedFileUrl?: string;
}

/**
 * 生成 PI 编号
 * 当前为骨架函数，未来接入 V1 PI 模块
 */
export async function generatePINumber(): Promise<string> {
  throw new Error("generatePINumber not implemented — migrate from V1 PI module");
}

/**
 * 执行 PI 生成
 * 当前为骨架函数，未来接入 V1 PI 模块
 */
export async function runPIEngine(
  _input: PIEngineInput,
): Promise<PIEngineOutput> {
  throw new Error("PIEngine not implemented — migrate from V1 PI module");
}
