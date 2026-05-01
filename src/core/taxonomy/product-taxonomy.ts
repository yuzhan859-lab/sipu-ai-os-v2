/**
 * Product Taxonomy 产品分类法
 *
 * 定义网络线缆行业的标准化产品分类。
 * 对应 V1 中 ProductCategory 的硬编码枚举。
 */

/**
 * 网络线缆产品分类
 * CAT5E / CAT6 / CAT6A / CAT7 / CAT8 为铜缆以太网线
 * PATCH_CORD 为跳线（含各种接口）
 * HDMI 为高清多媒体线
 * POWER_CORD 为电源线
 * OPTICAL 为光纤
 * KEYBOARD / USB 为外围设备线缆
 */
export const ProductCategory = {
  /** 超五类网线，最基础的千兆以太网线 */
  CAT5E: "CAT5E",
  /** 六类网线，支持千兆，频率 250MHz */
  CAT6: "CAT6",
  /** 超六类网线，支持 10Gbps，频率 500MHz */
  CAT6A: "CAT6A",
  /** 七类网线，带屏蔽，频率 600MHz */
  CAT7: "CAT7",
  /** 八类网线，支持 40Gbps，数据中心用 */
  CAT8: "CAT8",
  /** 跳线，含 RJ45、LC、SC 等接口 */
  PATCH_CORD: "PATCH_CORD",
  /** HDMI 高清多媒体线 */
  HDMI: "HDMI",
  /** 电源线，含各种插头标准 */
  POWER_CORD: "POWER_CORD",
  /** 光纤跳线 / 尾纤 */
  OPTICAL: "OPTICAL",
  /** USB 数据线 */
  USB: "USB",
  /** 键盘 / 鼠标线 */
  KEYBOARD: "KEYBOARD",
  /** 同轴电缆 */
  COAXIAL: "COAXIAL",
  /** 户外/直埋电缆 */
  OUTDOOR_CABLE: "OUTDOOR_CABLE",
  /** 安防监控电缆 */
  CCTV_CABLE: "CCTV_CABLE",
  /** 其他 */
  OTHER: "OTHER",
} as const;
export type ProductCategory = (typeof ProductCategory)[keyof typeof ProductCategory];

/** 产品等级 */
export const ProductGrade = {
  /** 工程级，最高标准 */
  PREMIUM: "PREMIUM",
  /** 标准级 */
  STANDARD: "STANDARD",
  /** 经济级 */
  ECONOMY: "ECONOMY",
} as const;
export type ProductGrade = (typeof ProductGrade)[keyof typeof ProductGrade];

/** 包装方式 */
export const PackagingType = {
  /** 305米木轴 */
  WOODEN_SPOOL: "WOODEN_SPOOL",
  /** 100米/200米纸箱 */
  CARTON_BOX: "CARTON_BOX",
  /** 1米/2米/3米/5米袋装 */
  BAG: "BAG",
  /** 彩盒 */
  GIFT_BOX: "GIFT_BOX",
  /** 散装 */
  BULK: "BULK",
  /** 其他 */
  OTHER: "OTHER",
} as const;
export type PackagingType = (typeof PackagingType)[keyof typeof PackagingType];
