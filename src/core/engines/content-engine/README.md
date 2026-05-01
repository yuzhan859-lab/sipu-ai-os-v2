# Content Engine 内容引擎

## 职责
内容引擎负责根据产品、资产、知识数据，生成多平台外贸营销内容。

## 未来从 V1 迁移
- `ai-chat` → 内容生成核心逻辑
- 多平台内容适配（Alibaba / Website / LinkedIn / YouTube / TikTok）
- SEO 关键词优化
- 多语言翻译

### 相关 V1 模块
- `src/pages/MaterialLibrary.tsx` → 素材库管理，用于内容配图匹配
- `src/pages/AIImageHub.tsx` → AI 出图管理，主图/Banner/场景图生成
- `src/components/CosImageUpload.tsx` → 腾讯云 COS 图片上传逻辑
- `ai_image_templates` 表 → AI 出图模板配置
- `ai_studio_images` 表 → AI 生成的图片记录
- `file_uploads` 表 → 文件上传记录

### 内容类型
- 国际站详情页（Alibaba Detail Page）
- Banner 文案
- 主图提示词（AI Image Prompt）
- 社媒文案（LinkedIn / Facebook / TikTok）
- 视频脚本（YouTube / TikTok）
- WhatsApp 营销素材
- 邮件营销内容
