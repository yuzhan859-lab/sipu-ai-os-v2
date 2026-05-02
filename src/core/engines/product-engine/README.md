# Product Engine 产品引擎

## 职责
产品引擎负责处理产品数据的入库、校验、分类、SKU 生成等纯计算逻辑。

## 未来从 V1 迁移
- `Products.tsx` → 产品管理列表逻辑
- `ProductEditDialog.tsx` → 产品编辑对话框逻辑
- `ProductImage.tsx` → 产品图片管理逻辑
- `products` 表 → 产品数据持久化

## 核心功能
- **产品数据校验**：验证上传的产品字段完整性、格式正确性
- **产品分类**：根据产品规格自动匹配 Taxonomy 分类
- **SKU 生成**：根据产品属性自动生成标准 SKU
- **数据转换**：将上传的原始行数据转换为 ProductObject
