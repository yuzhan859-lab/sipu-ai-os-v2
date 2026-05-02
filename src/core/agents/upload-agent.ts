/**
 * Upload Agent 上传 Agent
 *
 * 职责：
 * - 判断上传文件类型
 * - 解析产品上传数据
 * - 解析素材上传数据
 * - 解析知识库上传数据
 *
 * 未来接入：
 * - V1 DataUpload.tsx 上传逻辑
 * - V1 parse-upload/index.ts 解析逻辑
 * - V1 file_uploads 表
 */

import type {
  AgentInput,
  AgentOutput,
} from "../objects/agent-contract.object";
import type {
  UploadObject,
  UploadFileType,
  UploadParsedStatus,
} from "../objects/upload.object";

export interface UploadAgentPayload {
  /** 文件名 */
  fileName: string;

  /** 文件类型 */
  fileType: UploadFileType;

  /** 存储 URL */
  storageUrl: string;

  /** 文件的 Base64 编码（可选，用于直接解析） */
  fileBase64?: string;

  /** 上传来源 */
  source: string;

  /** 上传人 */
  uploadedBy: string;
}

export interface ParsedProductRow {
  /** 行号 */
  rowNumber: number;

  /** SKU */
  sku?: string;

  /** 产品名称 */
  name?: string;

  /** 分类 */
  category?: string;

  /** 数量 */
  quantity?: number;

  /** 是否解析成功 */
  success: boolean;

  /** 错误信息 */
  error?: string;
}

export interface UploadAgentResult {
  /** 上传对象 */
  upload: UploadObject;

  /** 解析状态 */
  parsedStatus: UploadParsedStatus;

  /** 解析出的产品行 */
  parsedProducts: ParsedProductRow[];

  /** 生成的资产 ID 列表 */
  generatedAssetIds: string[];

  /** 解析摘要 */
  summary: string;

  /** 错误信息 */
  errorMessage?: string;
}

export type UploadAgentInput = AgentInput<UploadAgentPayload>;
export type UploadAgentOutput = AgentOutput<UploadAgentResult>;

export async function runUploadAgent(
  _input: UploadAgentInput,
): Promise<UploadAgentOutput> {
  throw new Error("UploadAgent not implemented — migrate from V1 DataUpload.tsx and parse-upload");
}
