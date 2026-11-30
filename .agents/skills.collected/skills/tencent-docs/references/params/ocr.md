# OCR 与图形 参数段

从官方参考文档裁剪而来（原文按工具章节撰写）。**共 4 条**，其中 6 条官方文档没有独立章节，参数请直接看 `load_tools` 返回的 schema。

> 这里的参数说明是原文照录，可能与服务器当前 schema 有版本差异；**调用前以加载后的工具定义为准**。

## `create_flowchart_by_mermaid`

#### 功能说明
通过 Mermaid 语法创建流程图。
#### 调用示例
```json
{
  "title": "用户登录流程",
  "mermaid": "graph TD\n    A[User Access] --> B{Logged in?}\n    B -->|Yes| C[Go to Home]\n    B -->|No| D[Go to Login Page]\n    D --> E[Enter Username and Password]\n    E --> F{Auth Success?}\n    F -->|Yes| C\n    F -->|No| G[Show Error Message]\n    G --> E",
  "parent_id": "folder_1234567890"
}
```
#### 参数说明
- `title` (string, 必填): 流程图标题
- `mermaid` (string, 必填): Mermaid 语法文本，支持中英文内容
- `parent_id` (string, 可选): 父节点ID，为空时在空间根目录创建，不为空时在指定节点下创建
#### 返回值说明
```json
{
  "file_id": "flow_1234567890",
  "url": "https://docs.qq.com/flow/DV2h5cWJ0R1lQb0lH",
  "error": "",
  "trace_id": "trace_1234567890"
}
```
---

## `create_mind_by_markdown`

#### 功能说明
通过 Markdown 创建思维导图，使用标题层级和列表嵌套表示结构。
#### 调用示例
```json
{
  "title": "产品功能规划",
  "markdown": "# 产品功能规划\n\n## 核心功能\n\n- 文档管理\n    - 创建文档\n    - 编辑文档\n    - 版本控制\n\n## 协作功能\n\n- 实时协作\n- 评论系统\n- 权限管理",
  "parent_id": "folder_1234567890"
}
```
#### 参数说明
- `title` (string, 必填): 思维导图标题
- `markdown` (string, 必填): 层次化的 Markdown 文本
- `parent_id` (string, 可选): 父节点ID，为空时在空间根目录创建，不为空时在指定节点下创建
#### 返回值说明
```json
{
  "file_id": "mind_1234567890",
  "url": "https://docs.qq.com/mind/DV2h5cWJ0R1lQb0lH",
  "error": "",
  "trace_id": "trace_1234567890"
}
```
---

## `ocr.extract`

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `image_url` | string | 二选一（首选） | 公网图片 URL |
| `image_base64` | string | 二选一 | 纯 base64 字符串 |
| `extract_type` | string | 否 | `basic`（默认，平衡）/ `accurate`（高精度，适合小字模糊）/ `efficient`（快速） |
| `with_positions` | bool | 否 | 是否返回文字坐标，默认 false |
**返回**：`texts`(string[]) 文字列表 + `text_detections`(仅 with_positions=true 时) 带坐标结果
```json
{"image_url": "https://example.com/invoice.png", "extract_type": "accurate", "with_positions": true}
```

## `ocr.toword`

两个工具参数结构相同，区别仅在输出类型（文档 vs 表格）。单张图片时启用矫正增强，效果优于批量。
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `images` | array | 是 | 1-9 张，每项含 `image_url` 或 `image_base64` 二选一 |
| `title` | string | 否 | 标题，默认"OCR识别文档"/"OCR识别表格" |
**返回**：`file_id` + `file_url`
```json
{"images": [{"image_url": "https://example.com/page-1.png"}], "title": "会议纪要"}
```
---

