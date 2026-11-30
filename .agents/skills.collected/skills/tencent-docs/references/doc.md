# Word 文档

> 工具作用取自服务器返回的描述，**服务器按 ≤200 字符截断**；以 `…` 结尾表示该句未完结（参数以 `load_tools` 加载后的 schema 为准）。

tier-1 可用 **47 条**。

## 入口

- `manage.search_file` 取 file_id，或 `manage.create_file` 新建；改前先 `doc.resolve_document_structure` / `doc.get_outline`。

> tier-1 不覆盖：数学公式、整表删除、按版本回退修订不在 tier-1。（详见 `tier2-delta.md`）

## 工具

### 插入（20）

- `doc.insert_attachment` —— 在 Word 文档指定位置插入附件（DOC）。
- `doc.insert_border` —— 在指定位置插入分隔符（DOC）。通过设置段落底部边框来实现水平分隔线效果。⚠️ idx 必须是「分隔线上方那个段落」的 end_index（即该段落的段落分隔符 ¶ 的位置）。例如：想在第 2 段和第 3 段之间插入分隔线，应传第 2 段的 end_index。
- `doc.insert_code_block` —— 在指定位置直接插入一个代码块（DOC）。代码块会以原生 textbox 形式呈现，支持语法高亮语言标签。适用场景：需要在文档中插入代码片段时使用，无需包裹 markdown 围栏语法，直接传入代码内容即可。自动格式化：会自动去除所有行的公共前导缩进（dedent），无需手动处理缩进对齐。
- `doc.insert_cols` —— 在指定表格中批量插入多列（DOC）。通过 idx 定位目标表格（表格内任意单元格的 GCP 位置），cols 为要插入的多列描述列表（col 为 1-based 参考列号，基于原始表格），支持一次插入多列，所有插入相对于原表格列号生效（引擎会自动按降序依次应用，避免索引偏移）
- `doc.insert_comment` —— 在 Word 文档指定范围内插入批注（评论），插入后文本长度会变化，后续操作需重新获取位置。允许 range_begin == range_end（点锚批注，批注附着在单一位置上、不选中任何范围）。
- `doc.insert_footer` —— 设置页脚文本内容（DOC）。覆盖式写入：清空已有页脚文字，再写入新文本；页码始终保留，可与 doc.set_page_number 任意先后调用；text 传空串表示清空页脚文字。
- `doc.insert_footnote` —— 在指定位置插入脚注或尾注（DOC）。脚注显示在页面底部，尾注显示在文档末尾。使用前请先调用 resolve_document_structure 获取文档结构以确定正确的插入位置索引。
- `doc.insert_header` —— 设置页眉文本内容（DOC）。覆盖式写入：先清空已有页眉内容，再写入新文本。本工具一次只处理一个 section（由 section_index 指定）；如需对多个 section 都写入页眉，请按需多次调用本工具。
- `doc.insert_html_content` —— 在 Word 文档指定 idx 处插入一段 HTML 富文本，引擎会按 HTML 标签/内联样式自动转为段落、标题、列表、表格、链接、加粗/斜体/下划线等富文本元素。
- `doc.insert_image` —— 在 Word 文档指定位置插入图片。
- `doc.insert_markdown` —— 在 Word 文档指定位置插入 Markdown 格式内容，引擎自动转换为富文本格式。推荐使用 base64_markdown 参数避免特殊字符问题。语义说明：按段落导入时，每个块级段落（如 <p>/标题/列表项）都会生成段落分隔符（\r），因此最后一个段落通常也会以段落分隔符结束。
- `doc.insert_normal_link` —— 在 Word 文档指定位置插入普通超链接，可指定链接 URL 和显示文本。
- `doc.insert_numbering` —— 在 Word 文档中插入项目列表（编号/项目符号）
- `doc.insert_page_break` —— 在 Word 文档指定位置插入分页符。
- `doc.insert_paragraph` —— 在指定 idx 处插入一个「段落分隔符」（paragraph break），并对「该分隔符之前的文本」应用段落级样式。⚠️ 本接口不写入任何文本内容，仅修饰段落属性。正确工作流：先调 insert_text 写入文本，再调 insert_paragraph 把上述文本所在段落标为指定样式。
- `doc.insert_paragraph_with_text` —— 一步插入「带文本的段落」（DOC）。原子完成「在 idx 处插入 text → 在 idx+len(text) 处插入段落分隔符 → 应用 level/type/numbering_lvl/indent_count」。
- `doc.insert_rows` —— 在指定表格中批量插入多行（DOC）。通过 idx 定位目标表格（表格内任意单元格的 GCP 位置），rows 为要插入的多行描述列表（row 为 1-based 参考行号，基于原始表格），支持一次插入多行，所有插入相对于原表格行号生效（引擎会自动按降序依次应用，避免索引偏移）
- `doc.insert_table` —— 在 Word 文档指定位置插入表格，需指定行数和列数。
- `doc.insert_task` —— 在 Word 文档指定位置插入一个或多个任务（待办事项），支持设置任务状态和内容文本。
- `doc.insert_text` —— 在 Word 文档指定位置插入文本，需要换行时应使用 insert_paragraph 插入段落而非在文本中插入换行符。
### 查找（2）

- `doc.find` —— 在 Word 文档中查找指定文本，返回所有匹配位置及上下文，建议替换前先用此工具定位再用 replace_text 精确替换…
- `doc.find_and_replace` —— 在 Word 文档中查找所有匹配文本并直接替换为新文本，会替换所有匹配项…
### 撤销（1）

- `doc.undo_ai_edit` —— 撤销指定 version 的 AI 编辑（DOC）。
### 创建（1）

- `doc.create_with_markdown` —— 用 Markdown 创建文档（DOC）。用 Markdown 内容直接创建一篇新的 Word 文档，无需先调用 manage.create_file 再 insert_markdown，一步完成文档创建和内容写入。
### 读取（7）

- `doc.get_comments` —— 获取 Word 文档中所有批注（DOC）。返回按 range_begin 升序排列的批注数组，每条包含：id（批注 id，与 insert_comment 写入时一致）、range_begin / range_end（批注锚定范围的字符 idx，与 get_last_operable_pos.position 同…
- `doc.get_images` —— 获取 Word 文档中所有图片的信息，包括图片位置、URL 或附件 ID…
- `doc.get_last_operable_pos` —— 获取 Word 文档正文最后一个可操作位置的索引及前面内容，用于向文档末尾追加内容时定位插入位置…
- `doc.get_outline` —— 获取 Word 文档大纲结构（标题层级树），包含各标题和正文的可操作起止位置，编辑前推荐先调用此工具了解文档结构…
- `doc.get_paragraph_property` —— 读取 DOC 文档指定位置 index 所在「段落」的属性（与 insert_paragraph 字段对称）：段落样式名（如 heading 1 / Title / Normal）、大纲级别、heading_level (1..9, 0=非标题)、是否带编号及编号级别 (1..9)、对齐方式、缩进（twips）、…
- `doc.get_table_info` —— 获取指定位置 idx 所在表格的整体信息（DOC）。返回行高/列宽/合并情况/各单元格文本+属性，是 set_table_layout / set_table_properties 等表格写类工具的「前置查询」。
- `doc.get_text_property` —— 读取 DOC 文档指定位置 index 处生效的文本属性（与 update_text_property 字段对称）：加粗/斜体/下划线/删除线/小型大写/颜色/底纹(background_color)/高亮(highlight)/字号(pt)/字体/上下标等。
### 对比（1）

- `doc.compare_documents` —— 对比两个 DOC 文档的内容和格式差异。返回段落级别的差异列表，包括新增/删除/内容修改/格式修改。当前文档作为基准（source），通过 other_file_id 或 other_file_url 指定对比目标（target）。
### 格式刷（1）

- `doc.copy_format` —— 格式刷（DOC）：将源范围的段落属性和文本属性复制到目标范围。读取 source_range 起始位置处生效的段落格式（对齐、缩进、间距、样式等）和文本格式（加粗、斜体、字号、字体、颜色等），然后应用到 target_ranges 指定的所有范围上。适用于快速统一多个段落/文本的格式。
### 更新（1）

- `doc.update_text_property` —— 更新 Word 文档指定范围内文本的属性（仅修改样式，不改变文档内容长度）。
### 接受修订（1）

- `doc.accept_all_revisions` —— 接受 Word 文档中的所有修订（DOC）。仅在用户明确要求接受修订时调用。修订状态即表示编辑已生效、等待用户审阅，不要为了让自己的编辑“生效”而调用本工具。
### 结构解析（1）

- `doc.resolve_document_structure` —— 获取文档结构树（DOC），返回扁平节点列表，用于在调用需要 idx/index/ranges 的写类工具前定位位置。
### 列表查询（1）

- `doc.list_recent_ai_edits` —— 列出文档最近通过 MCP 写工具产生的 AI 编辑记录（DOC）。
### 设置（3）

- `doc.set_page_number` —— 设置页码（在页脚中插入 PAGE 字段）（DOC）。默认参数组合：页面底部居中 + 1,2,3 格式 + 续前节 + 应用于整篇文档。调用前会自动切换为分页模式。prefix / suffix 可在页码前后加固定文字，如 prefix="- "、suffix=" -" 得到「- 1 -」。
- `doc.set_table_layout` —— 设置表格的行高 / 列宽（DOC）。通过表格内任意 cell 的 GCP 位置 idx 定位表格。
- `doc.set_table_properties` —— 修改表格属性（DOC）。通过表格内任意 cell 的 GCP 位置 idx 定位表格，可同时设置边框、对齐、宽度、单元格内边距、按 9 种 condition 染色单元格，以及跨页重复标题行。全部字段可选，未提供的属性沿用原表格设置。
### 替换（3）

- `doc.replace_bookmarks` —— 替换 Word 文档中书签标记范围的内容，支持文本和图片类型替换…
- `doc.replace_image` —— 替换 Word 文档中的图片，必须同时提供两组参数：1) 定位旧图片：drawing 图片优先用 old_image_id（取自 get_images / insert_image 返回的 image_id，不随前面的编辑漂移），也可用 idx（get_images 的 pos）+ old_image_url；…
- `doc.replace_text` —— 替换 Word 文档中指定范围内的文本为新文本，建议先用 find 查找定位后再调用此工具精确替换。
### 修改（1）

- `doc.modify_paragraph` —— 修改已有段落的属性（DOC），支持设置对齐方式、行间距、段前段后间距、段落样式、缩进、引用、编号等。本工具用于在原有段落上修改属性，如需添加新的待办事项内容请使用 insert_tasks_with_content，如需添加新的列表项目请使用 insert_paragraph。
### 预上传（1）

- `doc.pre_insert_attachment` —— 在 Word 文档中预插入附件，获取上传链接和 object_key。
### 转换（1）

- `doc.convert_to_html` —— 将整篇 Word 文档（DOC）导出为语义化 HTML，用于结构化读取文档内容与样式（如提取源文档格式特征、参考样式生成新文档）。
### AI 排版（1）

- `doc.ai_format_pure_text` —— 将任意文本转换成格式美化后的腾讯文档，需要Skill配合…

参数细节以 `load_tools` 加载后的 schema 为准；本文件只回答「有什么、什么时候用」。 官方参考文档裁剪出的参数说明见 `params/doc.md`（如有）。
