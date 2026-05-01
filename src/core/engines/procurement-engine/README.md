# Procurement Engine 采购引擎

## 职责
采购引擎负责供应商比价、采购成本计算、采购清单生成。

## 未来从 V1 迁移
- `Procurement.tsx` / `Purchasing.tsx` → 采购流程核心逻辑
- `useProcurementDraft.ts` → 采购草稿状态管理
- `useProcurementPatchPricingData.ts` → 跳线采购算价
- `useProcurementPowerPricingData.ts` → 电源线采购算价
- `procurement_pi_*` / `procurement_*` 表结构
