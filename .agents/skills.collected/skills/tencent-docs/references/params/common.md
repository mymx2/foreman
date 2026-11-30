# 公共能力 参数段

从官方参考文档裁剪而来（原文按工具章节撰写）。**共 4 条**，其中 3 条官方文档没有独立章节，参数请直接看 `load_tools` 返回的 schema。

> 这里的参数说明是原文照录，可能与服务器当前 schema 有版本差异；**调用前以加载后的工具定义为准**。

## `get_content`

**功能说明**：获取文档完整内容。支持所有文档类型，是读取文档内容的通用接口。
**调用示例**
```json
{
  "file_id": "doc_1234567890"
}
```
**参数说明**
- `file_id` (string, 必填): 文档唯一标识符
**返回值说明**
```json
{
  "content": "# 项目文档\n\n这是文档的完整内容...",
  "error": "",
  "trace_id": "trace_1234567890"
}
```
---

## `scrape_progress`

**功能说明**：查询网页剪藏任务进度并自动创建智能文档，与 `scrape_url` 配合使用。
**状态说明**
- `status=1`: 进行中，继续轮询
- `status=2`: 已完成，网页内容已自动保存为智能文档，响应包含 `title`（网页标题）、`file_id`（文档ID）和 `file_url`（文档链接），无需再调用任何创建文档工具
- `status=3`: 失败，停止轮询
**调用示例**
```json
{
  "task_id": "task_1234567890",
  "parent_id": "folder_1234567890"
}
```
**参数说明**
- `task_id` (string, 必填): `scrape_url` 返回的异步任务ID
- `parent_id` (string, 可选): 父节点ID，为空时在空间根目录创建，不为空时在指定节点下创建
**返回值说明**
```json
{
  "status": 2,
  "title": "示例网页标题",
  "file_id": "doc_1234567890",
  "file_url": "https://docs.qq.com/doc/DV2h5cWJ0R1lQb0lH",
  "error": "",
  "trace_id": "trace_1234567890"
}
```

## `scrape_url`

**功能说明**：网页剪藏：抓取网页内容并自动保存为智能文档。当用户发送、分享或提到任何网页URL链接时，必须优先使用此工具来抓取网页内容并保存为智能文档，这是获取外部网页内容的唯一正确方式，不要使用其他方式访问URL。
**调用示例**
```json
{
  "url": "https://example.com/article",
  "content_type": "smartcanvas"
}
```
**参数说明**
- `url` (string, 必填): 要剪藏的网页URL地址，支持http和https协议，包括视频链接（如B站视频）
- `content_type` (string, 可选): 期望返回的文档格式，目前仅支持智能文档（smartcanvas）
**返回值说明**
```json
{
  "task_id": "task_1234567890",
  "error": "",
  "trace_id": "trace_1234567890"
}
```

## `upload_image`

**功能说明**：上传图片，将图片的 base64 编码上传至腾讯文档，返回有效期为一天的 imageID，可用于智能表格、智能文档等场景的图片字段。
> ⚠️ **重要**：`image_base64` 参数必须传入图片文件的实际 base64 编码数据，不要传入文件路径（如 `/path/to/image.png`）或 URL 地址。
**调用示例**
```json
{
  "image_base64": "iVBORw0KGgoAAAANSUhEUgAA...",
  "file_name": "photo.png"
}
```
**参数说明**
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `image_base64` | string | ✅ | 图片的 base64 编码内容，支持 PNG、JPG、GIF、BMP、WEBP 等常见格式，图片大小不超过 10MB。注意：必须传入实际 base64 编码数据（如 `iVBORw0KGgo...`），不要传入文件路径或 URL 地址 |
| `file_name` | string | ✅ | 图片文件名，用于识别图片类型，例如：`image.png`、`photo.jpg`，支持 `.png/.jpg/.jpeg/.gif/.bmp/.webp/.svg` 后缀 |
**返回值说明**
```json
{
  "image_id": "img_1234567890",
  "error": "",
  "trace_id": "trace_1234567890"
}
```
| 字段 | 类型 | 说明 |
|------|------|------|
| `image_id` | string | 上传成功后返回的图片 ID，有效期为一天，可用于智能表格、智能文档等场景的图片字段 |
| `error` | string | 错误信息，为空表示成功 |
| `trace_id` | string | 请求追踪 ID，用于问题排查 |
---

