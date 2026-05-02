/**
 * Upload Harness 上传编排器
 *
 * 作用：
 * 负责把 Excel/CSV/图片/文档 的上传、解析、入库
 * 编排成标准的上传处理流程。
 *
 * 未来流程：
 * 1. 接收 Excel/CSV/图片/文档
 * 2. 判断上传类型
 * 3. 解析文件
 * 4. 生成 Product Object / Asset Object / Knowledge Object
 * 5. 输出解析报告
 */

import type {
  AgentInput,
  AgentOutput,
} from "../objects/agent-contract.object";
import type { UploadObject } from "../objects/upload.object";

export type UploadHarnessStep =
  | "RECEIVE_FILE"
  | "DETECT_UPLOAD_TYPE"
  | "PARSE_FILE"
  | "GENERATE_PRODUCTS"
  | "GENERATE_ASSETS"
  | "GENERATE_KNOWLEDGE"
  | "OUTPUT_REPORT";

export type UploadHarnessParseTarget =
  | "PRODUCT"
  | "ASSET"
  | "KNOWLEDGE"
  | "MIXED";

export interface UploadHarnessInput {
  /** 文件名 */
  fileName: string;

  /** 文件类型 */
  fileType: string;

  /** 上传类型（可选，不传则自动判断） */
  uploadType?: UploadHarnessParseTarget;

  /** 文件存储 URL */
  storageUrl: string;

  /** 上传人 */
  uploadedBy: string;

  /** 原始文件 Buffer 的 Base64 编码（仅当需要直接解析时提供） */
  fileBase64?: string;
}

export interface UploadHarnessResult {
  /** 上传对象 */
  upload: UploadObject;

  /** 生成的产品 ID 列表 */
  generatedProductIds: string[];

  /** 生成的资产 ID 列表 */
  generatedAssetIds: string[];

  /** 生成的知识 ID 列表 */
  generatedKnowledgeIds: string[];

  /** 解析状态 */
  parseStatus: string;

  /** 错误信息 */
  errorMessage?: string;

  /** 已执行步骤 */
  executedSteps: UploadHarnessStep[];

  /** 是否需要人工审核 */
  needsHumanReview: boolean;

  /** 人工审核原因 */
  humanReviewReasons: string[];
}

export interface UploadHarness {
  /** Harness 名称 */
  name: "UPLOAD_HARNESS";

  /** 执行上传编排 */
  run(input: AgentInput<UploadHarnessInput>): Promise<AgentOutput<UploadHarnessResult>>;
}

/**
 * 注意：
 * 当前文件只定义 Upload Harness 协议，不实现真实上传处理。
 * 后续把 V1 的 DataUpload.tsx、parse-upload/index.ts 等迁移进来。
 */
