/**
 * Upload Engine 上传引擎
 *
 * 职责：
 * 处理文件上传、格式检测、数据解析等纯计算逻辑。
 *
 * 未来从 V1 迁移的能力：
 * - DataUpload.tsx 数据上传页面
 * - parse-upload/index.ts 文件解析逻辑
 * - file_uploads 表操作
 * - Excel/CSV 产品上传解析逻辑
 */

import type { UploadFileType, UploadType } from "../../objects/upload.object";

export interface UploadEngineInput {
  /** 文件名 */
  fileName: string;

  /** 文件类型 */
  fileType: UploadFileType;

  /** 文件存储 URL */
  storageUrl: string;

  /** 文件的 Base64 编码 */
  fileBase64?: string;
}

export interface UploadEngineRow {
  /** 行号 */
  rowNumber: number;

  /** 原始数据 */
  data: Record<string, unknown>;

  /** 是否解析成功 */
  success: boolean;

  /** 错误信息 */
  error?: string;
}

export interface UploadEngineOutput {
  /** 实际文件类型（自动检测） */
  detectedFileType: UploadFileType;

  /** 建议的上传类型 */
  suggestedUploadType: UploadType;

  /** 总行数 */
  totalRows: number;

  /** 解析成功的行 */
  parsedRows: UploadEngineRow[];

  /** 解析摘要 */
  summary: string;

  /** 错误信息 */
  errorMessage?: string;
}

/**
 * 检测文件类型
 */
export function detectFileType(
  _fileName: string,
  _fileBase64?: string,
): UploadFileType {
  throw new Error("File type detection not implemented — migrate from V1 DataUpload.tsx");
}

/**
 * 解析 Excel/CSV 文件
 */
export async function parseSpreadsheet(
  _input: UploadEngineInput,
): Promise<UploadEngineOutput> {
  throw new Error("Spreadsheet parsing not implemented — migrate from V1 parse-upload");
}

/**
 * 验证文件格式
 */
export function validateFileFormat(
  _fileName: string,
  _expectedType: UploadFileType,
): { valid: boolean; error?: string } {
  throw new Error("File format validation not implemented — migrate from V1 upload logic");
}
