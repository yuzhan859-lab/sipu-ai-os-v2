/**
 * Product Engine 产品引擎
 *
 * 职责：
 * 处理产品数据的入库、校验、分类、转换等纯计算逻辑。
 *
 * 未来从 V1 迁移的能力：
 * - Products.tsx 产品管理列表
 * - ProductEditDialog.tsx 产品编辑对话框
 * - ProductImage.tsx 产品图片管理
 * - products 表操作
 * - 产品分类转换逻辑
 */

import type { ProductObject } from "../../objects/product.object";

export interface ProductEngineInput {
  /** 产品原始数据列表（从上传解析得到） */
  rawProducts: Array<Record<string, unknown>>;

  /** 是否启用数据校验 */
  validate?: boolean;
}

export interface ProductValidationError {
  /** 行号 */
  row: number;

  /** 字段名 */
  field: string;

  /** 错误信息 */
  message: string;
}

export interface ProductEngineOutput {
  /** 校验通过的产品 */
  validProducts: ProductObject[];

  /** 校验错误 */
  validationErrors: ProductValidationError[];

  /** 成功处理数 */
  processedCount: number;

  /** 失败数 */
  failedCount: number;
}

/**
 * 校验并转换原始产品数据
 */
export async function validateAndConvertProducts(
  _input: ProductEngineInput,
): Promise<ProductEngineOutput> {
  throw new Error("ProductEngine not implemented — migrate from V1 Products.tsx");
}

/**
 * 批量生成 SKU
 */
export async function generateSkus(
  _products: ProductObject[],
): Promise<string[]> {
  throw new Error("SKU generation not implemented — migrate from V1 product logic");
}
