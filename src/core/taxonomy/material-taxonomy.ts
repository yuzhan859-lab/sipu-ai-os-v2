/**
 * Material Taxonomy 材料分类法
 *
 * 定义网络线缆行业的导体材料、绝缘材料、外被材料等。
 * 对应 V1 中 material-pricing 和 formulaEngine 的硬编码材料常量。
 */

/** 导体材料 */
export const ConductorMaterial = {
  /** 纯铜，最高导电率 */
  PURE_COPPER: "PURE_COPPER",
  /** 铜包铝，性价比方案 */
  CCA: "CCA",
  /** 铜包钢，用于特殊场景 */
  CCS: "CCS",
  /** 高铜含量铝合金 */
  HCA: "HCA",
  /** 无氧铜，音频/高频用 */
  OFC: "OFC",
  /** 镀锡铜 */
  TINNED_COPPER: "TINNED_COPPER",
  /** 其他 */
  OTHER: "OTHER",
} as const;
export type ConductorMaterial = (typeof ConductorMaterial)[keyof typeof ConductorMaterial];

/** 导体规格（AWG 线规） */
export const ConductorAWG = {
  AWG32: "32AWG",
  AWG30: "30AWG",
  AWG28: "28AWG",
  AWG26: "26AWG",
  AWG24: "24AWG",
  AWG23: "23AWG",
  AWG22: "22AWG",
  AWG21: "21AWG",
  AWG20: "20AWG",
  AWG18: "18AWG",
  AWG16: "16AWG",
  AWG14: "14AWG",
  AWG12: "12AWG",
  AWG10: "10AWG",
} as const;
export type ConductorAWG = (typeof ConductorAWG)[keyof typeof ConductorAWG];

/** 绝缘材料 */
export const InsulationMaterial = {
  /** 高密度聚乙烯 */
  HDPE: "HDPE",
  /** 发泡聚乙烯 */
  FOAMED_PE: "FOAMED_PE",
  /** 聚丙烯 */
  PP: "PP",
  /** 聚氯乙烯 */
  PVC: "PVC",
  /** 铁氟龙 */
  FEP: "FEP",
  /** 其他 */
  OTHER: "OTHER",
} as const;
export type InsulationMaterial = (typeof InsulationMaterial)[keyof typeof InsulationMaterial];

/** 外被材料 */
export const JacketMaterial = {
  /** 聚氯乙烯，最常用 */
  PVC: "PVC",
  /** 低烟无卤，环保阻燃 */
  LSZH: "LSZH",
  /** 聚乙烯，户外用 */
  PE: "PE",
  /** 热塑性聚氨酯，耐磨 */
  TPU: "TPU",
  /** 聚氨酯 */
  PUR: "PUR",
  /** 其他 */
  OTHER: "OTHER",
} as const;
export type JacketMaterial = (typeof JacketMaterial)[keyof typeof JacketMaterial];

/** 屏蔽类型 */
export const ShieldingType = {
  /** 非屏蔽 */
  UTP: "UTP",
  /** 铝箔屏蔽 */
  FTP: "FTP",
  /** 铝箔+编织屏蔽 */
  SFTP: "SFTP",
  /** 编织屏蔽 */
  STP: "STP",
  /** 双屏蔽 */
  S_STP: "S_STP",
  /** 其他 */
  OTHER: "OTHER",
} as const;
export type ShieldingType = (typeof ShieldingType)[keyof typeof ShieldingType];

/** 导体结构 */
export const ConductorStructure = {
  /** 实心导体 */
  SOLID: "SOLID",
  /** 绞合导体 */
  STRANDED: "STRANDED",
  /** 其他 */
  OTHER: "OTHER",
} as const;
export type ConductorStructure = (typeof ConductorStructure)[keyof typeof ConductorStructure];
