/**
 * Platform Taxonomy 平台分类法
 *
 * 定义外贸业务涉及的营销和沟通平台。
 * 用于内容生成、资产匹配、渠道策略的针对不同平台优化。
 */

/** 营销平台 */
export const MarketingPlatform = {
  /** 阿里巴巴国际站 B2B */
  ALIBABA: "ALIBABA",
  /** 独立站 / 官网 */
  WEBSITE: "WEBSITE",
  /** 领英 B2B 社交 */
  LINKEDIN: "LINKEDIN",
  /** YouTube 视频营销 */
  YOUTUBE: "YOUTUBE",
  /** TikTok 短视频营销 */
  TIKTOK: "TIKTOK",
  /** WhatsApp 私域沟通 */
  WHATSAPP: "WHATSAPP",
  /** 邮件营销 */
  EMAIL: "EMAIL",
  /** Facebook 社交 */
  FACEBOOK: "FACEBOOK",
  /** Instagram 图片社交 */
  INSTAGRAM: "INSTAGRAM",
  /** 其他 */
  OTHER: "OTHER",
} as const;
export type MarketingPlatform = (typeof MarketingPlatform)[keyof typeof MarketingPlatform];

/** 沟通渠道（侧重即时通讯） */
export const CommunicationChannel = {
  WHATSAPP: "WHATSAPP",
  WECHAT: "WECHAT",
  EMAIL: "EMAIL",
  ALIBABA_TRADE_MANAGER: "ALIBABA_TRADE_MANAGER",
  SKYPE: "SKYPE",
  TELEGRAM: "TELEGRAM",
  PHONE: "PHONE",
  OTHER: "OTHER",
} as const;
export type CommunicationChannel = (typeof CommunicationChannel)[keyof typeof CommunicationChannel];

/** 电商平台 */
export const ECommercePlatform = {
  ALIBABA: "ALIBABA",
  MADE_IN_CHINA: "MADE_IN_CHINA",
  GLOBAL_SOURCES: "GLOBAL_SOURCES",
  AMAZON: "AMAZON",
  EBAY: "EBAY",
  SHOPIFY: "SHOPIFY",
  OTHER: "OTHER",
} as const;
export type ECommercePlatform = (typeof ECommercePlatform)[keyof typeof ECommercePlatform];
