/**
 * Supplier Engine 供应商引擎
 *
 * 职责：
 * 处理供应商数据的匹配、筛选、评估等纯计算逻辑。
 *
 * 未来从 V1 迁移的能力：
 * - Suppliers.tsx 供应商管理列表
 * - SupplierEditDialog.tsx 供应商编辑对话框
 * - suppliers 表操作
 * - 供应商匹配和评分逻辑
 */

import type { SupplierObject, QualityLevel } from "../../objects/supplier.object";

export interface SupplierEngineInput {
  /** 查询关键词 */
  query: string;

  /** 产品类别过滤 */
  productCategory?: string;

  /** 目标国家 */
  targetCountry?: string;

  /** 最低质量等级 */
  minQualityLevel?: QualityLevel;

  /** 返回上限 */
  limit?: number;
}

export interface SupplierScoredResult {
  supplier: SupplierObject;
  score: number;
}

export interface SupplierEngineOutput {
  results: SupplierScoredResult[];
  totalMatches: number;
}

/**
 * 搜索匹配供应商
 */
export async function searchSuppliers(
  _input: SupplierEngineInput,
): Promise<SupplierEngineOutput> {
  throw new Error("SupplierEngine not implemented — migrate from V1 Suppliers.tsx");
}

/**
 * 计算供应商评分
 */
export function calculateSupplierScore(
  _supplier: SupplierObject,
): number {
  throw new Error("Supplier scoring not implemented — migrate from V1 supplier logic");
}
