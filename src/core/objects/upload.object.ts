/**
 * Upload Object 上传对象
 *
 * 作用：
 * 把文件上传从简单的存储操作升级为 AI 可理解、可解析、可追踪的核心业务对象。
 *
 * 未来所有涉及数据上传的模块都会围绕 UploadObject 工作：
 * - Upload Agent 上传 Agent
 * - Upload Engine 上传引擎
 * - Upload Harness 上传编排器
 * - Product Engine 产品引擎
 */

export type UploadFileType =
  | "EXCEL"
  | "CSV"
  | "IMAGE"
  | "PDF"
  | "WORD"
  | "OTHER";

export type UploadType =
  | "PRODUCT"
  | "ASSET"
  | "KNOWLEDGE"
  | "INQUIRY"
  | "OTHER";

export type UploadSource =
  | "MANUAL"
  | "EMAIL"
  | "API"
  | "BATCH"
  | "OTHER";

export type UploadParsedStatus =
  | "PENDING"
  | "PARSING"
  | "SUCCESS"
  | "PARTIAL"
  | "FAILED";

export interface UploadObject {
  /** 上传唯一 ID */
  id: string;

  /** 文件名 */
  fileName: string;

  /** 文件类型 */
  fileType: UploadFileType;

  /** 上传类型 */
  uploadType: UploadType;

  /** 上传来源 */
  source: UploadSource;

  /** 存储 URL */
  storageUrl: string;

  /** 解析状态 */
  parsedStatus: UploadParsedStatus;

  /** 解析结果摘要 */
  parsedResult?: Record<string, unknown>;

  /** 错误信息 */
  errorMessage?: string;

  /** 生成的产品 ID 列表 */
  generatedProductIds: string[];

  /** 生成的资产 ID 列表 */
  generatedAssetIds: string[];

  /** 上传人 */
  uploadedBy: string;

  /** 创建时间 */
  createdAt: string;

  /** 更新时间 */
  updatedAt: string;
}
