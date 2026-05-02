/**
 * Supplier Object 供应商对象
 *
 * 作用：
 * 把供应商从普通联系人信息升级为 AI 可理解、可匹配、可评估的核心业务对象。
 *
 * 未来所有涉及供应商的模块都会围绕 SupplierObject 工作：
 * - Procurement Agent 采购 Agent
 * - Quote Agent 报价 Agent
 * - Supplier Engine 供应商引擎
 */

export type CooperationStatus =
  | "ACTIVE"
  | "INACTIVE"
  | "BLACKLISTED"
  | "PROSPECT";

export type QualityLevel =
  | "HIGH"
  | "MEDIUM"
  | "LOW";

export interface SupplierObject {
  /** 供应商唯一 ID */
  id: string;

  /** 供应商名称 */
  name: string;

  /** 联系人 */
  contactPerson: string;

  /** 联系电话 */
  phone: string;

  /** 联系邮箱 */
  email: string;

  /** 国家 */
  country: string;

  /** 地址 */
  address: string;

  /** 产品类别列表 */
  productCategories: string[];

  /** 供应的产品 ID 列表 */
  suppliedProductIds: string[];

  /** 付款条款 */
  paymentTerms: string;

  /** 交期（天） */
  leadTime: number;

  /** 质量等级 */
  qualityLevel: QualityLevel;

  /** 合作状态 */
  cooperationStatus: CooperationStatus;

  /** 备注 */
  notes: string;

  /** 创建时间 */
  createdAt: string;

  /** 更新时间 */
  updatedAt: string;
}
