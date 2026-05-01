/**
 * Asset Object 资产对象
 *
 * 作用：
 * 把“图片/视频/测试报告/详情页”等素材，从普通文件升级成 AI 可调用的行业资产。
 *
 * 未来会服务于：
 * - Content Factory 内容工厂
 * - AI Image Hub AI影像
 * - Alibaba 国际站详情页
 * - LinkedIn / YouTube / WhatsApp 私域内容
 */

export type AssetType =
  | "IMAGE"
  | "VIDEO"
  | "DOCUMENT"
  | "TEST_REPORT"
  | "BANNER"
  | "DETAIL_PAGE"
  | "OTHER";

export type AssetPurpose =
  | "MAIN_IMAGE"
  | "DETAIL_IMAGE"
  | "STRUCTURE_IMAGE"
  | "TEST_PROOF"
  | "FACTORY_PROOF"
  | "PACKAGING"
  | "APPLICATION_SCENE"
  | "SOCIAL_MEDIA"
  | "SALES_REPLY"
  | "OTHER";

export type AssetPlatform =
  | "ALIBABA"
  | "WEBSITE"
  | "LINKEDIN"
  | "YOUTUBE"
  | "TIKTOK"
  | "WHATSAPP"
  | "EMAIL"
  | "OTHER";

export interface AssetMetadata {
  /** 文件名 */
  fileName: string;

  /** 文件大小，单位 byte */
  fileSize?: number;

  /** 图片宽度 */
  width?: number;

  /** 图片高度 */
  height?: number;

  /** 文件格式，例如 jpg / png / mp4 / pdf */
  format?: string;

  /** 存储地址，例如 COS / Supabase Storage / 本地 */
  storageProvider?: "COS" | "SUPABASE" | "LOCAL" | "OTHER";

  /** 原始 URL */
  url: string;
}

export interface AssetQualityScore {
  /** AI 评分，判断是否适合生成内容 */
  aiScore?: number;

  /** 人工评分 */
  manualScore?: number;

  /** 转化评分，未来可根据点击/询盘数据计算 */
  conversionScore?: number;
}

export interface AssetObject {
  /** 资产唯一 ID */
  id: string;

  /** 关联产品 ID */
  productId?: string;

  /** 资产类型 */
  type: AssetType;

  /** 资产用途 */
  purpose: AssetPurpose;

  /** 适用平台 */
  platforms: AssetPlatform[];

  /** 标签，例如 pure copper / FLUKE / CAT6 / factory */
  tags: string[];

  /** 适用场景，例如 CCTV / Data Center / Office */
  scenarios: string[];

  /** 文件元数据 */
  metadata: AssetMetadata;

  /** 质量评分 */
  quality: AssetQualityScore;

  /** 是否可被 AI 自动调用 */
  aiCallable: boolean;

  /** 是否启用 */
  isActive: boolean;

  /** 创建时间 */
  createdAt: string;

  /** 更新时间 */
  updatedAt: string;
}