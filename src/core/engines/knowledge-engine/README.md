# Knowledge Engine 知识引擎

## 职责
知识引擎负责知识的检索、匹配和推荐，为 Agent 和 Harness 提供知识支持。

## 未来从 V1 迁移
- `sales-chat` → 知识检索核心逻辑
- 成功案例库
- 客户异议库
- 行业术语库
- 向量检索 / 相似度匹配

### 相关 V1 模块
- `supabase/functions/sales-chat/index.ts` → 销售聊天 AI 函数的完整实现
- `sipu_knowledge` 表 → 知识库主表
- `success_stories` 表 → 成功案例
- `chat_messages` 表 → 聊天历史记录
- `system_prompts` 表 → 系统提示词配置

### 知识分类
- 客户异议处理（Price Objection / Quality Objection / CCA Concern）
- 成功案例复盘（成交分析、客户画像）
- 销售话术（First Reply / Follow Up / Negotiation）
- 行业术语（FLUKE / PoE / AWG / LSZH 等）
- 产品知识（CAT5E-CAT8 规格、材料区别）
- 国家市场经验（中东 / 东南亚 / 非洲 / 欧美）
