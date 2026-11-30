# 智能文档

> 工具作用取自服务器返回的描述，**服务器按 ≤200 字符截断**；以 `…` 结尾表示该句未完结（参数以 `load_tools` 加载后的 schema 为准）。

tier-1 可用 **18 条**。

## 入口

- `create_smartcanvas_by_mdx` 直接建；已有文档用 `smartcanvas.get_page_tree` 拿 page_id、`smartcanvas.find` 拿 block_id。

> tier-1 不覆盖：无独立导出接口，导出走 `manage.export_file`。（详见 `tier2-delta.md`）

## 工具

### 编辑（1）

- `smartcanvas.edit` —— 编辑智能文档，支持4种操作类型（通过action参数指定）：
### 插入（1）

- `smartcanvas.insert_attachment` —— 向智能文档插入附件的第二步：把已上传的附件作为 File block 写入文档。
### 查找（1）

- `smartcanvas.find` —— 根据文本搜索智能文档中的Block，返回匹配Block的ID和MDX格式内容。搜索结果中的Block ID可作为锚点，用于smartcanvas.edit工具的INSERT_BEFORE/INSERT_AFTER/UPDATE/DELETE操作。
### 创建（1）

- `smartcanvas.create_page` —— 在智能文档中新建页面，返回新页面的page_id。
### 读取（4）

- `smartcanvas.get_database` —— 查询智能文档内置数据库（绑定的智能表格），返回其 file_id。
- `smartcanvas.get_page_tree` —— 查询智能文档的完整页面树，返回文档中全部页面（含多级子页面）的扁平列表，每项包含页面ID、标题、父页面ID、子页面ID列表和深度，用于了解文档整体结构、定位目标页面。
- `smartcanvas.get_top_level_pages` —— 查询文档的顶层页面列表，返回文档中所有顶级页面的基本信息，用于快速浏览文档结构…
- `smartcanvas.read` —— 获取智能文档指定页面的内容，支持分页读取，用于阅读和理解文档全文。
### 覆盖（1）

- `smartcanvas.overwrite_page` —— 清空指定页面的正文内容后写入新内容（保留该页面的子页面和附件）。危险操作，调用前必须先向用户确认。
### 格式（1）

- `smartcanvas.format_text` —— 对智能文档指定 block 内的一段纯文本设置或清除行内格式（加粗/斜体/下划线/删除线/行内代码/文字色/背景色/链接）。只改格式，不改文字内容、不移除评论，block id 不变。
### 更新（1）

- `smartcanvas.update_page_config` —— 设置智能文档的页面配置（作用于文档全部页面）。
### 删除（2）

- `smartcanvas.delete_blocks` —— 一次请求删除智能文档中的多个Block。危险操作，调用前必须先向用户确认要删除的内容。
- `smartcanvas.delete_page` —— 删除智能文档的指定页面。危险操作，调用前必须先向用户确认。
### 替换（1）

- `smartcanvas.replace_text` —— 替换智能文档指定 block 内的一段纯文本（局部编辑，block id 不变，区别于 smartcanvas.edit 的整块替换）。
### 移动（1）

- `smartcanvas.move_page` —— 移动智能文档页面：调整层级（挂到新的父页面下或移到顶层）或调整兄弟顺序（挪到某个页面之后）。
### 预上传（1）

- `smartcanvas.pre_insert_attachment` —— 向智能文档插入附件（PDF/Office/zip等本地文件）的第一步：获取预签名上传地址与附件凭证。
### 重命名（1）

- `smartcanvas.rename_page` —— 修改智能文档指定页面的标题和/或图标，不影响页面内容。
### AI 创建（1）

- `create_smartcanvas_by_mdx` —— 【创建文档的首选工具】创建排版丰富的在线智能文档。

参数细节以 `load_tools` 加载后的 schema 为准；本文件只回答「有什么、什么时候用」。 官方参考文档裁剪出的参数说明见 `params/smartcanvas.md`（如有）。
