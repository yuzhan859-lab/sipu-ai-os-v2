/**
 * Scenario Taxonomy 场景分类法
 *
 * 定义网络线缆产品的使用场景和客户类型。
 * 用于询盘匹配、内容生成、销售策略的场景判断。
 */

/** 使用场景 */
export const UsageScenario = {
  /** 办公室网络综合布线 */
  OFFICE: "OFFICE",
  /** 安防监控系统 */
  CCTV: "CCTV",
  /** 数据中心服务器连接 */
  DATA_CENTER: "DATA_CENTER",
  /** 家庭网络 */
  HOME_NETWORK: "HOME_NETWORK",
  /** 电竞游戏 */
  GAMING: "GAMING",
  /** 户外/埋地布线 */
  OUTDOOR: "OUTDOOR",
  /** 工程项目（楼宇/园区等） */
  PROJECT: "PROJECT",
  /** 批发分销 */
  WHOLESALE: "WHOLESALE",
  /** 工业自动化 */
  INDUSTRIAL: "INDUSTRIAL",
  /** 电信/运营商 */
  TELECOM: "TELECOM",
  /** 其他 */
  OTHER: "OTHER",
} as const;
export type UsageScenario = (typeof UsageScenario)[keyof typeof UsageScenario];

/** 客户类型 */
export const BuyerType = {
  /** 批发商/经销商 */
  WHOLESALER: "WHOLESALER",
  /** 工程商/承包商 */
  CONTRACTOR: "CONTRACTOR",
  /** 安装商 */
  INSTALLER: "INSTALLER",
  /** 零售商 */
  RETAILER: "RETAILER",
  /** 电商卖家 */
  E_COMMERCE: "E_COMMERCE",
  /** 品牌商/OEM */
  BRAND_OWNER: "BRAND_OWNER",
  /** 系统集成商 */
  SYSTEM_INTEGRATOR: "SYSTEM_INTEGRATOR",
  /** IT 部门直采 */
  IT_DEPARTMENT: "IT_DEPARTMENT",
  /** 其他 */
  OTHER: "OTHER",
} as const;
export type BuyerType = (typeof BuyerType)[keyof typeof BuyerType];

/** 询盘意图 */
export const InquiryIntent = {
  PRICE_REQUEST: "PRICE_REQUEST",
  PRODUCT_SPEC_REQUEST: "PRODUCT_SPEC_REQUEST",
  SAMPLE_REQUEST: "SAMPLE_REQUEST",
  OEM_REQUEST: "OEM_REQUEST",
  TECHNICAL_QUESTION: "TECHNICAL_QUESTION",
  QUALITY_CONCERN: "QUALITY_CONCERN",
  FOLLOW_UP: "FOLLOW_UP",
  OTHER: "OTHER",
} as const;
export type InquiryIntent = (typeof InquiryIntent)[keyof typeof InquiryIntent];
