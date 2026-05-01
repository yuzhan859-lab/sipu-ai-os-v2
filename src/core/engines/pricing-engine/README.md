# Pricing Engine 算价引擎

## 职责
算价引擎负责根据产品结构数据和实时材料价格，计算准确的成本、出厂价和销售价。

## 未来从 V1 迁移
- `formulaEngine.ts` → 导体/材料/包装/附加费算价逻辑
- `sipu-data.ts` → 硬编码的材料配方和价格表 → 数据库配置
- 铜价/铝价实时 API 对接
- 汇率转换服务

### V1 算价核心逻辑
- **A→B→C→D→E 五段式算价**：导体成本(A) → 绝缘成本(B) → 成缆成本(C) → 外被成本(D) → 包装及附加(E)
- **22 种基准套餐**：涵盖 CAT5E / CAT6 / CAT6A / CAT7 各规格导体组合的基准价格
- **导体材料价格**：铜价、铝价、铜包铝等实时行情对接
- **附加费**：包装费、标签费、认证分摊等
- **日费率**：每天变动的材料价格系数，用于计算当日成本
- **材料价格**：PVC、LSZH、PE 等外被材料的单位价格

### 相关 V1 模块
- `src/components/pricing/sipu-data.ts` → 硬编码产品配方和材料参数
- `src/lib/formulaEngine.ts` → 五段式算价公式引擎
- `src/hooks/usePricingData.ts` → 算价数据状态管理
- `pricing_formula_segments` 数据库表 → 公式段配置
