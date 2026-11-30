# 智能表格 参数段

从官方参考文档裁剪而来（原文按工具章节撰写）。**共 14 条**，其中 27 条官方文档没有独立章节，参数请直接看 `load_tools` 返回的 schema。

> 这里的参数说明是原文照录，可能与服务器当前 schema 有版本差异；**调用前以加载后的工具定义为准**。

## `smartsheet.add_fields`

**功能**：批量新增字段（列），支持同时添加多个不同类型的字段。位置由 `before_field_id` 控制（插到该 field_id **之前**）；省略则与历史行为相同，追加到列末尾。
**使用场景**：
- 为工作表添加新列，如"优先级"（单选）、"截止日期"（日期）、"负责人"（用户）
- 初始化工作表结构
- 在指定已有列之前插入新列（须先 `list_fields` 取得目标 `field_id`）
**请求参数**：
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | ✅ | 智能表格文档的唯一标识符 |
| `sheet_id` | string | ✅ | 工作表 ID |
| `fields` | []FieldInfo | ✅ | 要添加的字段列表 |
**FieldInfo 参数说明**：
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `field_title` | string | ✅ | 字段标题（列名） |
| `field_type` | string | ✅ | 字段类型，枚举值见下方 |
| `before_field_id` | string | | 可选。插入到该 `field_id` 之前；省略则追加到列末尾。相同锚点的多个字段按数组顺序连续插入。仅 `add_fields` 生效，`update_fields` 忽略 |
| `property_text` | object | | 文本类型属性（无需额外配置） |
| `property_number` | object | | 数字类型属性 |
| `property_checkbox` | object | | 复选框类型属性 |
| `property_date_time` | object | | 日期时间类型属性 |
| `property_url` | object | | 超链接类型属性 |
| `property_select` | object | | 多选类型属性 |
| `property_single_select` | object | | 单选类型属性 |
| `property_progress` | object | | 进度类型属性 |
| `property_two_way_link_records` | object | | 双向关联类型属性；新增时 `sub_id`（目标子表 ID）必填，`back_field_id` 由服务端生成、仅在响应中返回 |
| `property_formula` | object | | 公式类型属性，包含 `formula_model`（由文本片段与列引用组成的表达式模型）与 `formatter`（展示格式） |
| `property_lookup` | object | | 查找引用类型属性；按关联查找（`upgrade_type=0`，需 `link_records_field_id`）或按条件查找（`upgrade_type=1`，需 `filter`） |
**返回字段**：
| 字段 | 类型 | 说明 |
|------|------|------|
| `fields` | array | 添加成功的字段列表（含 field_id） |
| `error` | string | 错误信息 |
| `trace_id` | string | 调用链追踪 ID |
**调用示例（添加多种类型字段）**：
```json

## `smartsheet.add_records`

**功能**：批量添加记录（行），支持同时添加多条记录数据。位置由每条记录的 `before_record_id` 控制（插到该 record_id **之前**）；省略则与历史行为相同，追加到表格末尾。
**使用场景**：
- 批量导入数据到工作表
- 添加新任务、新条目
- 从其他数据源同步数据
- 在指定已有行之前插入新行（须先 `list_records` 取得目标 `record_id`）
**请求参数**：
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | ✅ | 智能表格文档的唯一标识符 |
| `sheet_id` | string | ✅ | 工作表 ID |
| `records` | []AddRecord | ✅ | 要添加的记录列表 |
**AddRecord 结构**：
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `field_values` | []FieldValueEntry | ✅ | 字段值列表，每个元素包含 `field`（字段标题）和对应的值（oneof），格式见下方 |
| `before_record_id` | string | | 可选。插入到该 `record_id` 之前；省略则追加到末尾。相同锚点的多条记录按数组顺序连续插入 |
**返回字段**：
| 字段 | 类型 | 说明 |
|------|------|------|
| `records` | array | 添加成功的记录列表（含 record_id） |
| `error` | string | 错误信息 |
| `trace_id` | string | 调用链追踪 ID |
**调用示例**：
```json
{
  "file_id": "your_file_id",
  "sheet_id": "sheet_abc123",
  "records": [
      {
        "field_values": [
          {"field": "任务名称", "text_value": {"items": [{"text": "完成需求文档", "type": "text"}]}},
          {"field": "优先级", "option_value": {"items": [{"text": "高"}]}},
          {"field": "截止日期", "string_value": "1720000000000"},
          {"field": "完成进度", "number_value": 30},
          {"field": "是否完成", "bool_value": false}

## `smartsheet.add_table`

**功能**：在文档中新增工作表，支持设置工作表名称和初始配置。
**使用场景**：
- 在已有智能表格文档中添加新的工作表（如新增"2024年Q2"工作表）
- 按业务模块拆分数据到不同工作表
**请求参数**：
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | ✅ | 智能表格文档的唯一标识符 |
| `properties` | object | ✅ | 工作表属性配置 |
| `properties.sheet_id` | string | ✅ | 工作表名称（注意：此字段实际含义为工作表名称） |
| `properties.title` | string | | 工作表标题 |
| `properties.index` | uint32 | | 工作表下标（位置） |
**返回字段**：
| 字段 | 类型 | 说明 |
|------|------|------|
| `properties` | object | 新创建工作表的属性信息 |
| `properties.sheet_id` | string | 工作表名称 |
| `properties.title` | string | 工作表标题 |
| `properties.index` | uint32 | 工作表下标 |
| `error` | string | 错误信息 |
| `trace_id` | string | 调用链追踪 ID |
**调用示例**：
```json
{
  "file_id": "your_file_id",
  "properties": {
    "sheet_id": "新工作表",
    "title": "2024年Q2数据",
    "index": 1
  }
}
```
---

## `smartsheet.add_view`

**功能**：在工作表中新增视图，支持自定义视图名称和类型。
**使用场景**：
- 为工作表创建看板视图，按状态分组展示任务
- 创建多个表格视图，分别展示不同筛选条件的数据
- 为 gantt/calendar 视图配置起止日期字段
- 创建 query 查询页视图，供外部按条件查询记录
**请求参数**：
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | ✅ | 智能表格文档的唯一标识符 |
| `sheet_id` | string | ✅ | 工作表 ID |
| `view_title` | string | ✅ | 视图标题 |
| `view_type` | string | ✅ | 视图类型：grid-表格，kanban-看板，gallery-画廊，gantt-甘特，calendar-日历，form-表单，query-查询页 |
| `view_config` | object | 条件必填 | 视图配置；gantt/calendar 必须提供起止日期字段，query 必须提供 query 配置 |
**view_config 结构**：
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `start_date_field_id` | string | gantt/calendar 必填 | 开始日期字段ID，须为 dateTime 类型字段 |
| `end_date_field_id` | string | gantt/calendar 必填 | 结束日期字段ID，须为 dateTime 类型字段 |
| `query` | object | query 必填 | 查询页配置，见下方 query 配置结构 |
**query 配置结构（view_type 为 query 时必填）**：
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `title` | string | | 查询页标题；为空时使用视图标题 |
| `condition_fields` | array | | 查询条件字段配置，field_id 必填且不可重复 |
| `result_title` | string | | 查询结果页标题；为空时使用视图标题 |
| `result_fields` | array | ✅ | 查询结果字段配置，field_id 必填且不可重复，至少一个字段 visible 为 true |
| `sticky_field_id` | string | ✅ | 查询结果置顶字段ID，须为工作表中已存在的字段ID |
| `query_frequency_unit` | int | | 查询频率限制单位：0-不限，1-总次数，2-每月，3-每周，4-每天 |
| `query_frequency_limit` | int | | 查询频率限制次数，必须大于等于 0 |
**返回字段**：
| 字段 | 类型 | 说明 |
|------|------|------|
| `view_id` | string | 新创建的视图 ID |
| `view_title` | string | 视图标题 |
| `view_type` | string | 视图类型 |

## `smartsheet.delete_fields`

**功能**：批量删除字段（列），支持同时删除多个字段。
**使用场景**：
- 删除不再需要的列
- 清理冗余字段
**请求参数**：
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | ✅ | 智能表格文档的唯一标识符 |
| `sheet_id` | string | ✅ | 工作表 ID |
| `field_ids` | []string | ✅ | 要删除的字段 ID 数组 |
**返回字段**：
| 字段 | 类型 | 说明 |
|------|------|------|
| `error` | string | 错误信息 |
| `trace_id` | string | 调用链追踪 ID |
**调用示例**：
```json
{
  "file_id": "your_file_id",
  "sheet_id": "sheet_abc123",
  "field_ids": ["field_id_001", "field_id_002"]
}
```
---

## `smartsheet.delete_records`

**功能**：批量删除记录（行），支持同时删除多条指定的记录。
**使用场景**：
- 删除已完成或过期的任务记录
- 清理测试数据
- 批量删除多条记录
**请求参数**：
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | ✅ | 智能表格文档的唯一标识符 |
| `sheet_id` | string | ✅ | 工作表 ID |
| `record_ids` | []string | ✅ | 要删除的记录 ID 列表 |
**返回字段**：
| 字段 | 类型 | 说明 |
|------|------|------|
| `error` | string | 错误信息 |
| `trace_id` | string | 调用链追踪 ID |
**调用示例**：
```json
{
  "file_id": "your_file_id",
  "sheet_id": "sheet_abc123",
  "record_ids": ["record_id_001", "record_id_002", "record_id_003"]
}
```
---

## `smartsheet.delete_table`

### 功能说明
删除 Word 文档中的整张表格。`idx` 只需传表格内任意位置（包括表头/表尾占位、任一单元格位置）。删除后表格后面的内容位置会发生偏移，请谨慎使用，需要先获取用户确认再使用。
### 调用示例
```json
{
  "file_id": "doc_1234567890",
  "idx": 25
}
```
### 参数说明
- `file_id` (string, 可选): 文档唯一标识符，与 `file_url` 二选一
- `file_url` (string, 可选): 腾讯文档的文档链接，与 `file_id` 二选一
- `idx` (integer, 必填): 表格内任意位置索引，可以是 tblBegin / tblEnd 占位本身、也可以是任一单元格的起始位置；后端会自动反查整张表范围
- `version_info` (object, 可选): 版本参数，详见《通用说明 > 版本参数》
### 返回值说明
```json
{
  "base_version": 1,
  "new_version": 2,
  "trace_id": "trace_1234567890",
  "err_msg": ""
}
```
---

## `smartsheet.delete_view`

**功能**：删除指定的视图，支持批量删除多个视图。
**使用场景**：
- 删除不再使用的视图
- 批量清理多余视图
**请求参数**：
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | ✅ | 智能表格文档的唯一标识符 |
| `sheet_id` | string | ✅ | 工作表 ID |
| `view_ids` | []string | ✅ | 要删除的视图 ID 列表 |
**返回字段**：
| 字段 | 类型 | 说明 |
|------|------|------|
| `error` | string | 错误信息 |
| `trace_id` | string | 调用链追踪 ID |
**调用示例**：
```json
{
  "file_id": "your_file_id",
  "sheet_id": "sheet_abc123",
  "view_ids": ["view_id1", "view_id2"]
}
```
---

## `smartsheet.list_fields`

**功能**：列出工作表的所有字段，返回字段基本信息和类型配置。
**使用场景**：
- 查看工作表有哪些列（字段）及其类型
- 获取 field_id 以便后续更新或删除字段
- 在写入记录前，先了解字段结构和类型
**请求参数**：
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | ✅ | 智能表格文档的唯一标识符 |
| `sheet_id` | string | ✅ | 工作表 ID |
| `view_id` | string | | 视图 ID，按视图筛选字段 |
| `field_ids` | []string | | 指定字段 ID 数组 |
| `field_titles` | []string | | 指定字段标题数组 |
| `offset` | uint32 | | 偏移量，初始值为 0 |
| `limit` | uint32 | | 分页大小，最大 100；不填或为 0 时，总数 >100 返回 100 条，否则返回全部 |
**返回字段**：
| 字段 | 类型 | 说明 |
|------|------|------|
| `total` | uint32 | 符合条件的字段总数 |
| `has_more` | bool | 是否还有更多项 |
| `next` | uint32 | 下一页偏移量 |
| `fields` | array | 字段列表，详见 FieldInfo 结构 |
**FieldInfo 结构**：
| 字段 | 类型 | 说明 |
|------|------|------|
| `field_id` | string | 字段唯一 ID |
| `field_title` | string | 字段标题（列名） |
| `field_type` | string | 字段类型，枚举值见下方 |
| `property_*` | object | 字段属性，根据 field_type 不同而不同 |
**调用示例**：
```json
{
  "file_id": "your_file_id",
  "sheet_id": "sheet_abc123"
}
```

## `smartsheet.list_records`

**功能**：分页列出工作表记录（行），支持排序和按字段筛选。
**使用场景**：
- 读取工作表中的数据
- 按特定字段排序查看数据
- 分页获取大量数据
**请求参数**：
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | ✅ | 智能表格文档的唯一标识符 |
| `sheet_id` | string | ✅ | 工作表 ID |
| `view_id` | string | | 视图 ID，按视图筛选记录 |
| `record_ids` | []string | | 指定记录 ID 数组，精确查询 |
| `field_titles` | []string | | 只返回指定字段标题的值，不填则返回全部字段 |
| `sort` | []Sort | | 排序配置 |
| `offset` | uint32 | | 偏移量，初始值为 0 |
| `limit` | uint32 | | 分页大小，最大 100；不填或为 0 时，总数 >100 返回 100 条，否则返回全部 |
**Sort 排序配置**：
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `field_title` | string | ✅ | 需要排序的字段标题 |
| `desc` | bool | | 是否降序，默认 false（升序） |
**返回字段**：
| 字段 | 类型 | 说明 |
|------|------|------|
| `total` | uint32 | 符合条件的记录总数 |
| `has_more` | bool | 是否还有更多项 |
| `next` | uint32 | 下一页偏移量 |
| `records` | array | 记录列表，详见 RecordInfo 结构 |
| `error` | string | 错误信息 |
| `trace_id` | string | 调用链追踪 ID |
**RecordInfo 结构**：
| 字段 | 类型 | 说明 |
|------|------|------|
| `record_id` | string | 记录唯一 ID |
| `field_values` | array | 字段值列表，每个元素为 FieldValueEntry，包含 `field`（字段标题）和对应的值（oneof） |
**FieldValueEntry 结构**：

## `smartsheet.list_tables`

**功能**：列出文档下的所有工作表，返回工作表基本信息列表。
**使用场景**：
- 查看一个智能表格文档中有哪些工作表
- 获取 sheet_id 以便后续操作字段、记录、视图
**请求参数**：
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | ✅ | 智能表格文档的唯一标识符 |
**返回字段**：
| 字段                    | 类型 | 说明 |
|-----------------------|------|------|
| `sheets`              | array | 工作表列表 |
| `sheets[].sheet_id`   | string | 工作表唯一标识符 |
| `sheets[].title`      | string | 工作表名称 |
| `sheets[].is_visible` | bool | 工作表可见性 |
| `error`               | string | 错误信息，操作失败时返回 |
| `trace_id`            | string | 调用链追踪 ID |
**调用示例**：
```json
{
  "file_id": "your_file_id"
}
```
**返回示例**：
```json
{
  "sheets": [
    {
      "sheet_id": "sheet_abc123",
      "title": "任务列表",
      "is_visible": true
    },
    {
      "sheet_id": "sheet_def456",
      "title": "已归档",
      "is_visible": false

## `smartsheet.list_views`

**功能**：列出工作表下的所有视图，返回视图基本信息和配置。
**使用场景**：
- 查看工作表有哪些视图（表格视图、看板视图）
- 获取 view_id 以便按视图筛选记录或字段
**请求参数**：
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | ✅ | 智能表格文档的唯一标识符 |
| `sheet_id` | string | ✅ | 工作表 ID |
| `view_ids` | []string | | 需要查询的视图 ID 数组，不填则返回全部 |
| `offset` | uint32 | | 分页查询偏移量，默认 0 |
| `limit` | uint32 | | 分页大小，最大 100 |
**返回字段**：
| 字段 | 类型 | 说明 |
|------|------|------|
| `views` | array | 视图列表 |
| `views[].view_id` | string | 视图唯一标识符 |
| `views[].view_name` | string | 视图名称 |
| `views[].view_type` | string | 视图类型，枚举值见下方 |
| `total` | uint32 | 符合条件的视图总数 |
| `hasMore` | bool | 是否还有更多项 |
| `next` | uint32 | 下一页偏移量 |
| `error` | string | 错误信息 |
| `trace_id` | string | 调用链追踪 ID |
**视图类型枚举值**：
| 值 | 说明 |
|----|------|
| `grid` | 表格视图 |
| `kanban` | 看板视图 |
**调用示例**：
```json
{
  "file_id": "your_file_id",
  "sheet_id": "sheet_abc123",
  "offset": 0,
  "limit": 20

## `smartsheet.update_fields`

**功能**：批量更新字段属性，支持修改字段名称和配置信息。
**使用场景**：
- 修改字段标题（列名）
- 更新单选/多选字段的选项列表
- 修改数字字段的精度配置
> ⚠️ **注意**：`field_type`（字段类型）不允许被更新，但更新时必须传入原字段类型值。
**请求参数**：
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | ✅ | 智能表格文档的唯一标识符 |
| `sheet_id` | string | ✅ | 工作表 ID |
| `fields` | []FieldInfo | ✅ | 要更新的字段列表，必须包含 field_id |
**返回字段**：
| 字段 | 类型 | 说明 |
|------|------|------|
| `fields` | array | 更新成功的字段列表 |
| `error` | string | 错误信息 |
| `trace_id` | string | 调用链追踪 ID |
**调用示例（修改字段标题和选项）**：
```json
{
  "file_id": "your_file_id",
  "sheet_id": "sheet_abc123",
  "fields": [
      {
        "field_id": "field_id_001",
        "field_title": "任务状态",
        "field_type": "singleSelect",
        "property_single_select": {
          "options": [
            { "text": "待处理", "style": 7 },
            { "text": "进行中", "style": 3 },
            { "text": "已完成", "style": 4 },
            { "text": "已取消", "style": 1 }
          ]
        }

## `smartsheet.update_records`

**功能**：批量更新记录，支持修改多条记录的字段值。
**使用场景**：
- 更新任务状态、进度
- 修改记录中的某些字段值
- 批量修改多条数据
**请求参数**：
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | ✅ | 智能表格文档的唯一标识符 |
| `sheet_id` | string | ✅ | 工作表 ID |
| `records` | []RecordInfo | ✅ | 要更新的记录列表，必须包含 record_id |
**RecordInfo 参数说明**：
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `record_id` | string | ✅ | 记录 ID，标识要更新哪条记录 |
| `field_values` | []FieldValueEntry | ✅ | 要更新的字段值列表，每个元素包含 `field`（字段标题）和对应的值 |
**返回字段**：
| 字段 | 类型 | 说明 |
|------|------|------|
| `error` | string | 错误信息 |
| `trace_id` | string | 调用链追踪 ID |
**调用示例**：
```json
{
  "file_id": "your_file_id",
  "sheet_id": "sheet_abc123",
  "records": [
      {
        "record_id": "record_id_001",
        "field_values": [
          {"field": "完成进度", "number_value": 100},
          {"field": "是否完成", "bool_value": true},
          {"field": "优先级", "option_value": {"items": [{"text": "高"}]}}
        ]
      }
    ]

