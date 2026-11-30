# 实测校准记录（2026-11-30）

真机调用过的事实，优先级高于任何文档原文。表格里的「结论」就是本技能正文的依据。

## 已实测通过

| 工具 | 调用要点 | 返回结构 | 结论 |
|---|---|---|---|
| `get_user_info` | 无参数 | `{nick, user_id, avatar, trace_id}` | tier-1 判据成立 |
| `doc.create_with_markdown` | `base64_markdown` 必需、`title` 可选 | **`structuredContent.data`** 包一层：`{file_id, file_url, version}` | 一步建文档可用；`file_url` 是**协议相对**的 `//docs.qq.com/doc/<id>` |
| `sheet.get_sheet_info` | 只需 `file_id` | `{sheets:[{sheet_id, sheet_name, row_count, col_count, used_range}]}` | `sheet_id` 形如 `BB08J2`，从 `sheets[0].sheet_id` 取 |
| `sheet.set_range_value` | `values[]` 里每格 `{row, col, value_type, ...}` | `{error:"", trace_id}` | `value_type` 用 `STRING` / `NUMBER` 等枚举；行列 **0-based** |
| `sheet.get_cell_data` | `return_csv:true` + 行列范围 | `{csv_data, cells:[], error}` | CSV 直接可读：`名称,数值\n甲,42` |
| `manage.create_file` | `file_type` + `title`（≤36 字符） | `{file_id, url, type, title, space_id}` | 返回**绝对** url（与 doc 的协议相对不同） |
| `smartsheet.list_tables` | `file_id`（+`with_stats`） | `{sheets:[{sheet_id, title, field_count, record_count, views}]}` | **新建智能表自带 5 个字段（文本/数字/单选/日期/图片）和 5 条示例记录** |
| `smartsheet.add_fields` | `fields[]`：`field_title` + `field_type` + 对应 `property_*` | `{fields:[{field_id, field_title, field_type, property_*}]}` | 返回**生成的 field_id**；`property_number` 会自动补 `use_separate:false` |
| `smartsheet.add_records` | `records[].field_values[]`：文本用 `{text_value:{items:[{text,type:"text"}]}}`，数字用 `number_value` | `{records:[{record_id, field_values}]}` | 文本的 `type:"text"` 必填（缺了报 22015）；成功返回 `record_id` |
| `smartsheet.list_records` | `file_id` + `sheet_id`（+`limit`） | `{records:[{record_id, field_values}], total, has_more}` | `total` 含默认示例记录（新建表 5 条） |
| `slide_get_info` | `file_id` | `{slide_count, slide_ids:[...], w_pt, h_pt, w_emu, h_emu}` | **`slide_ids` 是字符串**（如 `000002`、`larw8f`），不是数字索引；16:9 默认 960×540 pt |
| `slide_add_slide` | `file_id` + `index`（0-based，省略=末尾）+ `layout_index` | 仅 `{trace_id}` | 只回 trace，新页要到 `slide_ids` 里确认 |
| `slide_add_texts` | `file_id` + `page_index` + `texts[]`（`x/y/w/h` 单位 pt） | 仅 `{trace_id}` | 单位是磅；`page_index` 是**序号**，不是 `slide_id` |
| `manage.export_file`（智能表） | `file_id` | `{task_id}` → `export_progress` → `{progress:100, file_url}` | **智能表可导出为 `.xlsx`**；文件名形如 `<id>.json.xlsx` |

## 实测受阻（重要）

| 工具 | 报错 | 含义 |
|---|---|---|
| `manage.delete_file` | `insufficient_scope: tool manage.delete_file requires scope docs:manage, current authorization only grants [docs:read docs:write]` | **当前授权范围不含删除**；这类操作必须先提升授权，重试无用 |

由此推断（**未逐条实测**）：所有标注需要 `docs:manage` 的写/管类工具（删除、改权限、空间节点删除等）在当前 grant 下都会同样失败。遇到时按 `errors.md` 的 insufficient_scope 处理，不要反复重试。

## 由此产生的硬规则

- **返回可能是两层**：先看 `structuredContent.data`，没有再取 `structuredContent` 本身。
- **`file_url` 要补协议**：doc 类返回 `//docs.qq.com/...`，发给用户前补 `https:`。
- **删除不等于写**：grant 分 `docs:read` / `docs:write` / `docs:manage`，删除属 manage。
- 测试文档清理失败时，如实告知用户文件名与链接，让用户自行删除，不要假装删掉了。
