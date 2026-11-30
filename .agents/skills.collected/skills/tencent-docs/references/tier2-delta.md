# tier-2 增量能力（引擎端点，实测口径）

tier-1 之外的能力住在腾讯文档另外四个 MCP 端点，与主入口共用同一个账号授权。

| 端点 | 覆盖能力 | 实测工具数 | 其中 tier-1 没有的 |
|---|---|---|---|
| `https://docs.qq.com/api/v6/doc/mcp` | Word 精细编辑 | 87 | 40 |
| `https://docs.qq.com/api/v6/sheet/mcp` | 表格精细编辑 | 83 | 55 |
| `https://docs.qq.com/api/v6/slide/mcp` | PPT 精细编辑 | 92 | 18 |
| `https://docs.qq.com/api/v6/form/mcp` | 收集表 | 31 | 31 |
| **合计** | — | **293**（去重 288） | **144** |

口径（可自查）：

- 2026-11-30 对四端点 `tools/list` 的**匿名实测**（无需鉴权即可列出）。
- 去重 288 条 = **74 条与 tier-1 同名** + **70 条短名相同且端点域一致**（同一能力另一入口）+ **144 条真正新增**。
- 判定规则：先比全名；再比短名——短名在 tier-1 唯一、或与端点域一致（如 sheet 端点的 `insert_image` 对 `sheet.insert_image`）即算同一能力；其余一律计入新增，宁可多算不漏算。
- **列得出来 ≠ 调得通**：调用仍需 Authorization，是否与插件 OAuth 同权未验证；连接不由本技能负责。
- 参考文档曾记「仅本机 66 条」，实测为 144 条。不要用 66。

## 增量工具清单（144 条）

| 工具 | 端点 | 说明 |
|---|---|---|
| `apply_named_style` | doc | 把命名样式应用到已有段落（DOC）。应用样式时会先清除段落直接格式（run 属性 + 段落覆盖）再设 pStyle，确保样式真正生效（不被 run 直设格式覆盖），文档大纲 / 导航窗格能正确显示层级。 【named_style_type 取值】TITLE（标题）/ SUBTIT |
| `batch_write` | doc | 一次调用写入多个「内容块」（DOC），块间插入位置与块内定位锚点全部由服务端推导，调用方无需感知 GCP 坐标、无需在块之间反复查文档结构。 【原子性】整批只产生一次修订：任一 call 失败则整批不落盘（全或无），不会留下写了一半的文档。 【结构】blocks 是块数组，每块形 |
| `clear_format` | doc | 一键清除指定范围内文字的直设格式（DOC），重置为继承样式。只清除 Run 层（加粗/斜体/下划线/删除线/字号/字体/颜色/高亮/上下标/字符样式等），不清除段落层（对齐/缩进/间距/标题级别/边框/段落样式）。 【典型用法】 clear_format(ranges=[{beg |
| `copy_content_from` | doc | 跨文档复制粘贴（DOC）：把来源文档 source_range 内的内容复制到当前文档 target_index 之前。 来源由 source_file_id 或 source_file_url 指定，可与目标文档相同（同文档内移动请用 move_content，避免复制后再删源 |
| `copy_format_from` | doc | 从模板文档拷格式到当前文档（DOC，论文模板套版）：样式 + 直排一起拷，保留模板样式名。 【取样三选一】 - source_file_id / source_file_url + source_range / source_paragraph_id：指向模板样本段（source |
| `create_doc_with_html` | doc | 用 HTML 内容创建一篇新的腾讯文档，支持完整 CSS 排版（DOC）。传入 base64 编码后的 HTML 字符串，服务端自动解码并完成 HTML→DOCX→关键帧 的转换，落库为新文档。 |
| `delete_comment` | doc | 删除批注（DOC）。传入批注 id 删除指定批注，可被 undo 恢复。使用前请先调用 get_comments 获取批注 id。 |
| `delete_footnote` | doc | 删除脚注或尾注（DOC，正文引用标记 + 页底 / 文末正文）。note_id 与 start_idx / end_idx 二选一。不要只删正文里的上标字符——那会留下孤立的脚注正文，必须用本工具。 |
| `delete_math` | doc | 删除段落里的一个公式，段落其余内容保留（DOC）。定位 = paragraph_id + math_index（该段内第几个顶层公式，从 0 开始），取值方式见 update_math。【行为】只删这一个公式，是一个 revision；公式单独成段时删完会留下一个空段落，需要连段 |
| `delete_paragraph` | doc | 删除段落（DOC）。传入 paragraph_id（段落稳定 id，推荐）或 start_idx/size，删除整个段落。 |
| `delete_section_break` | doc | 删除分节符（DOC）。把分节符前后两节合并，节内文字内容不会被删除。⚠️ 合并后整段套用分节符**之后**那一节的页面属性（方向/页边距/页眉页脚等），之前那一节的页面设置会被丢弃：回包的 discarded_section_id 是被丢弃设置的节，kept_section_id |
| `delete_shapes` | doc | 按 drawing_id 删除一个或多个形状（DOC）。drawing_ids 必填且非空，id 来自 get_shape_info；一次调用是一次编辑，可一次撤销。 |
| `delete_table_column` | doc | 删除表格列（DOC）。传入 table_id 或 idx 定位表格，col 为列号（1-based）。 |
| `delete_table_row` | doc | 删除表格行（DOC）。传入 table_id 或 idx 定位表格，row 为行号（1-based）。 |
| `find_and_set` | doc | 查找并操作（DOC）。按文本内容+属性组合查找，对匹配项执行替换文本/改属性/删除。action 可选 replace_text/update_property/delete。 |
| `get_named_styles` | doc | 列出 DOC 文档样式表里所有命名样式：styleId/name/type/custom/basedOn/next/字号(pt)/颜色/字体/加粗。用于排查「同名样式多份、段落各指一份」导致的字号字体随机错乱（如标题时大时小、正文颜色字体不一致）。读的是样式【自身】定义，不沿 b |
| `get_section_property` | doc | 读取指定 section 的页面属性（DOC）。定位支持 section_id（稳定，推荐）或 section_index（0-based，默认 0）二选一，都传时 section_id 优先。 【返回内容】section_id（稳定标识）、节的 GCP 范围（range_sta |
| `get_shape_info` | doc | 读取形状信息（DOC）。不传 drawing_ids 返回全部形状。回包 data_json 为 JSON 字符串：{total, version, items, not_found?}，items 每项含 drawing_id / kind（shape/textbox/grou |
| `get_word_art_info` | doc | 读取指定位置艺术字的属性（DOC）。返回字段：wordart_idx（锚点位置）、style（视觉效果名）、text（艺术字文字）、width_px / height_px（外框尺寸）、text_range: {begin, end}（艺术字文字的 GCP range，可传给 d |
| `insert_math` | doc | 在指定位置插入由 LaTeX 渲染出的数学公式（DOC）。引擎将 LaTeX 解析为 OOXML OMML 后展开为完整公式：如 "\\frac{1}{2}"、"x^{2}"、"\\sqrt{x+1}"、"\\sum_{i=1}^{n} i"、"\\begin{matrix}1  |
| `insert_section_break` | doc | 插入分节符（DOC）。在 idx 位置插入分节符（或用 paragraph_id 按段定位，分节符插在该段之前、该段成为后一节首段，不受坐标漂移影响；idx 与 paragraph_id 二选一，同传时以 paragraph_id 为准），start_type 可选 new_pa |
| `insert_shape` | doc | 在指定位置插入一个预设形状（DOC）。shape_type 接受全部 OOXML ST_ShapeType 名（驼峰，大小写/下划线不敏感），常用 24 种：rect / roundRect / ellipse / triangle / rtTriangle / diamond  |
| `insert_toc` | doc | 插入目录（Table of Contents，DOC）。在指定位置插入一个自动目录域，收集文档中的标题段落生成条目。 【⚠️ 前置条件】文档中必须已有设置过 heading 级别的标题段落，否则生成的目录为空。设置标题的方式：apply_named_style(named_sty |
| `insert_word_art` | doc | 在指定位置插入一段艺术字（带变形样式的文本）（DOC）。返回 wordart_idx 用于后续读/改属性。 |
| `list_sections` | doc | 列出文档中所有 section 的摘要（DOC）。一次调用拿全全部节的定位 + 常用属性，避免逐个 get_section_property。 【返回字段】每个 section 含 section_index（0-based）、section_id（稳定标识，可回传给 modif |
| `list_text_boxes_shapes` | doc | 列出文本框与形状（DOC），返回 items（按 anchor_idx 升序），每项是一个可整体删除的 drawing： - kind：textbox / shape（无文字框，如连接线）/ group / canvas； - drawing_id：稳定 id（VML 带 vml |
| `merge_table_cells` | doc | 合并表格单元格（DOC）。传入 table_id 或 idx 定位表格，row/col 为起始单元格（1-based），row_span/col_span 为合并跨度。 |
| `modify_section` | doc | 修改文档指定 section 的页面属性（DOC）。定位支持 section_id（稳定，推荐）或 section_index（0-based，默认 0）二选一，都传时 section_id 优先；所有长度单位统一为 pt（1 inch = 72 pt，1 cm ≈ 28.35  |
| `move_content` | doc | 同一 DOC 内原子移动完整 GCP 区间到 target_index。source_range 与 target_index 使用移动前的当前文档坐标；target_index 不得落在 source_range 内。 |
| `overwrite_doc_with_html` | doc | 用 HTML 内容整篇覆盖一个已存在的腾讯文档（DOC）。传入 base64 编码后的 HTML 字符串，服务端自动解码并完成 HTML→DOCX→关键帧 的转换，通过 File.Cover 入口整篇覆盖原文档内容（生成新关键帧并推进版本，旧版本仍可在历史中查看）。典型场景：把已 |
| `register_named_styles` | doc | 注册/更新自定义命名样式（DOC）。每个 styles[] 条目以 role 为样式名（同时作为回执 key），按显式属性创建： - style_type=paragraph：paragraph_style + run_style 两个对象都要给（不需要的传 {}） - styl |
| `set_block_quote` | doc | 设置或取消段落引用（DOC）。引用块是段落级属性（左侧蓝色竖线 + block_quote 标记），每段独立设置、不合并区间。 【定位方式】只支持 paragraph_ids —— paragraph_id 的解析在服务端内部完成，调用方无需感知 GCP 坐标，也不怕编辑漂移。  |
| `set_document_style` | doc | 修改文档默认样式（DOC）。可同时修改默认文本样式、默认段落样式和页面布局，也可从来源文档迁移：doc_defaults_source_file_id / _url 把来源的 docDefaults 原样整体替换到目标，theme_source_file_id / _url 迁移 |
| `set_highlight_block` | doc | 把已有段落设置为高亮块（DOC）。高亮块是带背景色和边框的段落容器，适用于把提示、注意事项、重点结论等段落做成强调块。 【定位方式】只支持 paragraph_ids（不怕坐标漂移，agent 无需感知 GCP 坐标）。 【配色】bg_color 背景色、border_color |
| `set_table_cells` | doc | 批量设置表格单元格内容与样式（DOC）。凡涉及表格单元格的文本/格式/属性/对齐/超链接/图片修改，都必须用本工具（禁止用 GCP 坐标类工具如 replace_text / update_text_property 改表格内容）。 【定位表格】table_id 优先，为空时回退 |
| `unmerge_table_cells` | doc | 取消合并表格单元格（DOC）。传入 table_id 或 idx 定位表格，row/col 为起始单元格（1-based），row_num/col_num 为拆分后的行数/列数。 |
| `update_image` | doc | 按 image_id 修改已有图片的属性（DOC）。参数语义贴 OOXML；只改传入的字段，未传保持原值，至少传一个可改字段。image_id 取自 get_images / insert_image 的返回值；本工具只改图片（pic），形状 / 文本框用 update_shap |
| `update_math` | doc | 原地替换段落里的一个公式（DOC）。公式没有自己的 id，定位 = paragraph_id（段落稳定 id）+ math_index（该段内第几个顶层公式，从 0 开始）；math_index 从 get_document_content 的 math 槽或 find 的 in |
| `update_named_style` | doc | 修改命名样式定义（DOC），一次调用立即影响文档中所有使用该样式的段落，无需逐段修改。支持 upsert：样式不存在时，只要是已知内置样式名就按 Word 规范（规范小写 w:name + basedOn/next 继承链）自动创建而非报错，因此空白文档里尚未实例化的 TOC 1 |
| `update_shape` | doc | 修改已有形状（DOC）。drawing_id 必填（来自 get_shape_info），只改传入的字段，未传保持原值；fill_color / line_color 传空串表示清除填充/线条。P0 只支持填充、线条、尺寸、shape_type、name、alt_text，不支持 |
| `form_attachment_summary` | form | 按附件题统计收集表的附件提交情况。所有计数均为“提交次数”口径（等于提交记录条数、人次）：同一个人多次提交会被重复计入，因此不是提交人数；一道题一次提交里上传了几个文件也只算 1 次，因此也不是附件文件个数。返回每道附件题的提交次数、缺交次数与全表总提交次数。本工具不提供按人去重 |
| `form_create_by_template` | form | 按官方模板创建收集表草稿，返回新文件链接和就绪状态。仅 READY 时可继续编辑；编辑前调用 form_get_context 获取新文件题目 ID 和 base_version。未就绪、创建结果待确认或调用超时时，不自动重新创建。（FORM） |
| `form_create_checkin` | form | 从官方模板创建打卡收集表，并设置用户确认的标题和说明。打卡主体由模板提供，不接受普通题目。（FORM） |
| `form_create_file_collection` | form | 从官方模板创建文件收集表。请求必须至少包含一道文件题。（FORM） |
| `form_create_following` | form | 从官方模板创建接龙收集表，保留产品原生接龙主体。（FORM） |
| `form_create_normal` | form | 从官方模板创建普通收集表，并设置用户确认的标题、说明和初始题目；调用前应向用户展示草案并获得确认。（FORM） |
| `form_create_questionnaire` | form | 从官方模板创建问卷收集表，并设置用户确认的标题、说明和初始题目。（FORM） |
| `form_create_roster` | form | 创建通用或家校名单，不自动绑定表单。创建结果未知时不要重复创建。（FORM） |
| `form_create_vote` | form | 从官方模板创建投票收集表。请求必须至少包含一道投票题。（FORM） |
| `form_get_checkin_config` | form | 读取打卡收集表的打卡方式、选项、昵称/图片/位置和同日重复打卡配置。编辑器“定时和重复”面板请使用 form_get_periodic_config。（FORM） |
| `form_get_collection_pause` | form | 读取普通收集表、投票、打卡或接龙的手动暂停开关。需要表主或管理员权限。实际收集状态还受起止时间和周期限制。（FORM） |
| `form_get_collection_time` | form | 读取表单的定时开始和自动截止时间，与重复收集设置独立。（FORM） |
| `form_get_context` | form | 读取收集表的标题、说明、题目、分组和写入版本。编辑前必须先调用本工具；写入时必须回传 base_version。（FORM） |
| `form_get_cross_analysis` | form | 对收集表做行×列交叉统计（透视表），返回每对字段的选项共现计数矩阵。仅支持含有效选项的普通单选、多选和下拉题。使用前先不传 row_fields/col_fields，进入发现模式获取 analyzable_fields，据此与用户确认行、列字段后再查询。发现模式不做交叉聚合，t |
| `form_get_following_config` | form | 读取接龙收集表的预设备注。预设备注显示在接龙编辑页“填写备注”输入框中，不等同于填写人已经提交的接龙内容。（FORM） |
| `form_get_periodic_config` | form | 读取重复收集设置：启用状态、周期、填写日期、周期起止时间、每天允许填写时间和提醒策略。支持普通收集表、问卷、文件收集和打卡；投票、作业、接龙不支持重复收集。表单定时开始和自动截止是独立设置，不通过本工具读取。（FORM） |
| `form_get_question_stats` | form | 按题目 ID 读取单题或少量题统计素材。高基数或不支持题型会返回 over_limit 或 unsupported_reason。（FORM） |
| `form_get_result_overview` | form | 读取收集表结果页轻量概览素材。只返回提交量、回收趋势、来源分布和可分析字段，不返回记录明细。（FORM） |
| `form_get_roster_config` | form | 读取收集表当前绑定名单、可选名单和关系版本。（FORM） |
| `form_get_submission_notify_config` | form | 读取设置页的「有人填写后通知我」。支持普通收集表、打卡、接龙和投票，仅表主可读。（FORM） |
| `form_get_template` | form | 读取官方收集表模板的题目、正文和可继承设置，用于判断模板是否适用和制定修改方案。返回的题目 ID 仅属于模板，不能用于编辑新建收集表。（FORM） |
| `form_query_records` | form | 按结构化筛选条件分页查询提交记录摘要或指定题目答案。必须显式指定返回字段，禁止一次返回全量答案。（FORM） |
| `form_submission_checklist` | form | 分页列出收集表的提交情况名单：scope=SUBMISSION_SCOPE_SUBMITTED 返回已提交成员（姓名+提交时间），scope=SUBMISSION_SCOPE_UNSUBMITTED 返回未提交成员。名单为整表维度（谁交了/没交这张表），不是单道附件题维度。未提交 |
| `form_update_checkin_config` | form | 基于最新 base_version 修改打卡专属配置；选项打卡必须同时提供有效选项。写入后会回读确认实际生效配置。（FORM） |
| `form_update_collection_pause` | form | 手动暂停或恢复普通收集表、投票、打卡或接龙。需要表主或管理员权限。先读取并展示预览，确认后写入并回读。无需重新发布，保留原有起止时间和周期限制。（FORM） |
| `form_update_collection_time` | form | 设置表单定时开始和自动截止时间。必须同时提供两个 Unix 秒值，0 表示不限制；先读取并展示预览，写入后回读。（FORM） |
| `form_update_content` | form | 基于最新 base_version 修改表单标题、说明和题目。使用 operations 的 ADD、UPDATE 或 CHANGE_KIND；UPDATE 必须通过 update_fields 明确修改字段。（FORM） |
| `form_update_following_config` | form | 基于最新 base_version 修改接龙收集表的预设备注。调用前应展示用户可见预览；写入后会回读确认。（FORM） |
| `form_update_periodic_config` | form | 修改重复收集设置。先调用 form_get_periodic_config 并向用户展示预览；enabled=true 时必须提供周期、允许填写时间和对应填写日期，写入后会回读确认。支持普通收集表、问卷、文件收集和打卡；不用于设置表单定时开始或自动截止。（FORM） |
| `form_update_roster_config` | form | 按完整目标集合设置填写名单。action=SET 设置非空名单，action=CLEAR 清空名单；使用最新 roster_version。（FORM） |
| `form_update_submission_notify_config` | form | 设置「有人填写后通知我」。支持普通收集表、打卡、接龙和投票，仅表主可改。先读取并展示预览，写入后回读。保存后无需重新发布。（FORM） |
| `add_chart` | sheet | 在在线表格中添加图表，支持指定图表类型、数据范围、位置大小等参数，自动从数据范围构建图表配置（SHEET） |
| `add_comment` | sheet | 在在线表格指定单元格添加评论/批注（SHEET）。text 非空时为正文形态（内容随文档编辑落盘，协同可见）；text 为空时仅挂锚点。group_id 可选、建议不传：不传时由服务端按位置生成（sheet_id+单元格引用），同一格重复添加会复用同一锚点并追加为讨论串（与手动在 |
| `add_conditional_format` | sheet | 在在线表格指定区域添加条件格式规则（SHEET）。 【当前版本支持的规则类型】 - CF_CELL_IS（单元格值比较） - CF_UNIQUE_VALUES（唯一值：命中区域内不重复出现的单元格） - CF_DUPLICATE_VALUES（重复值：命中区域内重复出现的单元格） |
| `add_custom_sheet_view` | sheet | 为在线表格子表新建一个自定义视图（筛选视图，SHEET）。自定义视图保存一套独立的筛选与视图状态，只影响使用者的个人视图，不会改变协作者看到的表格内容；这与 set_filter 建立的「子表级唯一筛选」是两套机制，不要相互替代或混用。columns 描述各列保留可见的值：col |
| `add_defined_name` | sheet | 在在线表格中添加一个名称定义（Defined Name），将公式表达式绑定到一个自定义名称上，后续可在公式中通过该名称引用对应区域（SHEET）。成功返回该名称的 id —— id 由引擎分配，是后续更新（update_defined_name）和删除（remove_define |
| `add_float_image` | sheet | 在在线表格子表上插入一张浮动图片（SHEET）——悬浮在单元格上方、可拖动叠放的独立绘图对象，不随行高列宽缩放（与「单元格图片」是两种形态）。必填：图片 URL、锚点行列（0-based）；宽高缺省用图片原始尺寸。返回 image_ids（即 drawing_id），删除/更新它 |
| `add_pivot_table` | sheet | 在在线表格中创建透视表（SHEET）。anchor 指定透视表放置位置（左上角单元格），source_range 指定数据源区域，pivot_table_id 由调用方生成并保持唯一。create_new_sheet=true 时由引擎新建子表放置，此时忽略 anchor_she |
| `add_protect_range` | sheet | 在在线表格指定区域增加保护区域（SHEET）。 会同步在区域权限服务创建默认权限记录：创建者可编辑，其他协作人可查看。 protect_range_id 由后端自动生成并在响应中返回。 后续 update_protect_range / delete_protect_range  |
| `calculate_formulas` | sheet | 批量试算多个公式并返回每个公式的计算结果，不会修改文档内容（SHEET）。适合在大批量写入公式前先 dry-run 样本，或一次性验证多个公式模式。每条公式原文必须以 = 开头；单次最多 100 条。公式必须通过条目内 formula_base64 传入（原始 UTF-8 内容的 |
| `calculate_single_formula` | sheet | 试算单个公式并返回计算结果，不会修改文档内容（SHEET）。公式原文必须以 = 开头（如 =SUM(A1:A10)）；相对引用以锚点单元格（anchor_row / anchor_col，均为 0-based）为基准。公式必须通过 formula_base64 传入（原文的标准  |
| `clear_border` | sheet | 清除在线表格指定区域单元格的边框，支持按位置清除指定边框或清除全部边框（SHEET） |
| `convert_cell_image_to_float_image` | sheet | 把在线表格某个单元格里的【单元格图片】转换为【浮动图片】（SHEET）。转换后图片不再随行高列宽缩放、可自由拖动定位，原单元格内容被清空。必填：sheet_id、row_index、col_index（0-based）。⚠️ 没有 url/imageData 参数：图片地址由服务 |
| `convert_float_image_to_cell_image` | sheet | 把在线表格中的一张浮动图片转换回【单元格图片】（SHEET），即 insert_float_image 的逆向操作。drawing_id 为要转换的浮动图片 id，row_index/col_index 为转换后图片所在单元格（0-based）。转换后图片随该单元格的行高列宽缩放 |
| `copy_sheet` | sheet | 复制在线表格中的子表，生成一个内容相同的副本子表（SHEET）。sheet_id 为待复制的源子表 ID（必填，必须是 worksheet）；new_name 为副本子表名称（可选，长度限制 31 字符；不传时由引擎按现网行为生成默认名称）。返回新生成的副本子表 ID（new_s |
| `delete_chart` | sheet | 删除在线表格中指定的图表（SHEET） |
| `delete_protect_range` | sheet | 按 protect_range_id 删除在线表格已有保护区域（SHEET）。 删除时同步清理区域权限服务记录。 仅支持普通子表（worksheet）。 |
| `delete_range` | sheet | 在在线表格指定区域删除单元格，通过删除行或列实现后续单元格的左移或上移。dimension_type=col 时按列删除，将选中区域右侧单元格左移以填补；dimension_type=row 时按行删除，将选中区域下方单元格上移以填补（SHEET） |
| `get_cell_style` | sheet | 获取在线表格指定区域单元格的样式信息， 包括背景色（background_color）、字体颜色（font_color）、字号（font_size）、字体（font_family）、数字格式（number_format）、 字体修饰（bold/italic/strike_thro |
| `get_charts` | sheet | 获取在线表格指定子表下的所有图表信息，包括图表ID、类型、标题、位置和锚点类型；two-cell anchor 会额外返回终点锚点（SHEET） |
| `get_comment_anchors` | sheet | 列出在线表格中的评论锚点（SHEET）。返回每个锚点的 group_id、所在子表ID与当前位置（row/col，0-based，引擎当前值：插入/删除行列后已被引擎更新）。用途：跨脚本删除/移动批注前按位置反查 group_id。sheet_id 可选：不传返回全部子表的锚点 |
| `get_conditional_format` | sheet | 获取在线表格指定子表上的条件格式列表（SHEET）。 【两种过滤方式】 - 只传 sheet_id（ranges 为空）：返回该子表上的全部条件格式； - 同时传 ranges：只返回与 ranges 中任一条相交的条件格式（多 ranges 取并集去重）。 【返回字段（一期）】 |
| `get_custom_sheet_views` | sheet | 列出在线表格子表上已存在的自定义视图（筛选视图，SHEET）。每个视图返回 guid、筛选区域 range_a1（A1 表示，未记录范围时为空串）以及各列保留可见的值列表。guid 是后续 remove_custom_sheet_view 引用该视图的唯一句柄。子表当前没有自定义 |
| `get_defined_names` | sheet | 列出在线表格中所有已定义的名称（Defined Names），返回每个名称的 id、name（名称）、formula（公式表达式）和 sheet_name（所属子表名）。id 是更新（update_defined_name）和删除（remove_defined_name）的唯一依 |
| `get_dimension_size` | sheet | 读取在线表格指定行的行高或指定列的列宽，返回单位为像素。未显式设置时会按当前子表的默认值兜底（行高默认 20px，列宽默认 100px，与 Apps Script 行为一致）（SHEET） |
| `get_pivot_table_detail` | sheet | 读取指定透视表的详细配置（数据源、行/列/值/筛选、锚点位置、ID 等），用于展示或回显，不会修改文档（SHEET）。pivot_table_id 与 pivot_table_name 至少传一个，id 优先 |
| `get_protect_ranges` | sheet | 获取在线表格指定普通子表（worksheet）的所有保护区域（SHEET）。 返回每个保护区域的 protect_range_id 与 range。 |
| `get_sheet_object_list` | sheet | 获取在线表格指定子表上的对象列表，包括图表(chart)、透视表(pivot_table)、筛选表(table)、浮动图片(float_image)。支持按对象类型、显示区域、名称模糊匹配过滤。返回每个对象的 ID、类型、名称、显示区域、数据来源区域以及类型相关的简要信息（SHE |
| `insert_range` | sheet | 在在线表格指定区域插入空白单元格，通过插入行或列实现选中区域的右移或下移。dimension_type=col 时按列插入，将选中区域及其右侧单元格右移；dimension_type=row 时按行插入，将选中区域及其下方单元格下移（SHEET） |
| `move_dimension` | sheet | 在在线表格中移动一段连续的行或列到新的位置（SHEET）。index 表示要移动的起始行/列索引（0-based），count 表示要移动的行/列数量，to 表示移动到的目标位置索引（0-based，相对原表，移动语义与 Apps Script moveRows/moveColu |
| `move_sheet` | sheet | 移动在线表格中子表的顺序，按源位置和目标位置（均为0-based索引）调整子表排列（SHEET） |
| `multi_add_float_image` | sheet | 批量插入多张浮动图片（SHEET），一次调用原子完成。images 为数组，每个元素描述一张图：sheet_id 为所属子表（同一批必须落在同一子表）；drawing_id 必填且须在工作簿内唯一（也是后续删除/更新用的 id）；image 为图片 URL（只接受 URL，不接受 |
| `remove_comment` | sheet | 删除在线表格中指定评论（SHEET）。按评论组ID删除 |
| `remove_conditional_format` | sheet | 删除条件格式规则（SHEET）。 【两种用法】 - 按 cf_id 删除一条：is_remove_all=false（默认），传入 cf_id； - 清空当前子表的全部条件格式：is_remove_all=true，此时 cf_id 字段会被忽略。 |
| `remove_custom_sheet_view` | sheet | 删除在线表格子表的一个自定义视图（筛选视图，SHEET）。guid 必填。删除视图只移除这套个人视图状态，不会影响表格数据与他人的视图；若删除的是当前激活视图会自动退出视图模式。 |
| `remove_defined_name` | sheet | 按 id 删除在线表格中已有的名称定义（Defined Name）。id 可通过 get_defined_names 查询。删除只移除名称定义，不影响被引用的单元格数据；引用该名称的公式会变为 #NAME?（SHEET）。 |
| `remove_float_image` | sheet | 删除在线表格子表上的一张浮动图片（SHEET）。必填 drawing_id（图片 ID），不知道就先用 get_object_list（object_type="float_image"）列出。只删该浮动图片本身，不影响单元格内容与数据。 |
| `remove_pivot_table` | sheet | 删除在线表格中已存在的透视表（SHEET）。通过 sheet_id 与 pivot_table_id 联合定位目标透视表，删除后其关联的 pivot cache 会被一并清理。sheet_id 必须是 worksheet 子表 |
| `reverse_revision` | sheet | 反向指定版本号(target_version)的 revision 改动（git revert 风格：取目标 revision 的反向命令，与之后的 revisions 做 OT 冲突处理后，作为新 revision 写入文档；不会真正删除任何历史 revision）。注意与"回 |
| `set_border` | sheet | 设置在线表格指定区域单元格的边框样式，支持设置上下左右及内部横竖边框，可指定边框颜色和线型（SHEET） |
| `set_data_validation` | sheet | 为在线表格指定范围或整列设置数据验证规则（SHEET）。 【两种模式】 - 范围模式：通过 ranges 参数传字符串数组，每项形如 "SheetID$A1:B100" 或 "A1:B100" （省略 SheetID 时使用 sheet_id 字段）；对单元格区域设置数据验证。  |
| `set_dimension_visible` | sheet | 设置在线表格指定行或列的显示/隐藏状态，支持批量设置多个连续行列范围（SHEET） |
| `set_private_range` | sheet | 设置/取消在线表格指定区域的隐私填写（私密单元格）：is_unset=false（默认）将指定区域设置为隐私填写区域；is_unset=true 取消该区域的隐私填写。仅支持普通子表（worksheet），不支持智能表（smartsheet）（SHEET） |
| `set_range_value_by_csv` | sheet | 以CSV格式批量插入数据到在线表格，指定左上角起始行列和CSV内容，自动解析并写入。建议单次写入请求体内容不超过1MB，超大批量请拆分为多次写入（SHEET） |
| `set_sheet_visible` | sheet | 设置在线表格中指定子表的显示/隐藏状态（SHEET） |
| `set_show_zeros` | sheet | 设置在线表格指定子表是否显示零值（SHEET）。show_zeros=false 时，计算结果或内容为 0 的单元格渲染为空白；true 恢复显示。仅改变显示，不影响单元格实际存储的 0 值。 |
| `sort_range` | sheet | 对在线表格指定区域按列排序，支持多列排序、指定是否含表头，也支持对筛选区域内排序（SHEET） |
| `update_chart` | sheet | 更新在线表格中指定图表的类型、数据范围、位置尺寸、标题等配置，未传字段保持原值（SHEET） |
| `update_comment` | sheet | 将在线表格中的评论移动到新的单元格（锚点重定位）（SHEET）。评论正文编辑不在此工具职责内。row/col 为 0-based。sheet_id 必须是 worksheet |
| `update_conditional_format` | sheet | 按 cf_id 更新一条已存在的条件格式规则（SHEET）。 cf_id 必填（由 add_conditional_format 返回）。ranges 为新作用区域（替换语义）；rule 为新规则。 支持的规则类型与参数结构与 add_conditional_format 完全一 |
| `update_defined_name` | sheet | 按 id 更新在线表格中已有的名称定义（Defined Name）。id 可通过 get_defined_names 查询。name 与 formula 都必须提供：本工具是整体替换语义，不是部分 patch（SHEET）。 |
| `update_filter` | sheet | 更新在线表格已有筛选的范围和/或列筛选项。is_update_range=true 时使用 start_row/start_col/end_row/end_col 作为新的筛选范围（此时 4 个字段必填）；is_update_range=false 时忽略上述范围字段，保留原筛选 |
| `update_float_image` | sheet | 替换在线表格中一张浮动图片的图片链接（SHEET）。drawing_id 为要更新的图片 id，可用 get_object_list(['floatImage']) 查得；target_url 为新的图片 URL（只接受 URL，不接受 data URI 或本地文件路径）。本工具 |
| `update_pivot_table` | sheet | 更新已有透视表的字段配置（行分组、列分组、数据值、筛选、计算字段），并可选设置字段排序（row_groups/column_groups 元素的 sort_type：ASC 升序/DESC 降序/MANUAL 保持当前项顺序）、值显示方式（pivot_values 元素的 sho |
| `update_protect_range` | sheet | 按 protect_range_id 修改在线表格已有保护区域的范围（SHEET）。 range 为替换后的单个矩形区域对象，字段均为 0-based：start_row / start_col / end_row / end_col。 仅支持普通子表（worksheet），不支 |
| `validate_file_data` | sheet | 校验在线表格指定版本的数据是否正常（排障专用）。内部走 GetKeyframe 并开启 enable_mutation_check， 若任意一条 mutation 在回放前的校验阶段失败，则返回 is_valid=false 以及失败 mutation 的阶段、类型、详细原因。  |
| `slide_add_page_with_jsx` | slide | 通过 JSX 代码生成一页幻灯片并插入到指定位置。\n\n流程：\n① 并行执行：\n (a) 调用 convertengine 将 JSX 转换为原始 mutations（mutations 内 updateResourceMap.imageDescriptor.src 保持  |
| `slide_append_notes_text` | slide | 在指定幻灯片的备注页（演讲者备注）末尾追加文本，page_index 从 0 开始计数；实现上等价于"读取当前备注 + 拼接 + 整段写回"（SLIDE） |
| `slide_export_pages_to_image_urls` | slide | 把当前演示文稿的指定页（或全部页）渲染成 PNG 并上传到图片服务，返回每页对应的图片 URL，供 AI 通过 vision / 多模态模型分析 PPT 视觉风格、版面、配色等。 ⚠️ 这是一个『读类 + 重操作』工具： ① 服务端调用 nodejs（kf2img-cli + x |
| `slide_get_design` | slide | 读取当前文档已经持久化的 DESIGN.md 设计契约。\n\n【何时调用】\n- ⭐仅在 AI 当前会话上下文中【没有】当前文档对应的 DESIGN.md 时才需要调用本工具；\n- 一旦本会话已经拿到（无论是 slide_get_design 返回的、还是 AI 自己刚产出并 |
| `slide_get_notes_text` | slide | 读取指定幻灯片的备注页（演讲者备注）文本，page_index 从 0 开始计数（SLIDE） |
| `slide_get_table_info` | slide | 查询指定幻灯片中指定表格（shape_type=table）的详细信息：表格行数 row_count / 列数 col_count；每行高度 row_heights[] 与每列宽度 col_widths[]（单位 pt）；以及按行优先全展开的 cells[]（长度 = row_c |
| `slide_set_design` | slide | 持久化 AI 产出的 DESIGN.md 到当前文档（TTL 24h）。 本工具是 slideengine MCP 写类工具的『前置门』——任何 slide_add_slide / slide_add_text / slide_add_shape / slide_add_imag |
| `slide_set_hyperlink` | slide | 在指定页新建一个带超链接的文本框（SLIDE）。x/y/width/height 单位为磅（pt） |
| `slide_set_text` | slide | 替换指定 shape 的文本内容（SLIDE）。支持三种模式：(A) 单 shape：传 shape_id + text；(B) 批量一对一：传 shapes 数组，每项含各自的 shape_id + text；(C) 批量多对一：传 shape_ids 数组 + 顶层 text |
| `slide_set_text_body_properties` | slide | 设置指定普通文本框的自动换行与自适应，page_index 从 0 开始；wrap 取值 square（换行）或 none（不换行）；autofit_type 取值 spAutoFit（形状随文字缩放）、normAutofit（文字随形状缩放）或 noAutofit（不自适应）； |
| `slide_update_chart_axis` | slide | 更新单根坐标轴属性（SLIDE）。 ⚠️ 不适用：饼图（pie）/ 圆环图（doughnut）—— 这些类型没有坐标轴，调用会返回错误并提示先用 slide_change_chart_type 切换图表类型。雷达图（radar）支持轴本身但不支持轴标题（title 字段）。 |
| `slide_update_chart_data_labels` | slide | 控制图表数据标签的显示项/位置/数字格式/字体；series_index=-1 表示所有系列（SLIDE） |
| `slide_update_chart_gridlines` | slide | 控制图表主网格线显示（SLIDE）。 ⚠️ 不适用：饼图（pie）/ 圆环图（doughnut）/ 雷达图（radar）—— 这些类型没有坐标轴/网格线，调用会返回错误并提示先用 slide_change_chart_type 切换图表类型。 |
| `slide_update_chart_legend` | slide | 更新图表图例位置/字体（SLIDE） |
| `slide_update_chart_series_style` | slide | 更新指定系列的填充/线条/标记样式（SLIDE） |
| `slide_update_chart_title` | slide | 更新图表标题文本/字体/可见性（SLIDE） |
| `slide_update_chart_trendline` | slide | 更新单条系列的趋势线（SLIDE）。visible 与 action 互斥。饼图、环形图、雷达图没有趋势线。trendline_type 取值 linear/log/poly/power/exp/movingAvg |
| `slide_update_guide_lists` | slide | 原子更新演示文稿级参考线和各母版/版式页参考线，所有更新合并为一次撤销单元（SLIDE）。位置单位 EMU（1pt = 12700 EMU）。传入的列表整体替换对应层级原有参考线，传空数组即清空。典型场景：切换页面比例（如 16:9 → 4:3）后重算所有母版/版式页的参考线位置 |

逐条参数摘要见 `params/tier2.md`；判定与降级规则见 `tier.md`。
