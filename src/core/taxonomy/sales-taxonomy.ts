/**
 * Sales Taxonomy 销售分类法
 *
 * 定义外贸销售流程中涉及的阶段、场景、策略等分类。
 * 用于 Sales Agent 的场景判断和回复策略选择。
 */

/** 销售阶段 */
export const SalesStage = {
  /** 初次接触 */
  INITIAL_CONTACT: "INITIAL_CONTACT",
  /** 询盘跟进 */
  INQUIRY_FOLLOW_UP: "INQUIRY_FOLLOW_UP",
  /** 报价沟通 */
  QUOTATION: "QUOTATION",
  /** 议价 */
  NEGOTIATION: "NEGOTIATION",
  /** 样品确认 */
  SAMPLE_CONFIRMATION: "SAMPLE_CONFIRMATION",
  /** 订单确认 */
  ORDER_CONFIRMED: "ORDER_CONFIRMED",
  /** 生产跟进 */
  PRODUCTION: "PRODUCTION",
  /** 发货/物流 */
  SHIPPING: "SHIPPING",
  /** 售后 */
  AFTER_SALES: "AFTER_SALES",
  /** 复购 */
  REPEAT_ORDER: "REPEAT_ORDER",
  /** 流失挽回 */
  WIN_BACK: "WIN_BACK",
  /** 其他 */
  OTHER: "OTHER",
} as const;
export type SalesStage = (typeof SalesStage)[keyof typeof SalesStage];

/** 销售沟通场景 */
export const SalesScenario = {
  /** 首次回复 */
  FIRST_REPLY: "FIRST_REPLY",
  /** 价格谈判 */
  PRICE_NEGOTIATION: "PRICE_NEGOTIATION",
  /** 质量异议 */
  QUALITY_OBJECTION: "QUALITY_OBJECTION",
  /** 跟进催单 */
  FOLLOW_UP: "FOLLOW_UP",
  /** 付款讨论 */
  PAYMENT_DISCUSSION: "PAYMENT_DISCUSSION",
  /** 样品确认 */
  SAMPLE_CONFIRMATION: "SAMPLE_CONFIRMATION",
  /** 技术解释 */
  TECHNICAL_EXPLANATION: "TECHNICAL_EXPLANATION",
  /** 物流跟进 */
  SHIPPING_UPDATE: "SHIPPING_UPDATE",
  /** 售后投诉 */
  COMPLAINT: "COMPLAINT",
  /** 节日问候 */
  HOLIDAY_GREETING: "HOLIDAY_GREETING",
  /** 新品推荐 */
  NEW_PRODUCT_RECOMMENDATION: "NEW_PRODUCT_RECOMMENDATION",
  /** 其他 */
  OTHER: "OTHER",
} as const;
export type SalesScenario = (typeof SalesScenario)[keyof typeof SalesScenario];

/** 销售策略 */
export const SalesStrategy = {
  /** 价格优先，强调性价比 */
  PRICE_FIRST: "PRICE_FIRST",
  /** 质量优先，强调认证和测试 */
  QUALITY_FIRST: "QUALITY_FIRST",
  /** 服务优先，强调售后和交期 */
  SERVICE_FIRST: "SERVICE_FIRST",
  /** 样品驱动，先让客户验证 */
  SAMPLE_DRIVEN: "SAMPLE_DRIVEN",
  /** 技术驱动，强调规格和性能 */
  TECH_DRIVEN: "TECH_DRIVEN",
  /** 关系驱动，长期合作 */
  RELATIONSHIP_DRIVEN: "RELATIONSHIP_DRIVEN",
  /** 其他 */
  OTHER: "OTHER",
} as const;
export type SalesStrategy = (typeof SalesStrategy)[keyof typeof SalesStrategy];

/** 客户异议类型 */
export const CustomerObjection = {
  /** 价格太高 */
  PRICE_TOO_HIGH: "PRICE_TOO_HIGH",
  /** 质量不可信 */
  QUALITY_UNTRUSTED: "QUALITY_UNTRUSTED",
  /** 需要样品验证 */
  NEED_SAMPLE: "NEED_SAMPLE",
  /** 交期太长 */
  LEAD_TIME_TOO_LONG: "LEAD_TIME_TOO_LONG",
  /** 已有供应商 */
  HAS_SUPPLIER: "HAS_SUPPLIER",
  /** 市场不好 */
  MARKET_DOWN: "MARKET_DOWN",
  /** 付款条件不接受 */
  PAYMENT_TERMS: "PAYMENT_TERMS",
  /** 需要认证 */
  NEED_CERTIFICATION: "NEED_CERTIFICATION",
  /** 低价格压力 */
  LOW_PRICE_PRESSURE: "LOW_PRICE_PRESSURE",
  /** 要求 FLUKE 测试证明 */
  FLUKE_PROOF: "FLUKE_PROOF",
  /** 要求纯铜证明 */
  PURE_COPPER_PROOF: "PURE_COPPER_PROOF",
  /** 担心是 CCA 材料 */
  CCA_CONCERN: "CCA_CONCERN",
  /** 要求 OEM 定制 */
  OEM_REQUEST: "OEM_REQUEST",
  /** 其他 */
  OTHER: "OTHER",
} as const;
export type CustomerObjection = (typeof CustomerObjection)[keyof typeof CustomerObjection];
