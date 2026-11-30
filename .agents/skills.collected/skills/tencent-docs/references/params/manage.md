# 文件管理 参数段

从官方参考文档裁剪而来（原文按工具章节撰写）。**共 18 条**，其中 0 条官方文档没有独立章节，参数请直接看 `load_tools` 返回的 schema。

> 这里的参数说明是原文照录，可能与服务器当前 schema 有版本差异；**调用前以加载后的工具定义为准**。

## `manage.async_import`

**功能**：异步导入文档，传入`file_size`、`task_id`、`file_key`、`file_name`、`file_md5` 触发异步导入，返回 `task_id`。前置条件：需先调用 `manage.pre_import` 获取上传链接和 `file_key`，并将文件上传到COS后再调用此接口。
**使用场景**：
- 配合 `manage.pre_import` 完成两步导入
**请求参数**：
| 参数 | 类型 | 必填 | 说明 |
|------|------|-----|------|
| `file_key` | string | ✅ | 文件唯一标识，由 `manage.pre_import` 返回 |
| `file_name` | string | ✅ | 文件名称（含后缀），需与 `pre_import` 时传入的一致 |
| `file_md5` | string | ✅ | 文件的MD5哈希值，需与 `pre_import` 时传入的一致 |
| `file_size` | integer | ✅ | 文件大小，单位为字节(bytes)，如 `36752` |
| `task_id` | string | ✅ | 导入任务ID，由 `manage.pre_import` 返回 |
**返回字段**：
| 字段 | 类型 | 说明 |
|------|------|------|
| `task_id` | string | 导入任务 ID，请使用 `manage.import_progress` 轮询导入进度 |
**调用示例**：
```json
{
  "file_key": "import/abc123def456",
  "file_name": "report.docx",
  "file_md5": "a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4",
  "file_size": 36752,
  "task_id": "drivetask_414b0637da6b4eb097acc6d43e337e1c"
}
```
**返回示例**：
```json
{
  "task_id": "144115210435508643_e52cf886-5eae-e61c-c828-a0dddb59703d",
}
```
---

## `manage.copy_file`

**功能**：为指定文档生成一个副本文档，副本文档的权限为仅我可查看。
**使用场景**：
- 基于现有文档创建副本，用于修改或备份
- 将文档复制到指定文件夹下
**请求参数**：
| 参数 | 类型 | 必填 | 说明 |
|------|------|-----|------|
| `file_id` | string | ✅ | 文档ID |
| `title` | string |  | 新文档标题，新文档标题长度不能超过36个字符 |
| `folder_id` | string |  | 新文档所在目录的唯一标识，默认为当前文件所在的文件夹 |
**返回字段**：
| 字段 | 类型 | 说明 |
|------|------|------|
| `id` | string | 副本文档ID |
| `title` | string | 副本文档名称 |
| `url` | string | 副本文档链接 |
**调用示例（生成副本到当前目录）**：
```json
{
  "file_id": "DtDywXFgYFru"
}
```
**调用示例（生成副本到指定目录并重命名）**：
```json
{
  "file_id": "DtDywXFgYFru",
  "title": "项目计划-副本",
  "folder_id": "folder_abc123"
}
```
**返回示例**：
```json
{
  "id": "DtDywXFgYFru_copy",
  "title": "项目计划-副本",
  "url": "https://docs.qq.com/doc/DtDywXFgYFru_copy",

## `manage.create_file`

**功能**：创建腾讯云文档，支持创建多种类型的文档。
**使用场景**：
- 在指定文件夹下创建新的在线文档（如文档、表格、幻灯片等）
- 传入 `space_id` 时，在知识库空间中创建文档节点（兼容 `create_space_node` 能力）
**请求参数**：
| 参数 | 类型 | 必填 | 说明 |
|------|------|-----|------|
| `title` | string | ✅ | 文件标题，长度不超过36字符 |
| `file_type` | string | ✅ | 文件类型，详见下方取值说明 |
| `parent_id` | string |  | 父节点ID。不传 `space_id` 时表示个人文件夹唯一标识；传入 `space_id` 时表示空间父节点ID；为空则在个人首页或空间根路径创建 |
| `space_id` | string |  | 知识库空间ID，传入时在空间中创建节点，不传时在个人首页中创建文件 |
| `link_node` | object |  | 空间链接节点配置信息，`file_type` 为 `wikilink` 时必填，包含 `link_url`（必填）和 `link_description` |
**file_type 取值说明**：
| 值              | 含义     | 支持场景 |
|-----------------|----------|---------|
| `smartcanvas`   | 智能文档  | 个人首页 / 空间 |
| `doc`           | Word     | 个人首页 / 空间 |
| `sheet`         | 表格     | 个人首页 / 空间 |
| `form`          | 收集表   | 个人首页 / 空间 |
| `slide`         | 幻灯片   | 个人首页 / 空间 |
| `mind`          | 思维导图  | 个人首页 / 空间 |
| `flowchart`     | 流程图   | 个人首页 / 空间 |
| `smartsheet`    | 智能表格  | 个人首页 / 空间 |
| `folder`        | 文件夹   | 个人首页 / 空间 |
| `wikilink`      | 空间链接  | 仅空间（需传 `space_id`） |
**返回字段**：
| 字段 | 类型 | 说明 |
|------|------|------|
| `file_id` | string | 文件ID（文档ID、文件夹ID 或空间内节点ID） |
| `title` | string | 文件名称 |
| `url` | string | 文件链接 |
| `type` | string | 文件类型 |
| `space_id` | string | 空间ID，在空间内创建文件时返回 |
| `error` | string | 错误信息（如有） |
**调用示例**：
```json

## `manage.delete_file`

**功能**：删除首页列表文件到回收站，或删除空间内的节点文件。
**使用场景**：
- 删除首页中的源文件、共享文件或浏览记录
- 删除空间内的节点（支持仅删除当前节点或递归删除所有子节点）
**请求参数**：
| 参数 | 类型 | 必填 | 说明 |
|------|------|-----|------|
| `file_id` | string | ✅ | 文件ID |
| `delete_type` | string |  | **仅对首页文件有效**，首页文件所属的列表类型：`origin`-源文件（默认），`recent`-浏览记录 |
| `remove_type` | string |  | **仅对空间节点有效**，空间节点删除类型：`current`（默认）仅删除当前节点，子节点自动挂载到上级节点；`all` 删除当前节点及其所有子节点（⚠️ 谨慎使用，会递归删除所有子节点） |
**delete_type 取值说明（首页文件）**：
| 值 | 含义 |
|----|------|
| `origin` | 源文件（默认） |
| `recent` | 浏览记录 |
**remove_type 取值说明（空间节点）**：
| 值 | 含义 |
|----|------|
| `current` | 仅删除当前节点，子节点自动挂载到上级节点（默认） |
| `all` | 删除当前节点及其所有子节点（⚠️ 谨慎使用） |
> ⚠️ **注意**：`delete_type` 和 `remove_type` 分别对应不同场景，首页文件使用 `delete_type`，空间节点使用 `remove_type`，两者不可混用。
**调用示例（删除首页源文件）**：
```json
{
  "file_id": "doc_abc123",
  "delete_type": "origin"
}
```
**调用示例（删除空间节点，仅删除当前节点）**：
```json
{
  "file_id": "node_abc123",
  "remove_type": "current"
}
```
**调用示例（删除空间节点及所有子节点）**：

## `manage.export_file`

**功能**：根据云文档 ID 发起导出任务，返回导出任务 ID。需配合 `manage.export_progress` 轮询查询导出进度（建议间隔3-5秒），导出完成后获取file_url下载链接（带签名的临时URL，有效期约30分钟）。
**使用场景**：
- 将云端在线文档导出为本地 docx/xlsx/pptx 文件
- 备份云文档到本地
**请求参数**：
| 参数 | 类型 | 必填 | 说明 |
|------|------|-----|------|
| `file_id` | string | ✅ | 云文档 ID |
**返回字段**：
| 字段 | 类型 | 说明 |
|------|------|------|
| `task_id` | string | 导出任务 ID，用于查询导出进度 |
**调用示例**：
```json
{
  "file_id": "DAJpzYoLEpWS"
}
```
**返回示例**：
```json
{
  "task_id": "144115210435508643_0e15f9be-a2ed-b40a-27c2-10561b7c5072",
  "trace_id": "trace_xyz"
}
```
---

## `manage.export_progress`

**功能**：根据导出任务 `task_id` 查询导出进度。每隔3-5秒轮询一次，当progress=100时表示导出完成，此时返回file_url（带签名的临时下载链接，有效期约30分钟）。
**使用场景**：
- 调用 `manage.export_file` 后轮询查询导出状态
- 导出完成后获取文件下载 URL，通过 curl 等工具下载到本地
**请求参数**：
| 参数 | 类型 | 必填 | 说明 |
|------|------|-----|------|
| `task_id` | string | ✅ | 导出任务 ID（由 `manage.export_file` 返回） |
**返回字段**：
| 字段 | 类型 | 说明 |
|------|------|------|
| `progress` | integer | 导出进度百分比（0-100），100表示导出完成 |
| `status` | string | 任务状态 |
| `file_name` | string | 导出的文件名 |
| `file_url` | string | 文件下载链接（导出完成后返回，带签名的临时URL，有效期约30分钟） |
| `error` | string | 错误信息（失败时返回） |
**调用示例**：
```json
{
  "task_id": "144115210435508643_0e15f9be-a2ed-b40a-27c2-10561b7c5072"
}
```
**返回示例（进行中）**：
```json
{
  "progress": 50,
  "trace_id": "trace_xyz"
}
```
**返回示例（完成）**：
```json
{
  "progress": 100,
  "file_name": "mcp_import.docx",
  "file_url": "https://docs-import-export-xxx.cos.ap-guangzhou.myqcloud.com/export/docx/...",
  "trace_id": "trace_xyz"

## `manage.folder_list`

**功能**：拉取指定目录下的文件与文件夹列表。
**使用场景**：
- 查看根目录或指定文件夹下的所有文件和子文件夹
- 在创建文档前先获取目标文件夹的 ID
- 浏览用户的云文档目录结构
**请求参数**：
| 参数 | 类型 | 必填 | 说明 |
|------|------|-----|------|
| `folder_id` | string |  | 文件夹ID，默认为空，表示查询根目录下的文件 |
| `start` | integer |  | 查询记录的起始位置，默认为0 |
**返回字段**：
| 字段 | 类型 | 说明 |
|------|------|------|
| `list[].id` | string | 文件/文件夹 ID |
| `list[].title` | string | 文件/文件夹标题 |
| `list[].url` | string | 文件链接 |
| `list[].is_folder` | boolean | 是否为文件夹，`true` 表示文件夹，`false` 表示文件 |
| `finish` | boolean | 列表分页是否查完，`false` 表示还有分页未查到，`true` 表示所有分页都查询完成 |
**调用示例（查询根目录）**：
```json
{}
```
**调用示例（查询指定文件夹）**：
```json
{
  "folder_id": "folder_abc123",
  "start": 0
}
```
**返回示例**：
```json
{
  "list": [
    {
      "id": "folder_001",
      "title": "项目文档",

## `manage.get_privilege`

**功能**：根据文档ID或空间ID查询文档/空间权限策略。返回当前的权限设置，仅支持返回 0（私密文档）、1（部分成员可见）、2（所有人可读）、3（所有人可编辑）四种权限场景，其他权限类型暂不支持。
**使用场景**：
- 查看文档或空间当前的权限状态，决定是否需要调整
- 在设置权限前先查询当前状态，避免重复设置
- 确认文档/空间分享权限是否符合预期
**请求参数**：
| 参数 | 类型 | 必填 | 说明 |
|------|------|-----|------|
| `file_id` | string | ✅ | 文档ID 或 空间ID |
**返回字段**：
| 字段 | 类型 | 说明 |
|------|------|------|
| `file_id` | string | 文档ID |
| `policy` | uint32 | 权限策略，0-私密文档，1-部分成员可见，2-所有人可读，3-所有人可编辑 |
**policy 返回值说明**：
| 值 | 含义 | 说明 |
|----|------|------|
| 0 | 私密文档 | 仅文档所有者可访问 |
| 1 | 部分成员可见 | 仅指定的协作者可访问 |
| 2 | 所有人可读 | 任何获得链接的人都可以查看文档 |
| 3 | 所有人可编辑 | 任何获得链接的人都可以编辑文档 |
> ⚠️ **注意**：当前仅支持返回上述四种权限场景（0/1/2/3），如果文档设置了其他权限类型（如所有人可执行、所有人可标注等），将返回错误。
**调用示例**：
```json
{
  "file_id": "DtDywXFgYFru"
}
```
**返回示例**：
```json
{
  "file_id": "DtDywXFgYFru",
  "policy": 2
}
```
---

## `manage.import_progress`

**功能**：根据导入任务 `task_id` 查询导入进度。每隔3-5秒轮询一次，当progress=100时表示导入完成，此时返回file_id和file_url。
**使用场景**：
- 调用 `manage.async_import` 后轮询查询导入状态
- 导入完成后获取生成的云文档 ID 和访问链接
**请求参数**：
| 参数 | 类型 | 必填 | 说明 |
|------|------|-----|------|
| `task_id` | string | ✅ | 导入任务 ID（由 `manage.async_import` 返回） |
**返回字段**：
| 字段 | 类型 | 说明 |
|------|------|------|
| `progress` | integer | 导入进度百分比（0-100） |
| `status` | string | 任务状态 |
| `file_id` | string | 导入完成后的云文档 ID |
| `file_name` | string | 文档名称 |
| `file_url` | string | 文档访问链接 |
| `error` | string | 错误信息（失败时返回） |
**调用示例**：
```json
{
  "task_id": "drivetask_414b0637da6b4eb097acc6d43e337e1c"
}
```
**返回示例（进行中）**：
```json
{
  "progress": 25,
  "trace_id": "trace_xyz"
}
```
**返回示例（完成）**：
```json
{
  "progress": 100,
  "file_id": "DjVlDHwqVVzs",
  "file_name": "report",

## `manage.move_file`

**功能**：将文件移动到首页指定的文件夹下。
**使用场景**：
- 将文件移动到首页根目录
- 将文件移动到首页某个文件夹下
> ⚠️ **注意**：此工具仅适用于**首页**文件夹，若目标位置在空间内，请使用 `manage.move_file_to_space`。
**请求参数**：
| 参数 | 类型 | 必填 | 说明 |
|------|------|-----|------|
| `file_id` | string | ✅ | 文件ID |
| `target_folder_id` | string | ✅ | 移动的目标文件夹唯一标识，默认为 `/` 代表首页根目录 |
**调用示例**：
```json
{
  "file_id": "doc_abc123",
  "target_folder_id": "folder_xyz"
}
```
**返回示例**：
```json
{
  "trace_id": "trace_xyz"
}
```
---

## `manage.move_file_to_space`

**功能**：将文件移动到空间内指定节点下。
**使用场景**：
- 将首页文件移动到某个知识库空间
- 将文件移动到空间内的某个文件夹节点下
> ⚠️ **注意**：此工具仅适用于**空间**内的移动，若目标位置在首页，请使用 `manage.move_file`。
**请求参数**：
| 参数 | 类型 | 必填 | 说明 |
|------|------|-----|------|
| `file_id` | string | ✅ | 文件ID |
| `space_id` | string | ✅ | 移动的目标空间唯一标识 |
| `target_parent_id` | string |  | 移动的目标空间节点唯一标识，为空时代表空间根目录 |
**调用示例**：
```json
{
  "file_id": "doc_abc123",
  "space_id": "space_xyz",
  "target_parent_id": "node_parent_001"
}
```
**返回示例**：
```json
{
  "trace_id": "trace_xyz"
}
```
---

## `manage.pre_import`

参数（示例值，实际以 schema 为准）：

```json
{"file_name": "<打包文件名>", "file_size": <AIPAGE_SIZE>, "file_md5": "<AIPAGE_MD5>"}
```
返回字段中需要：`upload_url`、`file_key`、`task_id`。
> 本技能不含 `import_file.sh`（依赖 mcporter）；请按 `manage.pre_import` → HTTP PUT → `manage.async_import` → `manage.import_progress` 四步执行。
> 打包脚本在本技能 `scripts/aipage_pack.js`；打包后用上面四步调用工具完成上云。

## `manage.query_file_info`

**功能**：查询在线腾讯文档基础信息，支持查询文档状态、文档创建人、创建时间、最后修改人、最后修改时间、文档 owner 等信息，支持判断是否为文件夹以及是否为空间内文件。
**使用场景**：
- 查询文档的基本元数据（类型、创建人、修改时间等）
- 判断某个 file_id 是否属于空间内文件（通过返回的 `space_id` 是否为空判断）
- 判断某个 file_id 是否为文件夹
- 在移动文件前查询目标节点的归属（首页 or 空间）
**请求参数**：
| 参数 | 类型 | 必填 | 说明 |
|------|------|-----|------|
| `file_id` | string | ✅ | 文档ID |
**返回字段**：
| 字段 | 类型 | 说明 |
|------|------|------|
| `file_id` | string | 文档ID |
| `title` | string | 文档名称 |
| `url` | string | 文档访问链接 |
| `type` | string | 文档类型，如 `doc`、`sheet`、`slide`、`smartcanvas`、`smartsheet`、`mind`、`flowchart` 等 |
| `status` | string | 文档状态 |
| `create_time` | uint64 | 文档创建时间，Unix 时间戳（秒） |
| `create_name` | string | 文档创建人名称 |
| `last_modify_time` | uint64 | 文档最后修改时间，Unix 时间戳（秒） |
| `last_modify_name` | string | 文档最后修改人名称 |
| `owner_name` | string | 文档 owner 的名称 |
| `space_id` | string | 空间ID，为空时表示首页文档，否则返回文档所在的空间ID |
| `is_folder` | boolean | 是否是文件夹 |
**调用示例**：
```json
{
  "file_id": "DtDywXFgYFru"
}
```
**返回示例**：
```json
{
  "file_id": "DtDywXFgYFru",
  "title": "项目计划",

## `manage.query_folder_meta`

**功能**：查询指定文件夹的元信息（meta），支持根据 folderID 查询。
**使用场景**：
- 查询某个文件夹的详细信息（名称、创建时间等）
- 验证文件夹 ID 是否有效
**请求参数**：
| 参数 | 类型 | 必填 | 说明 |
|------|------|-----|------|
| `folder_id` | string | ✅ | 文件夹ID |
**调用示例**：
```json
{
  "folder_id": "folder_abc123"
}
```
---

## `manage.recent_online_file`

**功能**：查询云文档最近浏览页文档列表
**使用场景**：
- 用户查询最近查看或者编辑过的文档列表
**请求参数**：
| 参数 | 类型 | 必填 | 说明             |
|------|------|-----|----------------|
| `num` | uint32 | ✅ | 当前查询页码数，从1开始   |
| `count` | uint32 |  | 分页条数，默认为100，每页最多查询的记录数量   |
| `order_by` | uint32 |  | 排序方式：0-按文档查看时间排序（默认），1-按文件修改时间排序，2-按文档名称排序   |
**返回字段**：
| 字段                  | 类型     | 说明   |
|---------------------|--------|------|
| `files[].file_id`   | string  | 文档ID |
| `files[].file_name` | string  | 文档标题 |
| `files[].file_url`  | string  | 文档链接 |
**调用示例**：
```json
{
  "num": "1"
}
```
**返回示例**：
```json
{
  "file":[
    {
      "file_id": "file_1",
      "file_name": "file_name_1",
      "file_url": "xxx"
    },
    {
      "file_id": "file_2",
      "file_name": "file_name_2",
      "file_url": "xxx"
    }
  ],

## `manage.rename_file_title`

**功能**：根据云文档ID更新文档标题。
**使用场景**：
- 将文档(file_id)标题更新为"MCP重命名"
**请求参数**：
| 参数 | 类型 | 必填 | 说明                      |
|------|------|-----|-------------------------|
| `file_id` | string | ✅ | 文档ID                    |
| `title` | string | ✅ | 文档标题                    |
**返回字段**：
| 字段             | 类型     | 说明         |
|----------------|--------|------------|
| `file_id`      | string  | 文档ID       |
| `title`        | string  | 文档新标题      |
**调用示例**：
```json
{
  "file_id": "MCP",
  "title": "title"
}
```
**返回示例**：
```json
{
  "file_id": "MCP",
  "title": "new_title",
  "trace_id": "trace_xyz"
}
```
---

## `manage.search_file`

**功能**：根据关键词搜索云文档，返回匹配关键词的文档列表。
**使用场景**：
- 搜索文档标题包含"MCP"关键字的文档
**请求参数**：
| 参数 | 类型 | 必填 | 说明                                                   |
|------|------|-----|------------------------------------------------------|
| `search_key` | string | ✅ | 搜索关键字                                                |
**返回字段**：
| 字段             | 类型     | 说明       |
|----------------|--------|----------|
| `list[].file_id`    | string | 文档id     |
| `list[].title` | string | 文档标题     |
| `list[].url`   | string | 文档链接     |
**调用示例**：
```json
{
  "search_key": "MCP"
}
```
**返回示例**：
```json
{
  "list":[
    {
      "file_id": "sheet_1",
      "title": "sheet_name_1",
      "url": "https://docs.qq.com/sheet/sheet_file_id_1"
    },
    {
      "file_id": "sheet_2",
      "title": "sheet_name_2",
      "url": "https://docs.qq.com/sheet/sheet_file_id_2"
    }
  ],
  "trace_id": "trace_xyz"
}

## `manage.set_privilege`

**功能**：根据文档ID或空间ID设置文档/空间权限。当前仅支持设置为所有人可读或所有人可编辑。
**使用场景**：
- 创建文档后设置为所有人可查看，方便团队成员浏览
- 设置文档为所有人可编辑，支持多人协作编辑
- 设置空间的全员访问权限
**请求参数**：
| 参数 | 类型 | 必填 | 说明 |
|------|------|-----|------|
| `file_id` | string | ✅ | 文档ID 或 空间ID |
| `policy` | uint32 | ✅ | 权限策略，2-所有人可读，3-所有人可编辑 |
**policy 取值说明**：
| 值 | 含义 | 说明 |
|----|------|------|
| 2 | 所有人可读 | 任何获得链接的人都可以查看文档 |
| 3 | 所有人可编辑 | 任何获得链接的人都可以编辑文档 |
> ⚠️ **注意**：目前仅支持 policy=2（所有人可读）和 policy=3（所有人可编辑）两种权限设置，其他权限值暂不支持。
**返回字段**：
| 字段 | 类型 | 说明 |
|------|------|------|
| `trace_id` | string | 请求追踪ID |
**调用示例（设置所有人可读）**：
```json
{
  "file_id": "DtDywXFgYFru",
  "policy": 2
}
```
**调用示例（设置所有人可编辑）**：
```json
{
  "file_id": "DtDywXFgYFru",
  "policy": 3
}
```
**返回示例**：
```json


```
