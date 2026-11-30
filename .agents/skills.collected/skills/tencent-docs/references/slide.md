# 幻灯片

> 工具作用取自服务器返回的描述，**服务器按 ≤200 字符截断**；以 `…` 结尾表示该句未完结（参数以 `load_tools` 加载后的 schema 为准）。

tier-1 可用 **77 条**。

## 入口

- `manage.search_file` 取 file_id → `slide_get_info` 拿页数；新建用 `manage.create_file` 或 `create_slide`（AI）。

> tier-1 不覆盖：JSX 出页、设计规范读写、整页导出为图片、图表轴/图例/数据标签微调不在 tier-1。（详见 `tier2-delta.md`）

> **实测提醒**：`slide_get_info` 的 `slide_ids` 是一组**字符串**（如 `000002`、`larw8f`），不是 0/1/2 索引；`slide_add_slide` / `slide_add_texts` 这类写操作只返回 `trace_id`，改完要重新 `slide_get_info` 确认页数。坐标单位是磅（pt），默认画布 960×540。

## 工具

### 层级调整（2）

- `slide_reorder_shape` —— 调整指定形状的 z-order 层级。op 取值：0=置于顶层 / 1=置于底层 / 2=上移一层 / 3=下移一层。
- `slide_reorder_shapes_in_group` —— 调整分组内子 shape 层级…
### 插入（3）

- `slide_insert_table_cols` —— 在表格 shape 中插入一列或多列。
- `slide_insert_table_rows` —— 在表格 shape 中插入一行或多行。
- `slide_insert_text` —— 在指定 shape 文本位置插入文本…
### 查找（2）

- `slide_find_replace_text` —— 在指定页查找并替换文本…
- `slide_find_text` —— 在演示文稿中查找文本…
### 撤销（1）

- `slide_undo_ai_edit` —— 撤销指定 version 的 AI 编辑（SLIDE）。
### 读取（10）

- `slide_get_chart_info` —— 获取指定图表结构信息…
- `slide_get_comments` —— 获取全部批注或指定页批注。⚠️ page_index 未传时按 0 处理（仅返回第 1 页的批注），如需获取全部页批注务必显式传 -1…
- `slide_get_group_info` —— 获取指定 group shape 的子 shape 列表…
- `slide_get_info` —— 获取演示文稿元数据：幻灯片总数、有序 slide_ids、幻灯片尺寸（EMU 和磅 pt）。
- `slide_get_master_info` —— 获取演示文稿中母版页的详细信息，包含母版 ID、页眉页脚状态、布局列表及母版上的形状。
- `slide_get_page_info` —— 获取指定幻灯片上所有形状的摘要信息和动画列表。返回数据包含：shapes: 每个形状的 id / 类型 / 位置 / 尺寸 / 文本 / 填充色 / 边框等 16 个字段；…
- `slide_get_sections` —— 获取演示文稿中的全部节…
- `slide_get_shape_info` —— 查询指定幻灯片中某个形状的详细信息（包含 type / preset_geom / bounds / text / fill / border / 字体属性 等 16 个字段）。
- `slide_get_text` —— 查询指定 shape 或表格单元格的文本内容与格式属性。表格须传 row/col。
- `slide_get_themes` —— 获取当前演示文稿中嵌入的所有主题列表，返回每个主题的 theme_id 和 theme_name…
### 复制（1）

- `slide_duplicate_slide` —— 深拷贝一张或多张幻灯片，副本插入在各自原始页的紧后方（或 target_page_index 指定的位置），保留所有形状、文本、动画和样式。
### 更新（3）

- `slide_update_chart_data` —— 替换指定图表的内嵌数据…
- `slide_update_chart_style` —— 增量更新指定图表样式…
- `slide_update_group_shape_properties` —— 更新分组视觉或变换属性…
### 合并（1）

- `slide_merge_table_cells` —— 合并表格 shape 中的矩形单元格区域，区域由 start_row/start_col 和 row_span/col_span 指定；…
### 换图表类型（1）

- `slide_change_chart_type` —— 更改指定图表类型…
### 回复（1）

- `slide_reply_comment` —— 向已有批注分组追加一条回复…
### 解除组合（1）

- `slide_ungroup_shapes` —— 解散指定 group shape…
### 列表查询（3）

- `slide_list_anim_types` —— 列出所有支持的动画类型，包含类型名称、分类（entrance / exit / emphasis）以及是否支持方向参数。
- `slide_list_builtin_themes` —— 列出服务端所有内置（预置）主题，返回每个主题的 theme_id 和 theme_name；不依赖文档状态，可在调用 slide_set_theme 前用于查询可用的内置主题 ID…
- `slide_list_recent_ai_edits` —— 列出文档最近通过 MCP 写工具产生的 AI 编辑记录（SLIDE）。
### 取消合并（1）

- `slide_unmerge_table_cells` —— 取消表格 shape 中指定矩形区域的单元格合并，区域由 start_row/start_col 和 row_span/col_span 指定…
### 删除（3）

- `slide_delete_table_cols` —— 从表格 shape 中删除一列或多列，从 index 指定的列开始；…
- `slide_delete_table_rows` —— 从表格 shape 中删除一行或多行，从 index 指定的行开始；…
- `slide_delete_text` —— 删除指定 shape 文本区间…
### 设置（11）

- `slide_set_anim_properties` —— 修改指定形状某个动画的类型和方向。index 为动画在序列中的索引（0-based）；anim_type 为新动画类型；anim_subtype 为新方向（0 表示不需要）
- `slide_set_anim_trigger` —— 修改指定形状某个动画的触发方式。trigger_shape_id 为触发形状 ID，空串表示设为默认触发（即"单击"播放，跟随默认序列）
- `slide_set_cell_style` —— 设置表格单元格填充/对齐/边距/边框，以及整格字体（font_name/font_size/font_color/bold/italic）。
- `slide_set_cell_text` —— 向表格 shape 的单个单元格写入纯文本。
- `slide_set_default_font` —— 设置演示文稿默认字体（SLIDE）。仅修改显式传入的字段，未传或空串/0 视为「不修改」；font_color 必须 6 位 hex（不含 # 前缀，如 "FF0000"）；font_size 单位 pt（>0）；bold / italic / spacing 直接传即可（内部自动映射到 options 子结构）
- `slide_set_notes_text` —— 设置或覆盖指定幻灯片的备注页（演讲者备注）文本，page_index 从 0 开始计数；text 为空字符串时表示清空备注页文本。
- `slide_set_page_properties` —— 设置幻灯片页面级属性，包括背景填充（纯色/图片/渐变）和可见性。仅修改传入的属性，未传的保持不变。
- `slide_set_shape_properties` —— 修改幻灯片中一个或多个形状的属性。支持三种使用模式：(A) 单形状模式：传入 shape_id + 属性字段（位置/尺寸/旋转/填充/边框）。(B) 批量一对一模式：传入 shapes 数组，每项包含 shape_id 及各自的属性（填充/边框/位置/尺寸/旋转）。
- `slide_set_slide_size` —— 设置演示文稿页面尺寸，仅支持 16:9 和 4:3 两种比例…
- `slide_set_text_property` —— 在不修改文本内容的前提下，对形状或表格单元格内指定字符范围设置富文本样式。表格须额外传 row/col（0-based，合并单元格用左上角）。index 和 count 以 UTF-16 码元为单位（与 slide_get_text 返回的单位一致）。仅传入的字段会被修改。
- `slide_set_theme` —— 设置演示文稿的主题。支持两种模式：(1) switch：传入已存在于文档中的 theme_id，切换到该主题；…
### 添加（18）

- `slide_add_anim` —— 为指定幻灯片中的某个形状添加动画效果。anim_type 为动画类型整数值（通过 slide_list_anim_types 获取可用值）；anim_subtype 为方向/子类型（仅 FLY_IN/FLY_OUT 等需要，0 表示不需要）；…
- `slide_add_chart` —— 在指定幻灯片上添加图表…
- `slide_add_comment` —— 在指定幻灯片上添加批注锚点…
- `slide_add_datetime` —— 在指定幻灯片插入日期时间占位符。
- `slide_add_footer` —— 在指定幻灯片添加或移除页脚占位符。show=true（默认）时插入页脚占位符并写入 display_text；show=false 时移除已有页脚占位符。
- `slide_add_image` —— 在指定幻灯片插入一张图片。图片来源：先用 `upload_image` 上传拿 `image_id` 再传 `image_id`（首选）；小图可用 `content`（base64）兜底。本技能不含本地脚本方案。
- `slide_add_line_shape` —— 在指定幻灯片插入一根线形 / 方向性箭头线条（从 (x1,y1) 起点到 (x2,y2) 终点）。这是绘制"两点之间的箭头线"的正确工具：line_type=arrow 单端箭头、doubleArrow 双端箭头、line 普通直线。
- `slide_add_line_shapes` —— 批量在同一幻灯片插入多根线形 / 方向性箭头线条。lines 为对象数组，单元素字段含义同 slide_add_line_shape。长度必须 >= 1。
- `slide_add_notes` —— 为指定幻灯片创建演讲者备注页并写入文本内容。
- `slide_add_page_number` —— 在指定幻灯片插入页码占位符，位置和样式从布局/母版继承…
- `slide_add_section` —— 在指定位置添加新节。提供 before_slide_index 或 after_section_id 之一来指定插入位置。\n- before_slide_index: 新节将拥有目标页及其后续页面（直到下一个节边界）。原来拥有该页的节将从下一页开始。
- `slide_add_shape` —— 在指定幻灯片插入一个普通形状（rect / ellipse / triangle 等图形预设块）。【重要】必须设置 fill_color 或 border_color 中的至少一个，否则形状对用户不可见，调用会被拒绝。
- `slide_add_shapes` —— 批量在同一幻灯片插入多个形状。shapes 为对象数组，单个对象的字段含义同 slide_add_shape（不再接受 file_id 等顶层字段）。长度必须 >= 1。
- `slide_add_slide` —— 在演示文稿中插入一张新幻灯片。index 为 0-based 插入位置，必须落在 [0, 当前页数] 区间（等于当前页数即追加到末尾，不支持 -1，越界会报 page insert index out of range）；不确定当前页数时先调 slide_get_info 拿 slide_count；…
- `slide_add_slides` —— 在同一位置批量插入多张幻灯片，所有页共用同一布局模板。index 为 0-based 插入位置，必须落在 [0, 当前页数] 区间（=当前页数即追加到末尾，不支持 -1）；不确定当前页数时先调 slide_get_info 拿 slide_count。
- `slide_add_table` —— 在指定幻灯片页创建空表格，page_index 从 0 开始计数；坐标与尺寸单位为磅（pt，1pt = 12700 EMU）
- `slide_add_text` —— 在指定幻灯片插入一个文本框。x/y/w/h 单位为磅（pt，1pt = 12700 EMU），w/h 必须 > 0；text 为空串表示空文本框；font_color / fill_color / border_color 均为 6 位 hex（无 # 前缀）；…
- `slide_add_texts` —— 批量在同一张幻灯片插入多个文本框，单次产生一个 SlideCommand（一次广播），比循环调用 slide_add_text 更高效。texts 为对象数组，单元素字段含义同 slide_add_text（不再接受 file_id 等顶层字段）。
### 修改（1）

- `slide_modify_comment` —— 修改指定批注分组的文本 / 作者。
### 移除（6）

- `slide_remove_anim` —— 移除指定形状的某个动画。index 为动画在形状动画序列中的位置（0-based）
- `slide_remove_comment` —— 删除指定批注分组…
- `slide_remove_section_with_slides` —— 删除指定节，同时删除节内的所有幻灯片（不可恢复）。
- `slide_remove_sections` —— 删除一个或多个节但保留节内幻灯片…
- `slide_remove_shapes` —— 从指定幻灯片删除一个或多个形状。
- `slide_remove_slide` —— 删除指定位置的幻灯片。page_index 为 0-based 页索引…
### 移动（3）

- `slide_move_anim` —— 移动指定形状的动画在序列中的位置（从 from_index 移到 to_index）
- `slide_move_section` —— 移动指定节到新的节序号位置…
- `slide_move_slide` —— 将一个或多个幻灯片页面移动至演示文稿中的新位置。请务必首先调用 slide_get_sections 和 slide_get_info，以获取当前的章节列表和幻灯片索引。
### 重命名（1）

- `slide_rename_section` —— 修改指定节的名称…
### 追加（1）

- `slide_append_text` —— 向指定 shape 文本末尾追加文本…
### 组合（1）

- `slide_group_shapes` —— 将同一页多个 shape 组合成 group shape…
### AI 生成（1）

- `create_slide` —— 通过AI生成或编辑幻灯片（PPT）。后端内置独立AI，自动生成PPT内容和排版。
### AI 生成进度（1）

- `slide_progress` —— 查询AI幻灯片生成进度，与create_slide配合使用。通常由create_slide.js脚本自动调用，无需手动轮询（该脚本不在本插件内，实际需手动轮询）。

参数细节以 `load_tools` 加载后的 schema 为准；本文件只回答「有什么、什么时候用」。 官方参考文档裁剪出的参数说明见 `params/slide.md`（如有）。
