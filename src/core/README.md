# SIPU AI OS V2 Core Architecture

## 架构总览

```
src/core/
├── objects/   对象层   —— 行业数据对象定义
├── harness/   编排层   —— AI 工作流编排器
├── agents/    代理层   —— AI Agent 定义
├── engines/   引擎层   —— 业务计算引擎
└── taxonomy/  分类层   —— 行业标准分类
```

---

## Objects 对象层

定义网络线缆外贸业务的核心数据对象，将散落的行业数据升级为 **AI 可理解、可调用、可复用** 的结构化资产。

| 对象 | 说明 | V1 来源 |
|------|------|---------|
| `ProductObject` | 产品对象，含分类、结构、性能、营销、算价配置 | `sipu-data.ts` 产品定义 |
| `AssetObject` | 资产对象，含图片、视频、测试报告、详情页 | 素材库 / AI Image Hub |
| `InquiryObject` | 询盘对象，含客户原文、画像、需求、意图、风险 | `parse-inquiry` 解析结果 |
| `PromptObject` | 提示词对象，可版本化、可被多 Agent 调用 | `sales-chat` / `ai-chat` 写死 Prompt |
| `KnowledgeObject` | 知识对象，含案例、话术、FAQ、行业术语 | `MaterialLibrary` / `sales-chat` |
| `AgentContract` | Agent 协作协议，定义输入、输出、上下文格式 | — |

## Harness Engineering 编排层

负责将多个 Agent 编排成一条完整的 AI 工作流（Pipeline），对外暴露统一的 `run(input: AgentInput) => AgentOutput` 接口。

| Harness | 流程 | V1 来源 |
|---------|------|---------|
| `InquiryHarness` | 解析 → 匹配产品 → 检查缺失 → 识别风险 → 生成回复 → 报价 → PI | `parse-inquiry` + `sales-chat` |
| `ContentHarness` | 加载产品 → 匹配资产 → 加载知识 → 生成内容 → 质量检查 | `ai-chat` + 素材库 |
| `SalesHarness` | 识别意图 → 加载询盘 → 匹配产品 → 检索知识 → 生成回复 → 检查风险 | `sales-chat` |
| `PricingHarness` | 加载产品 → 加载询盘 → 加载模型 → 加载材料价格 → 执行算价 → 检查利润率 | `formulaEngine.ts` + `sipu-data.ts` |
| `ProcurementHarness` | 解析需求 → 匹配供应商 → 匹配产品 → 加载采购价 → 生成采购清单 → 生成 PI | `Procurement.tsx` / `Purchasing.tsx` |
| `PIHarness` | 加载业务数据 → 加载模板 → 生成 PI 编号 → 组装条目 → 计算合计 → 导出 | `pi-template.ts` / `pi-export.ts` |

## Agents 代理层

每个 Agent 封装一项独立 AI 能力，遵循 `AgentContract` 协议，接受 `AgentInput<T>` 返回 `AgentOutput<T>`。

| Agent | 职责 | 未来接入 |
|-------|------|---------|
| `InquiryAgent` | 解析客户原始询盘 | `parse-inquiry` 解析逻辑 |
| `ProductAgent` | 匹配最合适的产品 | 产品搜索匹配 |
| `PricingAgent` | 生成报价方案 | `formulaEngine.ts` |
| `ProcurementAgent` | 供应商比价、采购方案 | 采购模块 |
| `PIAgent` | 生成 PI 草稿 | PI 模板/导出 |
| `SalesAgent` | 生成销售回复 | `sales-chat` |
| `ContentAgent` | 生成多平台营销内容 | `ai-chat` |
| `KnowledgeAgent` | 检索相关知识 | 知识库检索 |
| `AssetAgent` | 匹配图片/视频/文档 | 素材库 |

## Engines 引擎层

负责纯计算逻辑，不感知 AI 上下文，只做数据处理和业务计算。

| Engine | 职责 | V1 来源 |
|--------|------|---------|
| `PricingEngine` | 成本拆解、出厂价、销售价计算 | `formulaEngine.ts` |
| `ProcurementEngine` | 供应商比价、采购成本计算 | Procurement 模块 |
| `PIEngine` | PI 编号生成、模板渲染、Excel/PDF 导出 | `pi-template.ts` / `pi-export.ts` |
| `ContentEngine` | 多平台内容生成适配 | `ai-chat` |
| `KnowledgeEngine` | 知识检索、匹配、推荐 | 知识库检索 |

## Taxonomy 分类层

行业标准分类枚举，作为全系统共识的分类依据。

| 分类 | 内容 |
|------|------|
| `ProductTaxonomy` | CAT5E/CAT6/CAT6A/CAT7/PATCH_CORD/HDMI/POWER_CORD 等 |
| `MaterialTaxonomy` | Pure Copper/CCA/HCA/PVC/LSZH/PE/UTP/FTP/SFTP 等 |
| `ScenarioTaxonomy` | Office/CCTV/Data Center/Wholesale 等使用场景和客户类型 |
| `PlatformTaxonomy` | Alibaba/Website/LinkedIn/YouTube/TikTok/WhatsApp/Email 等 |
| `SalesTaxonomy` | 销售阶段、沟通场景、策略、客户异议类型 |

---

## 为什么使用 Harness Engineering

传统 AI 开发模式下，业务逻辑和 AI 调用混杂在一起，导致：
- 每个新场景都需要重新写一套 AI 调用流程
- Prompt 和业务代码耦合，无法复用
- Agent 之间没有统一的输入/输出协议，难以组合
- 从 V1 迁移时，必须一次性重构全部代码

**Harness Engineering** 的核心思路是将 AI 工作流拆解为 5 个独立层次：

```
Objects (数据结构)
   → Taxonomy (分类标准)
     → Agent (AI 能力单元)
       → Engine (业务计算)
         → Harness (工作流编排)
```

每一层只关注自己的职责：
- **Objects** 定义数据长什么样
- **Taxonomy** 定义分类有哪些
- **Agent** 定义 AI 能做什么
- **Engine** 定义怎么算
- **Harness** 定义先做什么、再做什么

这样做的收益：
1. **可测试** — 每一层都可以独立 Mock 和测试
2. **可替换** — Agent 的实现可以从 Claude 换成 GPT，只要输入输出不变
3. **可组合** — 同一个 Agent 可以被多个 Harness 调用
4. **可迁移** — V1 的每个模块可以逐步迁移到对应层次，不需要大改

---

## 当前阶段开发约束

### 禁止操作
- ❌ 禁止连接线上 Supabase 数据库
- ❌ 禁止写入真实 API Key（OpenAI / Claude / 其他）
- ❌ 禁止调用真实 AI API
- ❌ 禁止写入真实数据库连接字符串

### 允许的操作
- ✅ 只做 V2 架构骨架、类型系统定义
- ✅ Mock 实现（函数体抛出 `Not implemented` 错误）
- ✅ 文档说明和迁移路线
- ✅ 构建检查（TypeScript 编译 + Vite 构建）
- ✅ 修复 TypeScript / ESLint / import / export / build 报错

### 未来迁移原则
1. 从 V1 迁移时，逐模块复制业务逻辑到对应的 Engine / Agent / Harness
2. 每迁移一个模块，确保 build 通过
3. 数据库迁移放到最后阶段，当前所有数据用 Mock 替代
4. AI 调用封装在 Agent 层，其他层不直接调用 AI

---

## V1 → V2 迁移路线

### sipu-data.ts
- 产品 SKU 定义 → **ProductObject**
- 硬编码材料价格 → **PricingEngine** 数据库配置
- 分类常量 → **Taxonomy** 层

### formulaEngine.ts
- 导体算价、材料算价、包装算价 → **PricingEngine**
- 公式段管理 → **PricingHarness** 编排

### sales-chat
- IntentRouter 意图路由 → **SalesHarness**
- SalesAgent 销售话术 → **SalesAgent**
- RetrievalService 知识检索 → **KnowledgeEngine**
- PromptService 模板管理 → **PromptObject**

### ai-chat
- 内容生成逻辑 → **ContentAgent** + **ContentEngine**
- 多平台适配 → **ContentHarness**

### parse-inquiry
- 询盘解析 → **InquiryAgent**
- 缺失字段检测 → **InquiryHarness**

### MaterialLibrary
- 材料知识 → **KnowledgeObject** + **Taxonomy**

### PI 模块 (pi-template / pi-export / usePIDraft)
- 模板渲染 → **PIEngine**
- Excel/PDF 导出 → **PIEngine**
- PI 草稿管理 → **PIHarness** + **PIAgent**

### 采购模块 (Procurement / Purchasing / useProcurementDraft)
- 采购流程 → **ProcurementHarness** + **ProcurementAgent**
- 采购算价 → **ProcurementEngine**

---

## V2 第二阶段：承接 V1 核心业务功能

本阶段在 Phase 1 五层架构基础上，补充 V1 四大核心业务模块的迁移映射。

### 智能报价

V1 报价功能分散在 `Quoting.tsx`、`ai-chat/index.ts`、`quotes` 表、五级产品搜索、`create_quote` 数据库函数中。

| V1 模块 | V2 目标 |
|---------|---------|
| `Quoting.tsx` — 报价页面 | **QuoteEngine** + **QuoteHarness** |
| `ai-chat/index.ts` — AI 报价聊天 | **QuoteAgent** + **SalesAgent** |
| `quotes` 表 | **QuoteObject** |
| 五级产品搜索 | **ProductAgent** 匹配 |
| `create_quote` 函数 | **QuoteEngine** 报价计算 |

**流程：QuoteHarness** 编排 > **QuoteAgent** 组合报价 > **QuoteEngine** 计算金额

### 供应商管理

V1 供应商功能包含 `Suppliers.tsx`、`SupplierEditDialog.tsx`、`suppliers` 表。

| V1 模块 | V2 目标 |
|---------|---------|
| `Suppliers.tsx` — 供应商列表 | **SupplierEngine** |
| `SupplierEditDialog.tsx` — 供应商编辑 | **SupplierEngine** |
| `suppliers` 表 | **SupplierObject** |
| 供应商匹配逻辑 | **SupplierAgent** + **SupplierEngine** |

**流程：SupplierObject** 定义数据结构 > **SupplierEngine** 搜索匹配 > **SupplierAgent** AI 辅助判断

### 产品管理

V1 产品管理包含 `Products.tsx`、`ProductEditDialog.tsx`、`ProductImage.tsx`、`products` 表。

| V1 模块 | V2 目标 |
|---------|---------|
| `Products.tsx` — 产品列表 | **ProductEngine** |
| `ProductEditDialog.tsx` — 产品编辑 | **ProductEngine** |
| `ProductImage.tsx` — 产品图片 | **ProductEngine** + **AssetObject** |
| `products` 表 | **ProductObject** |

**流程：ProductObject** 定义产品结构 > **ProductEngine** 处理入库 > **ProductHarness** 编排完整流程

### 数据上传

V1 数据上传功能包含 `DataUpload.tsx`、`parse-upload/index.ts`、`file_uploads` 表。

| V1 模块 | V2 目标 |
|---------|---------|
| `DataUpload.tsx` — 上传页面 | **UploadEngine** |
| `parse-upload/index.ts` — 解析逻辑 | **UploadEngine** + **UploadAgent** |
| `file_uploads` 表 | **UploadObject** |
| Excel/CSV 产品上传 | **UploadEngine** 解析 > **ProductEngine** 入库 |

**流程：UploadHarness** 编排 > **UploadAgent** 解析识别 > **UploadEngine** 格式处理 > **ProductEngine** 产品入库

### 新增组件总览

| 层 | 新增 |
|---|------|
| Objects | `SupplierObject`、`QuoteObject`、`UploadObject` |
| Agents | `SupplierAgent`、`QuoteAgent`、`UploadAgent` |
| Engines | `ProductEngine`、`SupplierEngine`、`QuoteEngine`、`UploadEngine` |
| Harness | `ProductHarness`、`QuoteHarness`、`UploadHarness` |
