/**
 * Product Harness 产品管理编排器
 *
 * 作用：
 * 负责把上传数据、解析结果、产品对象、供应商匹配、资产绑定
 * 编排成标准的产品入库流程。
 *
 * 未来流程：
 * 1. 读取上传数据
 * 2. 解析产品字段
 * 3. 创建 Product Object
 * 4. 匹配 Supplier Object
 * 5. 绑定 Asset Object
 * 6. 生成产品卖点
 * 7. 输出产品入库结果
 */

import type {
  AgentInput,
  AgentOutput,
} from "../objects/agent-contract.object";
import type { ProductObject } from "../objects/product.object";

export type ProductHarnessStep =
  | "LOAD_UPLOAD_DATA"
  | "PARSE_PRODUCT_FIELDS"
  | "CREATE_PRODUCT_OBJECT"
  | "MATCH_SUPPLIER"
  | "BIND_ASSET"
  | "GENERATE_SELLING_POINTS"
  | "OUTPUT_RESULT";

export interface ProductHarnessInput {
  /** 上传数据 ID */
  uploadId: string;

  /** 可选 — 指定批量处理时的行范围 */
  rowRange?: {
    start: number;
    end: number;
  };
}

export interface ProductHarnessResult {
  /** 创建的产品列表 */
  products: ProductObject[];

  /** 匹配的供应商 ID 列表 */
  matchedSupplierIds: string[];

  /** 绑定的资产 ID 列表 */
  boundAssetIds: string[];

  /** 成功入库数 */
  successCount: number;

  /** 失败数 */
  failedCount: number;

  /** 错误信息 */
  errors: string[];

  /** 已执行步骤 */
  executedSteps: ProductHarnessStep[];
}

export interface ProductHarness {
  /** Harness 名称 */
  name: "PRODUCT_HARNESS";

  /** 执行产品入库编排 */
  run(input: AgentInput<ProductHarnessInput>): Promise<AgentOutput<ProductHarnessResult>>;
}

/**
 * 注意：
 * 当前文件只定义 Product Harness 协议，不实现真实产品入库。
 * 后续把 V1 的 DataUpload.tsx、Products.tsx 等模块迁移进来。
 */
