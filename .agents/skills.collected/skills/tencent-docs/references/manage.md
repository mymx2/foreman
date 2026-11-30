# 文件管理

> 工具作用取自服务器返回的描述，**服务器按 ≤200 字符截断**；以 `…` 结尾表示该句未完结（参数以 `load_tools` 加载后的 schema 为准）。

tier-1 可用 **18 条**。

## 入口

- 本域即入口：`manage.search_file` / `folder_list` / `recent_online_file`。

> tier-1 不覆盖：无（创建、移动、复制、删除、导入、导出、权限齐全）。（详见 `tier2-delta.md`）

## 工具

### 查询（2）

- `manage.query_file_info` —— 查询在线腾讯文档基础信息，支持查询文档状态、文档创建人、创建时间、最后修改人、最后修改时间、文档owner、是否为文件夹、是否为空间相关文件等信息…
- `manage.query_folder_meta` —— 查询指定文件夹的meta信息，支持根据folderID查询…
### 创建（1）

- `manage.create_file` —— 创建在线腾讯文档文件，支持创建doc、sheet、智能文档、收集表、幻灯片、思维导图、流程图、智能表格、文件夹、链接。
### 导出（2）

- `manage.export_file` —— 导出文档，支持根据文档ID将文档导出到本地，然后返回导出任务ID。
- `manage.export_progress` —— 查询导出进度，根据导出任务task_id查询任务进度。每隔3-5秒轮询一次，当progress=100时表示导出完成，此时返回file_url（带签名的临时下载链接，有效期约30分钟）
### 导入（1）

- `manage.import_progress` —— 查询导入进度，根据导入任务task_id查询任务进度。
### 读取（1）

- `manage.get_privilege` —— 根据文件id或空间id查询文件或空间的权限，policy=0表示私密文档,policy=1表示部分成员可见, policy=2表示所有人可读，policy=3表示所有人可编辑…
### 复制（1）

- `manage.copy_file` —— 生成副本，支持为指定文档生成一个副本文档，副本文档的权限为仅我可查看…
### 目录列表（1）

- `manage.folder_list` —— 拉取指定目录下的文件与文件夹列表。默认只列直接子项（每页 20 条，用 start 翻页）；传 max_depth=2~5 可一次递归列出子文件夹内容（按层级由浅到深，最多 limit 条，默认 200），返回每项的 depth 与相对路径 path，用于快速了解文件夹结构。
### 删除（1）

- `manage.delete_file` —— 删除首页列表文件到回收站以及删除空间内的节点文件…
### 设置（1）

- `manage.set_privilege` —— 根据文件id或空间id设置文件或空间的权限，仅支持设置全员可查看和全员可编辑，policy=2表示所有人可读，policy=3表示所有人可编辑…
### 搜索（1）

- `manage.search_file` —— 根据关键字搜索腾讯文档列表，默认按文档标题匹配，可通过 search_type 改为按所有者昵称或正文匹配；支持按文档类型、所有者、文件夹、快捷方式、列表范围、协作空间、时间范围过滤，支持排序和分页（from/size，翻页使用响应中的 next）。可通过 folder_id 限定只在某个文件夹（含各级子文件夹）
### 移动（2）

- `manage.move_file` —— 移动文件到首页文件夹，支持将文档移动到指定的文件夹下…
- `manage.move_file_to_space` —— 移动文件到空间内，支持将文件移动到指定的节点下…
### 异步导入（1）

- `manage.async_import` —— 异步导入文档，传入file_size、task_id、file_key、file_name、file_md5触发异步导入，返回task_id。前置条件：需先调用manage.pre_import获取upload_url和file_key以及task_id，并将文件上传到upload_url后再调用此接口。
### 预上传（1）

- `manage.pre_import` —— 预导入文档，传入文件名称、文件大小和MD5值，返回COS上传链接和file_key以及task_id。
### 重命名（1）

- `manage.rename_file_title` —— 重命名文档标题，新文档标题长度不能超过36个字符…
### 最近浏览（1）

- `manage.recent_online_file` —— 查询腾讯云文档最近浏览列表，提供多种排序方式和分页查询。num 从 1 开始，count 必须显式传入 1~20；当前未传或传 0 会被 MCP 层设为 100，随后被下游以超过 20 条拒绝。

参数细节以 `load_tools` 加载后的 schema 为准；本文件只回答「有什么、什么时候用」。 官方参考文档裁剪出的参数说明见 `params/manage.md`（如有）。
