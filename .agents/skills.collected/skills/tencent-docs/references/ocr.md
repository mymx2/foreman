# OCR 与图形

> 工具作用取自服务器返回的描述，**服务器按 ≤200 字符截断**；以 `…` 结尾表示该句未完结（参数以 `load_tools` 加载后的 schema 为准）。

tier-1 可用 **10 条**。

## 入口

- `ocr.*` 直接产出新文档；已有流程图先 `flowchart.read` 拿真实 id 与 parent。

> tier-1 不覆盖：OCR 只有 basic / accurate / efficient 三档，无版面还原参数。（详见 `tier2-delta.md`）

## 工具

### 创建流程图（1）

- `create_flowchart_by_mermaid` —— 通过Mermaid格式创建在线流程图，内容必须是不包含中文的 UTF-8 格式的 Mermaid 文本，特殊字符不需要转义。支持基于Mermaid生成流程图结构和连接关系。
### 创建脑图（1）

- `create_mind_by_markdown` —— 通过Markdown格式创建在线思维导图，内容必须是 UTF-8 格式的 Markdown 文本，特殊字符不需要转义。支持标题层级和列表的嵌套结构，适用于构建层次化的知识图谱和思维组织场景。
### 读取（1）

- `flowchart.read` —— 读取流程图当前画布的裸 mxCell（不含 mxfile/mxGraphModel/root）。改图前必须先调，后续 add/update/remove/move 都用这次返回的真实 id 和 parent，不要凭记忆编。
### 更新（1）

- `flowchart.update_cells` —— 按 id 整格覆盖流程图里已有的 mxCell，成功后立即提交协同。id 必须已在画布上；不存在请改用 flowchart.add_cells。从 flowchart.read 拷完整 mxCell（含 mxGeometry）改完交回，缺的属性会变空，不要只传 id 和 value。
### 识别（1）

- `ocr.extract` —— 识别单张图片中的文字内容。图片输入二选一：image_url（后端可直接下载的公网 http(s) URL）或 image_base64（纯 base64 数据，无 data URI 前缀）；单张图片最大 10MB。
### 添加（1）

- `flowchart.add_cells` —— 向流程图追加新 mxCell，成功后立即提交协同。id 必须是新的；已存在请改用 flowchart.update_cells。parent 必须已在画布上或出现在本批输入的任意格子中，不能为 0，顶层格子使用 1。不要填 previous，服务端按同 parent 接到末尾。
### 移除（1）

- `flowchart.remove_cells` —— 按 id 删除流程图 mxCell，成功后立即提交协同。根格子 0/1 不能删；子节点和连到它们的边会级联删除。调用前先 flowchart.read 确认 id，提交后再 flowchart.read。
### 移动（1）

- `flowchart.move_cell` —— 只调整流程图同 parent 兄弟的叠放顺序，不改 x/y 坐标。previous 填 @TOP 置顶（叠在最上面）、@BOTTOM 置底（叠在最下面），或已有兄弟 id（放到该兄弟后面，比它更靠上）。不能跨 parent。不要拿 XML 最后一个格子当锚点，除非它确实是同 parent 兄弟。
### 转表格（1）

- `ocr.toexcel` —— 将图片内容识别并生成在线表格。images 必须包含 1~9 张图片，每张通过 image_url（后端可直接下载的公网 http(s) URL）或 image_base64（纯 base64 数据）二选一提供；…
### 转文档（1）

- `ocr.toword` —— 将图片内容识别并生成在线文档。images 必须包含 1~9 张图片，每张通过 image_url（后端可直接下载的公网 http(s) URL）或 image_base64（纯 base64 数据）二选一提供；…

参数细节以 `load_tools` 加载后的 schema 为准；本文件只回答「有什么、什么时候用」。 官方参考文档裁剪出的参数说明见 `params/ocr.md`（如有）。
