# 跨域约定（单位、索引、颜色、标识）

踩过坑的通用规则，**所有域共用**。原文散落在四份引擎文档里，这里按主题合并。

## 文档标识

所有 docengine 工具都支持 `file_id` 与 `file_url` 二选一：
- `file_id` (string, 可选): 文档唯一标识符
- `file_url` (string, 可选): 腾讯文档链接（形如 `https://docs.qq.com/doc/<file_id>`）
> 💡 推荐优先沿用用户输入：用户给了链接就传 `file_url`，给了 ID 就传 `file_id`。
所有 slideengine 工具都支持通过 `file_id` 或 `file_url` 标识文档（二选一）：
- `file_id` (string): 文档唯一标识符，形如 `300000000$WKxxx`
- `file_url` (string): 腾讯文档的分享链接（形如 `https://docs.qq.com/slide/...`），服务端自动解析为 file_id

## 版本参数

部分 docengine 工具支持可选的 `version_info` 参数，用于指定基于哪个版本进行编辑（不传时默认基于最新版本操作）；**是否支持以各工具参数说明为准**：
- `version_info` (object, 可选):
  - `base_version` (int64, 可选): 基准版本号，通常使用上一步查询类接口（`doc.get_last_operable_pos`、`doc.get_outline`、`doc.resolve_document_structure`、`doc.find` 等）返回的 `version` 值，基于该版本继续编辑，确保编辑操作的连续性。值为 0 表示不指定。
  - `is_latest` (bool, 可选): 是否基于最新版本操作。设为 `true` 时忽略 `base_version`，直接在文档最新版本上编辑。
> 💡 连续多步编辑时，若目标工具支持 `version_info`，建议将上一步查询接口返回的 `version` 传入下一步的 `version_info.base_version`，以避免并发冲突。
所有 slideengine 工具都支持可选的 `version_info` 参数，用于指定基于哪个版本进行操作（不传时默认基于最新版本）：
  - `base_version` (int64, 可选): 基准版本号，通常使用上一步读类接口返回的 `version` 值。值为 0 表示不指定。
  - `is_latest` (bool, 可选): 是否基于最新版本操作。设为 `true` 时忽略 `base_version`。
> 💡 连续多步编辑时，建议将上一步接口返回的 `version` / `new_version` 传入下一步的 `version_info.base_version`，以避免并发冲突。

## 响应结构

编辑类 API 返回：
- `base_version` (int64): 文档的基准版本号
- `new_version` (int64): 编辑后的文档新版本号
- `err_msg` (string): 错误信息（成功时为空）
- `trace_id` (string): 调用链追踪 ID
查询类 API（如 find）返回：
- `read_result.version` (int64): 文档当前版本号
- `read_result.trace_id` (string): 调用链追踪 ID
---
编辑类（写类）API：
- 大部分写类工具返回空 Rsp 消息（实际编辑结果通过 MCP TextContent 中的 JSON 透出）
- 部分工具（如表格类）返回结构化响应，包含 `new_version` / `base_version` 等
读类 API 返回结构化数据，包含：
- `version` (int64): 文档当前版本号
- 业务数据字段

## 注意事项

- 仅支持 Word 文档类型（doc_type: word）
- `idx` 参数表示插入位置，从 0 开始计数
- 操作前需确保拥有文档的写入权限
- `replace_text` 的 `ranges` 参数中 `begin` 和 `end` 必须在文档有效范围内
- 替换文本的推荐流程：优先调用 `doc.resolve_document_structure` 基于 `text_preview` 定位；若无法可靠定位，再调用 `doc.find` 补充查找；确认后再用 `doc.replace_text` 精确替换。如果需要全部替换可直接使用 `doc.find_and_replace`
- **所有 `doc.*` 工具均支持 `file_id` / `file_url` 二选一**；若用户提供的是文档链接（形如 `https://docs.qq.com/doc/<file_id>`），可直接传 `file_url`，也可先解析出 `file_id` 再传入
- `version_info`（`base_version` / `is_latest`）并非所有工具都支持，连续多步编辑时若目标工具支持，建议将上一步查询返回的 `version` 传入下一步的 `version_info.base_version`，避免并发冲突
- `doc.get_last_operable_pos` 返回的 `position` 即为文档末尾可安全插入内容的位置
- 仅支持演示文稿（幻灯片/PPT）类型
- `page_index` 从 0 开始计数，第 1 页 = `page_index: 0`
- 坐标与尺寸单位为 **磅（pt）**，1pt = 12700 EMU
- 边框宽度单位为 **pt**（磅）；EMU 换算：`1 pt = 12700 EMU`
- 操作前需确保拥有文档的编辑权限
- 写类工具大部分返回空消息（实际结果通过 MCP TextContent 透出）
- 批量操作（`slide_add_shapes` / `slide_add_texts` / `slide_add_line_shapes`）比循环单个调用更高效，建议优先使用
- 连续多步编辑时，建议将上一步返回的 `version` / `new_version` 传入下一步的 `version_info.base_version`
- `slide_find_text` 全文搜索，`slide_find_replace_text` 按页替换
- 表格操作需要先通过 `slide_add_table` 获取 `shape_id`，后续所有行列操作都基于该 `shape_id`
- 动画类型的整数值通过 `slide_list_anim_types` 查询，不要硬编码
- 形状的 `shape_id` 通过读类接口（如 `slide_get_shape_info` / `slide_get_page_info`）获取
- 颜色值统一使用 6 位十六进制 RRGGBB 格式（不含 `#` 前缀）
- 图片插入推荐通过 tencent-docs MCP 的 `upload_image` 拿 `image_id`，避免大 base64 撑爆 MCP 单次传输
- **前置条件**：所有 smartsheet.* 工具都需要 `file_id` 和 `sheet_id`，操作前先调用 `smartsheet.list_tables` 获取 sheet_id
- **图片字段写入**：向图片类型字段（field_type=image）写入数据时，需先调用 `upload_image` 工具上传图片获取 `image_id`，再以 `[{"image_id": "xxx"}]` 格式填入字段值
- **字段类型不可变**：`update_fields` 时 `field_type` 不能修改，但必须传入原值；支持的字段类型详见字段类型枚举表
- **字段标题唯一**：同表内 `field_title` 不可重复；`add_fields` / `update_fields` 传入与现有字段相同的标题会返回带冲突详情的错误（含现有字段类型与 field_id），重命名字段前可先调用 `list_fields` 查看现有标题
- **记录字段值格式**：不同字段类型的值格式不同，详见上方"字段值格式参考"章节
- `node_id` 即 `file_id`：空间节点的 `node_id` 同时也是文档的 `file_id`
- 删除节点需谨慎：`delete_space_node` 默认仅删除当前节点（`remove_type=current`），使用 `all` 时会递归删除所有子节点
- 分页查询：`query_space_list` 每页 100 条，`query_space_node` 每页 20 条，使用 `has_next` 判断是否有更多数据，页码从 0 开始
- 同步接口，图片多或精度高时较慢，耐心等待不要重复触发
- 仅 1 张图且对质量敏感时，不要凑数传多张（单张有矫正增强）
- URL 下载失败时改用 base64 重试

## 页面索引

- `page_index` (integer): 幻灯片页索引，**从 0 开始计数**。第 1 页对应 `page_index = 0`。

## 形状标识

- `shape_id` (string): 形状的唯一 ID，通过 `slide_get_shape_info` / `slide_get_page_info` 等读类接口获取。

## 坐标与尺寸单位

- **坐标（x, y）和尺寸（w, h）**：单位为 **磅（pt）**，1pt = 12700 EMU。
- **边框宽度（border_width）**：单位为 **pt**（磅）
- **旋转角度（rotation）**：单位为 **度**
- **EMU 换算**：`1 pt = 12700 EMU`（用于直接传 EMU 的接口，如 `slide_set_slide_size`）
- **透明度（fill_alpha, border_alpha）**：取值 0~100000（与 OOXML 对齐，100000 表示完全不透明）；部分简化接口取值 0~100

## 颜色

颜色值统一使用 6 位十六进制 RRGGBB 格式（**不含** `#` 前缀），如 `FF0000` 表示纯红。

## 概念说明

| 概念 | 说明 |
|------|------|
| `file_id` | 智能表格文档的唯一标识符，每个文档有唯一的 file_id |
| `sheet_id` | 工作表 ID，一个智能表格文档可包含多个工作表 |
| `view_id` | 视图 ID，每个工作表可有多个视图（表格视图、看板视图等） |
| `field_id` | 字段 ID，对应表格的列 |
| `record_id` | 记录 ID，对应表格的行 |
**层级关系**：`file_id（文档）` → `sheet_id（工作表）` → `view_id（视图）` / `field_id（字段）` / `record_id（记录）`
---

## 图片输入

图片一律优先用公网 URL（`image_url`）；本地图片要先把文件变成可访问 URL。细节与限制见 `guides/ocr-guide.md`。

## 图片输入字段规则

`image_url` 与 `image_base64` **严格二选一**，不能同时填也不能都不填：
- `image_url`：公网 http(s) URL，必须后端可直接下载（不支持内网/需鉴权/过期签名地址）
- `image_base64`：纯 base64 字符串，**不接受** URL 或 `data:image/...;base64,` 前缀
---

## 返回结构与 URL 形态（实测）

- **两层返回**：有的工具把结果包在 `structuredContent.data` 里（如 `doc.create_with_markdown`），有的直接给字段（如 `sheet.get_sheet_info`）。**先看 `data`，没有就用本身。**
- **`file_url` 可能是协议相对**：doc 类返回 `//docs.qq.com/doc/<id>`，发给用户前补 `https:`；`manage.create_file` 返回的是绝对地址。
- **写操作常只回 `trace_id`**：`slide_add_*`、`sheet.set_range_value` 等成功后不回内容，必须用对应读取接口回读确认。
- **智能表格新建自带模板**：5 个字段 + 5 条示例记录，别当成「空表」。
- **授权分三档**：`docs:read` / `docs:write` / `docs:manage`。删除、改权限属 manage，当前 grant 不一定有。

## 记住这四条

- **`file_id` / `file_url` 二选一**：用户给链接就传 `file_url`。
- **异步一律查进度**：导入、导出、剪藏、AI 生成幻灯片，拿到任务号只是开始。
- **写操作会让位置漂移**：批量写从后往前，或每步重读结构。
- **页索引 0-based**；幻灯片坐标单位磅（pt）；颜色 6 位 hex 不带 `#`。
