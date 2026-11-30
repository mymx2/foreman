# 幻灯片 参数段

从官方参考文档裁剪而来（原文按工具章节撰写）。**共 71 条**，其中 6 条官方文档没有独立章节，参数请直接看 `load_tools` 返回的 schema。

> 这里的参数说明是原文照录，可能与服务器当前 schema 有版本差异；**调用前以加载后的工具定义为准**。

## `slide_add_anim`

#### 功能说明
为指定幻灯片中的某个形状添加动画效果。anim_type 为动画类型整数值（通过 slide_list_anim_types 获取可用值）；anim_subtype 为方向/子类型（仅 FLY_IN/FLY_OUT 等需要，0 表示不需要）；index 为动画在该页动画序列中的插入位置（0-based，必须 >= 0；想追加到末尾时填一个 >= 当前动画数量的值即可，例如 9999；不支持 -1）
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片URL，与 file_id 二选一 |
| `page_index` | number | 否 | 目标幻灯片页索引，从 0 开始 |
| `shape_id` | string | 否 | 目标形状的 shape_id |
| `anim_type` | number | 否 | 动画类型整数值 |
| `anim_subtype` | number | 否 | 动画方向/子类型整数值，0 表示不需要 |
| `index` | number | 否 | 动画在该页动画序列中的插入位置，0-based，必须 >= 0。想追加到末尾时填一个 >= 当前动画数量的值即可（例如 9999），不支持 -1。 |
---

## `slide_add_chart`

#### 功能说明
创建图表
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片的URL链接，与 file_id 二选一 |
| `<addChartArgs>` | object | 否 | 更多参数见加载后的工具 schema |
---

## `slide_add_comment`

#### 功能说明
添加批注
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片的URL链接，与 file_id 二选一 |
| `<commentArgs>` | object | 否 | 更多参数见加载后的工具 schema |
---

## `slide_add_datetime`

#### 功能说明
在指定幻灯片插入日期时间占位符。display_text 为可选的显示文本，如 2026/05/11；为空时引擎保留空内容
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片URL，与 file_id 二选一 |
| `page_index` | number | 否 | 目标幻灯片 0-based 页索引 |
| `display_text` | string | 否 | 可选的显示文本，如 "2026/05/11"；空串时引擎保留空内容 |
---

## `slide_add_footer`

#### 功能说明
在指定幻灯片添加或移除页脚占位符。show=true（默认）时插入页脚占位符并写入 display_text；show=false 时移除已有页脚占位符。位置和样式从布局/母版继承
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片URL，与 file_id 二选一 |
| `page_index` | number | 否 | 目标幻灯片 0-based 页索引 |
| `show` | bool | 否 | true（默认）=添加/显示页脚；false=移除/隐藏页脚 |
| `display_text` | string | 否 | 页脚文本内容，如 "Confidential" 或 "© 2026 Acme Corp"；仅 show=true 时生效 |
---

## `slide_add_image`

#### 功能说明
在指定幻灯片插入一张图片。
#### 图片来源选择优先级
**方式一（首选）：先 `upload_image` 拿 `image_id`** —— 上传真实图片 base64，得到约一天有效的 `image_id`，再把 `image_id` 传给本工具。
**方式二（兜底）：直接传 `content`（base64）** —— 仅适合小图；超过单次传输限制会失败。
**不要**使用「本地 python 脚本 + 凭据透传」那一套：本技能不含此类脚本，也不保存任何凭证。

## `slide_add_line_shape`

#### 功能说明
在指定幻灯片插入一根线形 / 方向性箭头线条（从 (x1,y1) 起点到 (x2,y2) 终点）。这是绘制"两点之间的箭头线"的正确工具：line_type=arrow 单端箭头、doubleArrow 双端箭头、line 普通直线。slide_add_shape 不能画这种线条箭头，它只支持 rightArrow / leftArrow 两种固定方向的图形块预设。x1/y1 / x2/y2 单位为磅（pt，1pt = 12700 EMU）；width 单位为 pt
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片URL，与 file_id 二选一 |
| `page_index` | number | 否 | 目标幻灯片页索引，从 0 开始 |
| `x1` | number | 否 | 起点横坐标（磅 pt，1pt = 12700 EMU） |
| `y1` | number | 否 | 起点纵坐标（磅 pt，1pt = 12700 EMU） |
| `x2` | number | 否 | 终点横坐标（磅 pt，1pt = 12700 EMU） |
| `y2` | number | 否 | 终点纵坐标（磅 pt，1pt = 12700 EMU） |
| `line_type` | string | 否 | 线形类型：line / arrow / doubleArrow；空串默认 line |
| `color` | string | 否 | 颜色（RRGGBB）；空串默认 000000 |
| `dash` | string | 否 | 线型：solid / dash / dot；空串默认 solid |
| `width` | number | 否 | 线宽（pt）；<= 0 取默认 1.0 |
---

## `slide_add_line_shapes`

#### 功能说明
批量在同一幻灯片插入多根线形 / 方向性箭头线条。lines 为对象数组，单元素字段含义同 slide_add_line_shape。长度必须 >= 1。这是批量绘制"两点之间的方向性箭头线"的正确工具（line_type=arrow / doubleArrow）；slide_add_shapes 不能批量画线条箭头，它只支持 rightArrow / leftArrow 两种图形预设块
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片URL，与 file_id 二选一 |
| `page_index` | number | 否 | 目标幻灯片页索引，从 0 开始 |
| `lines` | array | 否 | 待插入的线形列表，单元素字段：x1 / y1 / x2 / y2 / line_type / color / dash / width |
---

## `slide_add_notes`

#### 功能说明
为指定幻灯片创建演讲者备注页并写入文本内容。text 为空串时创建空白备注页
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片URL，与 file_id 二选一 |
| `page_index` | number | 否 | 目标幻灯片 0-based 页索引 |
| `text` | string | 否 | 备注页文本；空字符串时创建空白备注页 |
---

## `slide_add_page_number`

#### 功能说明
在指定幻灯片插入页码占位符，位置和样式从布局/母版继承
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片URL，与 file_id 二选一 |
| `page_index` | number | 否 | 目标幻灯片 0-based 页索引 |
---

## `slide_add_section`

#### 功能说明
在指定位置添加新节。提供 before_slide_index 或 after_section_id 之一来指定插入位置。\n- before_slide_index: 新节将拥有目标页及其后续页面（直到下一个节边界）。原来拥有该页的节将从下一页开始。\n- after_section_id: 新节作为空节插入到指定节之后，不会接管任何页面。
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片URL，与 file_id 二选一 |
| `before_slide_index` | number | 否 | 0-based slide 索引，新节插入到该 slide 之前并拥有它（该 slide 成为新节的第一页）。原来包含该 slide 的节将从下一页开始。与 after_section_id 互斥 |
| `after_section_id` | string | 否 | 已有节的 ID，新节作为空节插入到该节之后（不接管任何页面）；传空字符串表示在最开头插入空节。与 before_slide_index 互斥。使用 slide_get_sections 获取有效的 section ID |
| `name` | string | 否 | 节名称 |
---

## `slide_add_shape`

#### 功能说明
在指定幻灯片插入一个普通形状（rect / ellipse / triangle 等图形预设块）。【重要】必须设置 fill_color 或 border_color 中的至少一个，否则形状对用户不可见，调用会被拒绝。【重要 — 箭头消歧】本工具不支持画两点之间的方向性箭头线条，仅支持 rightArrow / leftArrow 这两种固定方向的图形预设箭头块；如需画"从起点到终点的箭头线"，请改用 slide_add_line_shape 并设置 line_type=arrow / doubleArrow。当用户说"加箭头"时，请先询问要的是"线条箭头"（带起点终点）还是"图形箭头"（固定方向的图形块）再决定调哪个工具。page_index 从 0 开始；x/y/w/h 单位为磅（pt，1pt = 12700 EMU）；fill_alpha / border_alpha 取值 0~100；border_width 单位为 pt
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片URL，与 file_id 二选一 |
| `page_index` | number | 否 | 目标幻灯片页索引，从 0 开始 |
| `x` | number | 否 | 形状左上角横坐标（磅 pt，1pt = 12700 EMU） |
| `y` | number | 否 | 形状左上角纵坐标（磅 pt，1pt = 12700 EMU） |
| `w` | number | 否 | 形状宽度（磅 pt，1pt = 12700 EMU），必须 > 0 |
| `h` | number | 否 | 形状高度（磅 pt，1pt = 12700 EMU），必须 > 0 |
| `shape_type` | string | 否 | 形状预设类型，如 rect / ellipse / triangle / rightArrow / leftArrow 等；空串默认 rect。注意：rightArrow / leftArrow 是固定方向的图形预设箭头块，不能指定起点终点；如需画两点之间的方向性箭头线条，请改用 slide_add_line_shape |
| `fill_color` | string | 否 | 填充颜色（RRGGBB，无 # 前缀）；空串表示无填充 |
| `fill_alpha` | number | 否 | 填充透明度 0~100，0=完全不透明（默认），100=完全透明（整个填充被去掉）；仅 (0, 100) 开区间才显式写入 alpha |
| `border_color` | string | 否 | 边框颜色（RRGGBB）；空串表示无边框；传 "none" 移除边框） |
| `border_dash` | string | 否 | 边框线型，如 solid / dash / dot；空串默认 solid |
| `border_width` | number | 否 | 边框宽度（pt）；<= 0 取默认 1.0 |
| `border_alpha` | number | 否 | 边框透明度 0~100，0=完全不透明（默认），100=完全透明（去掉边框）；仅 (0, 100) 开区间才显式写入 alpha |
---

## `slide_add_shapes`

#### 功能说明
批量在同一幻灯片插入多个形状。shapes 为对象数组，单个对象的字段含义同 slide_add_shape（不再接受 file_id 等顶层字段）。长度必须 >= 1。【重要】每个形状必须设置 fill_color 或 border_color 中的至少一个，否则形状对用户不可见，调用会被拒绝。【重要 — 箭头消歧，与 slide_add_shape 完全一致】本工具仅支持 rightArrow / leftArrow 这两种图形预设箭头块；批量画"从起点到终点的箭头线"请改用 slide_add_line_shapes 并设置 line_type=arrow / doubleArrow。用户说"加箭头"时请先确认要"线条箭头"还是"图形箭头"
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片URL，与 file_id 二选一 |
| `page_index` | number | 否 | 目标幻灯片页索引，从 0 开始 |
| `shapes` | array | 否 | 待插入的形状列表，单元素字段：x / y / w / h / shape_type / fill_color / fill_alpha / border_color / border_dash / border_width / border_alpha。shape_type 可选 rect / ellipse / triangle / rightArrow / leftArrow 等；方向性箭头线条请改用 slide_add_line_shapes |
---

## `slide_add_slide`

#### 功能说明
在演示文稿中插入一张新幻灯片。index 为 0-based 插入位置，必须落在 [0, 当前页数] 区间（等于当前页数即追加到末尾，不支持 -1，越界会报 page insert index out of range）；不确定当前页数时先调 slide_get_info 拿 slide_count；layout_index 为首个母版下的布局序号（0=标题，1=标题+内容 等），默认 0
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片URL，与 file_id 二选一 |
| `index` | number | 否 | 0-based 插入位置，必须 ∈ [0, 当前页数]（=当前页数即追加到末尾），不支持 -1。不确定时先调 slide_get_info 拿 slide_count。 |
| `layout_index` | number | 否 | 布局序号（0=标题，1=标题+内容 等），默认 0 |
---

## `slide_add_slides`

#### 功能说明
在同一位置批量插入多张幻灯片，所有页共用同一布局模板。index 为 0-based 插入位置，必须落在 [0, 当前页数] 区间（=当前页数即追加到末尾，不支持 -1）；不确定当前页数时先调 slide_get_info 拿 slide_count。count 必须 >= 1
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片URL，与 file_id 二选一 |
| `index` | number | 否 | 0-based 插入位置，必须 ∈ [0, 当前页数]（=当前页数即追加到末尾），不支持 -1。不确定时先调 slide_get_info 拿 slide_count。 |
| `count` | number | 否 | 要插入的页数，必须 >= 1 |
| `layout_index` | number | 否 | 布局序号（0=标题，1=标题+内容 等），默认 0 |
---

## `slide_add_table`

#### 功能说明
在指定幻灯片页创建空表格，page_index 从 0 开始计数；坐标与尺寸单位为磅（pt，1pt = 12700 EMU）
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片的URL链接，与 file_id 二选一 |
| `page_index` | number | 否 | 目标幻灯片页索引，从 0 开始计数 |
| `x` | number | 否 | 表格左上角 X 坐标，单位为磅（pt，1pt = 12700 EMU） |
| `y` | number | 否 | 表格左上角 Y 坐标，单位为磅（pt，1pt = 12700 EMU） |
| `w` | number | 否 | 表格总宽度，单位为磅（pt），会在列之间均分 |
| `h` | number | 否 | 表格总高度，单位为磅（pt），会在行之间均分 |
| `rows` | number | 否 | 表格行数，必须大于 0 |
| `cols` | number | 否 | 表格列数，必须大于 0 |
---

## `slide_add_text`

#### 功能说明
在指定幻灯片插入一个文本框。x/y/w/h 单位为磅（pt，1pt = 12700 EMU），w/h 必须 > 0；text 为空串表示空文本框；font_color / fill_color / border_color 均为 6 位 hex（无 # 前缀）；font_size 单位为 pt，<= 0 取默认字号；border_width 单位为 pt，<= 0 取默认 1.0
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片URL，与 file_id 二选一 |
| `page_index` | number | 否 | 目标幻灯片页索引，从 0 开始 |
| `x` | number | 否 | 文本框左上角横坐标（磅 pt，1pt = 12700 EMU） |
| `y` | number | 否 | 文本框左上角纵坐标（磅 pt，1pt = 12700 EMU） |
| `w` | number | 否 | 文本框宽度（磅 pt，1pt = 12700 EMU），必须 > 0 |
| `h` | number | 否 | 文本框高度（磅 pt，1pt = 12700 EMU），必须 > 0 |
| `text` | string | 否 | 文本内容；空串表示空文本框 |
| `font_color` | string | 否 | 字体颜色（RRGGBB，无 # 前缀）；空串使用默认色 |
| `font_name` | string | 否 | 字体名称；空串使用默认字体 |
| `font_size` | number | 否 | 字号（pt）；<= 0 时使用默认字号 |
| `fill_color` | string | 否 | 文本框背景填充色（RRGGBB）；空串表示透明无填充 |
| `border_color` | string | 否 | 文本框边框色（RRGGBB）；空串表示无边框 |
| `border_dash` | string | 否 | 边框线型，如 solid / dash / dot；空串默认 solid |
| `border_width` | number | 否 | 边框宽度（pt）；<= 0 取默认 1.0 |
---

## `slide_add_texts`

#### 功能说明
批量在同一张幻灯片插入多个文本框，单次产生一个 SlideCommand（一次广播），比循环调用 slide_add_text 更高效。texts 为对象数组，单元素字段含义同 slide_add_text（不再接受 file_id 等顶层字段）。长度必须 >= 1
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片URL，与 file_id 二选一 |
| `page_index` | number | 否 | 目标幻灯片页索引，从 0 开始 |
| `texts` | array | 否 | 待插入的文本框列表，单元素字段：x / y / w / h / text / font_color / font_name / font_size / fill_color / border_color / border_dash / border_width |
---

## `slide_append_text`

#### 功能说明
追加文本
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片的URL链接，与 file_id 二选一 |
| `shape_id` | string | 否 | shape ID |
| `text` | string | 否 | 追加文本 |
| `page_index` | integer | 否 | 幻灯片页索引（0-based） |
---

## `slide_change_chart_type`

#### 功能说明
切换图表类型
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片的URL链接，与 file_id 二选一 |
| `shape_id` | string | 否 | 图表 shape ID |
| `new_chart_type` | string | 否 | 目标图表类型 |
| `page_index` | integer | 否 | 幻灯片页索引（0-based） |
---

## `slide_delete_table_cols`

#### 功能说明
从表格 shape 中删除一列或多列，从 index 指定的列开始；count 未传时默认 1，index + count 不能超过当前列数
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片的URL链接，与 file_id 二选一 |
| `page_index` | number | 否 | 目标幻灯片页索引，从 0 开始计数 |
| `shape_id` | string | 否 | 目标表格 shape id |
| `index` | number | 否 | 起始删除列索引，从 0 开始 |
| `count` | number | 否 | 删除列数，未传时默认 1，必须大于 0 |
---

## `slide_delete_table_rows`

#### 功能说明
从表格 shape 中删除一行或多行，从 index 指定的行开始；count 未传时默认 1，index + count 不能超过当前行数
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片的URL链接，与 file_id 二选一 |
| `page_index` | number | 否 | 目标幻灯片页索引，从 0 开始计数 |
| `shape_id` | string | 否 | 目标表格 shape id |
| `index` | number | 否 | 起始删除行索引，从 0 开始 |
| `count` | number | 否 | 删除行数，未传时默认 1，必须大于 0 |
---

## `slide_delete_text`

#### 功能说明
删除文本
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片的URL链接，与 file_id 二选一 |
| `shape_id` | string | 否 | shape ID |
| `index` | integer | 否 | 起始位置 |
| `count` | integer | 否 | 删除长度 |
| `page_index` | integer | 否 | 幻灯片页索引（0-based） |
---

## `slide_duplicate_slide`

#### 功能说明
深拷贝一张或多张幻灯片，副本插入在各自原始页的紧后方（或 target_page_index 指定的位置），保留所有形状、文本、动画和样式。page_indexes 和 target_page_index 均为 0-based 索引
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片URL，与 file_id 二选一 |
| `page_indexes` | array | 否 | 待复制幻灯片的 0-based 页索引列表（整数数组），长度 >= 1 |
| `target_page_index` | number | 否 | 副本插入位置（0-based 索引），不传或 -1 表示默认（紧跟在被复制页后方） |
---

## `slide_find_replace_text`

#### 功能说明
查找替换文本
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片的URL链接，与 file_id 二选一 |
| `search` | string | 否 | 搜索文本 |
| `replace` | string | 否 | 替换文本 |
| `page_index` | integer | 否 | 幻灯片页索引（0-based） |
---

## `slide_find_text`

#### 功能说明
查找文本
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片的URL链接，与 file_id 二选一 |
| `search` | string | 否 | 搜索文本 |
---

## `slide_get_chart_info`

#### 功能说明
查询图表信息
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片的URL链接，与 file_id 二选一 |
| `shape_id` | string | 否 | 图表 shape ID |
| `page_index` | integer | 否 | 幻灯片页索引（0-based） |
---

## `slide_get_comments`

#### 功能说明
查询批注
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片的URL链接，与 file_id 二选一 |
| `page_index` | integer | 否 | 页索引（0-based）；未传或 -1 返回全部页；传 0 仅返回第 1 页 |
---

## `slide_get_group_info`

#### 功能说明
查询组合信息
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片的URL链接，与 file_id 二选一 |
| `group_id` | string | 否 | group shape ID |
| `page_index` | integer | 否 | 幻灯片页索引（0-based） |
---

## `slide_get_info`

#### 功能说明
获取演示文稿元数据：幻灯片总数、有序 slide_ids、幻灯片尺寸（EMU 和磅 pt）。在添加或编辑幻灯片前使用此工具了解结构
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片URL，与 file_id 二选一 |
---

## `slide_get_master_info`

#### 功能说明
获取演示文稿中母版页的详细信息，包含母版 ID、页眉页脚状态、布局列表及母版上的形状。可选传 page_index 仅返回该页关联的母版
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片URL，与 file_id 二选一 |
| `page_index` | number | 否 | 可选：指定幻灯片 0-based 页索引，仅返回该页关联的母版；省略时返回所有母版 |
---

## `slide_get_page_info`

#### 功能说明
获取指定幻灯片上所有形状的摘要信息和动画列表。
返回数据包含：
- `shapes`: 每个形状的 id / 类型 / 位置 / 尺寸 / 文本 / 填充色 / 边框等 16 个字段
- `animations`: 每页的动画序列，每个动画含 shape_id / index / seq_type / category / preset_id / preset_subtype
#### 多页查询
本工具一次只查一页（传 `page_index`）。要遍历全部页，就按 `slide_get_info` 返回的 `slide_ids` 顺序逐页调用——本技能不含批量脚本。

#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片URL，与 file_id 二选一 |
| `page_index` | number | 否 | 目标幻灯片页索引，从 0 开始 |
---

## `slide_get_sections`

#### 功能说明
查询节列表
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片的URL链接，与 file_id 二选一 |
---

## `slide_get_shape_info`

#### 功能说明
查询指定幻灯片中某个形状的详细信息（包含 type / preset_geom / bounds / text / fill / border / 字体属性 等 16 个字段）。仅支持 SHAPE / CONNECTOR / PICTURE 三种类型；其他类型（如 GROUP / TABLE / CHART）返回的 type 字段会标识为对应类型，但部分字段（fill / border 等）可能为空
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片URL，与 file_id 二选一 |
| `page_index` | number | 否 | 目标幻灯片页索引，从 0 开始 |
| `shape_id` | string | 否 | 目标形状的 shape_id |
---

## `slide_get_text`

#### 功能说明
读取文本
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片的URL链接，与 file_id 二选一 |
| `shape_id` | string | 否 | shape ID |
| `page_index` | integer | 否 | 幻灯片页索引（0-based） |
---

## `slide_get_themes`

#### 功能说明
获取当前演示文稿中嵌入的所有主题列表，返回每个主题的 theme_id 和 theme_name
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片URL，与 file_id 二选一 |
---

## `slide_group_shapes`

#### 功能说明
组合形状
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片的URL链接，与 file_id 二选一 |
| `shape_ids` | array | 否 | shape ID 列表 |
| `page_index` | integer | 否 | 幻灯片页索引（0-based） |
---

## `slide_insert_table_cols`

#### 功能说明
在表格 shape 中插入一列或多列。index 是间隙位置：对 M 列表格，有效范围为 [0, M]；count 未传时默认 1；插入后表格总宽度保持不变并重新均分列宽
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片的URL链接，与 file_id 二选一 |
| `page_index` | number | 否 | 目标幻灯片页索引，从 0 开始计数 |
| `shape_id` | string | 否 | 目标表格 shape id |
| `index` | number | 否 | 插入间隙位置；0 表示最左侧，M 表示最右侧 |
| `count` | number | 否 | 插入列数，未传时默认 1，必须大于 0 |
---

## `slide_insert_table_rows`

#### 功能说明
在表格 shape 中插入一行或多行。index 是间隙位置：对 N 行表格，有效范围为 [0, N]；count 未传时默认 1；reference_row_index 指定复制高度的已有行
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片的URL链接，与 file_id 二选一 |
| `page_index` | number | 否 | 目标幻灯片页索引，从 0 开始计数 |
| `shape_id` | string | 否 | 目标表格 shape id |
| `index` | number | 否 | 插入间隙位置；0 表示表格顶部，N 表示表格底部 |
| `reference_row_index` | number | 否 | 新行高度参考行索引（0-based）。未传时按 0 处理（=使用第 0 行的高度作为新行高度）；超出已有行数时新行使用默认行高 |
| `count` | number | 否 | 插入行数，未传时默认 1，必须大于 0 |
---

## `slide_insert_text`

#### 功能说明
插入文本
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片的URL链接，与 file_id 二选一 |
| `shape_id` | string | 否 | shape ID |
| `index` | integer | 否 | 插入位置 |
| `text` | string | 否 | 插入文本 |
| `page_index` | integer | 否 | 幻灯片页索引（0-based） |
---

## `slide_list_anim_types`

#### 功能说明
列出所有支持的动画类型，包含类型名称、分类（entrance / exit / emphasis）以及是否支持方向参数。返回的 type 整数值可直接用于 slide_add_anim 的 anim_type 参数
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一（仅用于 ticket 校验） |
| `file_url` | string | 否 | 在线幻灯片URL，与 file_id 二选一 |
---

## `slide_list_builtin_themes`

#### 功能说明
列出服务端所有内置（预置）主题，返回每个主题的 theme_id 和 theme_name；不依赖文档状态，可在调用 slide_set_theme 前用于查询可用的内置主题 ID
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 可选，仅用于 trace/log |
---

## `slide_merge_table_cells`

#### 功能说明
合并表格 shape 中的矩形单元格区域，区域由 start_row/start_col 和 row_span/col_span 指定；合并后内容来自左上角单元格
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片的URL链接，与 file_id 二选一 |
| `page_index` | number | 否 | 目标幻灯片页索引，从 0 开始计数 |
| `shape_id` | string | 否 | 目标表格 shape id |
| `start_row` | number | 否 | 合并区域左上角行索引，从 0 开始 |
| `start_col` | number | 否 | 合并区域左上角列索引，从 0 开始 |
| `row_span` | number | 否 | 合并区域行跨度，必须大于 0 |
| `col_span` | number | 否 | 合并区域列跨度，必须大于 0 |
---

## `slide_modify_comment`

#### 功能说明
修改批注
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片的URL链接，与 file_id 二选一 |
| `text` | string | 否 | 批注文本（覆盖式：传空串会清空原文，不修改请省略此字段） |
| `author_name` | string | 否 | 作者名称（覆盖式：传空串会清空原作者名） |
| `<commentKeyArgs>` | object | 否 | 更多参数见加载后的工具 schema |
---

## `slide_move_anim`

#### 功能说明
移动指定形状的动画在序列中的位置（从 from_index 移到 to_index）
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片URL，与 file_id 二选一 |
| `page_index` | number | 否 | 目标幻灯片页索引，从 0 开始 |
| `shape_id` | string | 否 | 目标形状的 shape_id |
| `from_index` | number | 否 | 动画当前索引（0-based） |
| `to_index` | number | 否 | 动画目标索引（0-based） |
---

## `slide_move_section`

#### 功能说明
移动节
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片的URL链接，与 file_id 二选一 |
| `section_id` | string | 否 | 节 ID |
| `to_section_index` | integer | 否 | 目标节序号 |
---

## `slide_move_slide`

#### 功能说明
移动一张或多张幻灯片到指定位置。移动后第一张被移动的幻灯片将出现在 to_index 处
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片URL，与 file_id 二选一 |
| `page_indices` | array | 否 | 待移动幻灯片的 0-based 页索引列表（整数数组），长度 >= 1 |
| `to_index` | number | 否 | 目标位置（0-based），第一张被移动页将出现在此位置 |
---

## `slide_remove_anim`

#### 功能说明
移除指定形状的某个动画。index 为动画在形状动画序列中的位置（0-based）
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片URL，与 file_id 二选一 |
| `page_index` | number | 否 | 目标幻灯片页索引，从 0 开始 |
| `shape_id` | string | 否 | 目标形状的 shape_id |
| `index` | number | 否 | 要移除的动画索引（0-based） |
---

## `slide_remove_comment`

#### 功能说明
删除批注
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片的URL链接，与 file_id 二选一 |
| `<commentKeyArgs>` | object | 否 | 更多参数见加载后的工具 schema |
---

## `slide_remove_section_with_slides`

#### 功能说明
删除节及其幻灯片
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片的URL链接，与 file_id 二选一 |
| `section_id` | string | 否 | 节 ID |
---

## `slide_remove_sections`

#### 功能说明
删除节（保留幻灯片）
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片的URL链接，与 file_id 二选一 |
| `section_ids` | array | 否 | 节 ID 列表 |
---

## `slide_remove_shapes`

#### 功能说明
从指定幻灯片删除一个或多个形状。shape_ids 为待删除的形状 ID 列表，长度必须 >= 1
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片URL，与 file_id 二选一 |
| `page_index` | number | 否 | 目标幻灯片页索引，从 0 开始 |
| `shape_ids` | array | 否 | 待删除的形状 ID 字符串数组，长度 >= 1 |
---

## `slide_remove_slide`

#### 功能说明
删除指定位置的幻灯片。page_index 为 0-based 页索引
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片URL，与 file_id 二选一 |
| `page_index` | number | 否 | 待删除幻灯片的 0-based 页索引 |
---

## `slide_rename_section`

#### 功能说明
重命名节
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片的URL链接，与 file_id 二选一 |
| `section_id` | string | 否 | 节 ID |
| `name` | string | 否 | 节名称 |
---

## `slide_reorder_shape`

#### 功能说明
调整指定形状的 z-order 层级。op 取值：0=置于底层 / 1=下移一层 / 2=上移一层 / 3=置于顶层。shape_ids 为待调整顺序的形状 ID 列表，长度必须 >= 1
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片URL，与 file_id 二选一 |
| `page_index` | number | 否 | 目标幻灯片页索引，从 0 开始 |
| `shape_ids` | array | 否 | 待调整 z-order 的形状 ID 字符串数组，长度 >= 1 |
| `op` | number | 否 | z-order 操作类型：0=置底 / 1=下移 / 2=上移 / 3=置顶 |
---

## `slide_reorder_shapes_in_group`

#### 功能说明
重排组合内形状
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片的URL链接，与 file_id 二选一 |
| `group_id` | string | 否 | group shape ID |
| `shape_ids` | array | 否 | 子 shape ID 列表 |
| `to_index` | integer | 否 | 目标层级序号 |
| `page_index` | integer | 否 | 幻灯片页索引（0-based） |
---

## `slide_reply_comment`

#### 功能说明
回复批注
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片的URL链接，与 file_id 二选一 |
| `page_index` | integer | 否 | 页索引 |
| `group_id` | string | 否 | 批注分组 ID |
| `text` | string | 否 | 回复文本 |
| `author_name` | string | 否 | 作者名称 |
---

## `slide_set_anim_properties`

#### 功能说明
修改指定形状某个动画的类型和方向。index 为动画在序列中的索引（0-based）；anim_type 为新动画类型；anim_subtype 为新方向（0 表示不需要）
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片URL，与 file_id 二选一 |
| `page_index` | number | 否 | 目标幻灯片页索引，从 0 开始 |
| `shape_id` | string | 否 | 目标形状的 shape_id |
| `index` | number | 否 | 要修改的动画索引（0-based） |
| `anim_type` | number | 否 | 新的动画类型整数值 |
| `anim_subtype` | number | 否 | 新的动画方向整数值，0 表示不需要 |
---

## `slide_set_anim_trigger`

#### 功能说明
修改指定形状某个动画的触发方式。trigger_shape_id 为触发形状 ID，空串表示设为默认触发（即"单击"播放，跟随默认序列）
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片URL，与 file_id 二选一 |
| `page_index` | number | 否 | 目标幻灯片页索引，从 0 开始 |
| `shape_id` | string | 否 | 目标形状的 shape_id |
| `index` | number | 否 | 要修改的动画索引（0-based） |
| `trigger_shape_id` | string | 否 | 触发形状 ID，空串表示设为默认触发 |
---

## `slide_set_cell_text`

#### 功能说明
向表格 shape 的单个单元格写入纯文本。row 和 col 从 0 开始计数；文本可为空，不需要传入段落结束符
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片的URL链接，与 file_id 二选一 |
| `page_index` | number | 否 | 目标幻灯片页索引，从 0 开始计数 |
| `shape_id` | string | 否 | 目标表格 shape id |
| `row` | number | 否 | 目标单元格行索引，从 0 开始 |
| `col` | number | 否 | 目标单元格列索引，从 0 开始 |
| `text` | string | 否 | 写入单元格的纯文本，可为空 |
---

## `slide_set_default_font`

#### 功能说明
设置默认字体
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片的URL链接，与 file_id 二选一 |
| `latin_font` | string | 否 | 西文字体名 |
| `ea_font` | string | 否 | 东亚字体名 |
| `font_size` | number | 否 | 默认字号 pt |
| `font_color` | string | 否 | 字体颜色 RRGGBB |
| `options` | object | 否 | 额外字体选项（bold / italic / spacing 等；spacing 单位 pt，如 3 表示 3pt，范围 -50~50） |
---

## `slide_set_notes_text`

#### 功能说明
设置或覆盖指定幻灯片的备注页（演讲者备注）文本，page_index 从 0 开始计数；text 为空字符串时表示清空备注页文本
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片的URL链接，与 file_id 二选一 |
| `page_index` | number | 否 | 待设置备注的幻灯片页索引，从 0 开始计数 |
| `text` | string | 否 | 备注页文本；空字符串表示清空当前备注 |
---

## `slide_set_page_properties`

#### 功能说明
设置幻灯片页面级属性，包括背景填充（纯色/图片/渐变）和可见性。仅修改传入的属性，未传的保持不变。
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片URL，与 file_id 二选一 |
| `page_index` | number | 否 | 目标幻灯片 0-based 页索引 |
| `visible` | bool | 否 | 可见性：true=显示，false=隐藏；省略不修改 |
| `fill_type` | string | 否 | 背景填充类型：solid / image / gradient；省略不修改背景 |
| `fill_color` | string | 否 | fill_type=solid 时的背景色（RRGGBB）；空串清除背景 |
| `fill_alpha` | number | 否 | 背景透明度 0~100，0=完全不透明（默认），100=完全透明；solid/gradient 路径写入 srgb alpha，image 路径写入 blip.alphaModFix.amt |
| `image` | string | 否 | fill_type=image 时的图片（data URI / 本地绝对路径，不接受远程 URL） |
| `stretch` | bool | 否 | fill_type=image 时是否拉伸铺满整页；默认 true。设为 false 时图片按 tile_* 系列参数平铺（仅此时 tile_alignment / tile_flip / tile_tx / tile_ty / tile_sx / tile_sy 才生效） |
| `tile_alignment` | string | 否 | 平铺对齐锚点（仅 fill_type=image && stretch=false 时生效）；常用取值：tl / t / tr / l / ctr / r / bl / b / br（左上 / 上 / 右上 / 左 / 居中 / 右 / 左下 / 下 / 右下） |
| `tile_flip` | string | 否 | 平铺翻转模式（仅 fill_type=image && stretch=false 时生效）；OOXML 取值：none / x / y / xy |
| `tile_tx` | number | 否 | 平铺水平偏移（EMU；仅 fill_type=image && stretch=false 时生效） |
| `tile_ty` | number | 否 | 平铺垂直偏移（EMU；仅 fill_type=image && stretch=false 时生效） |
| `tile_sx` | number | 否 | 平铺水平缩放（1/100000；仅 fill_type=image && stretch=false 时生效） |
| `tile_sy` | number | 否 | 平铺垂直缩放（1/100000；仅 fill_type=image && stretch=false 时生效） |
| `gradient_stops` | array | 否 | fill_type=gradient 时的色标列表（至少 2 项），每项含 color(RRGGBB) 和 pos(0~100000) |
| `gradient_angle` | number | 否 | 渐变角度（1/60000 度） |
---

## `slide_set_shape_properties`

#### 功能说明
修改幻灯片中一个或多个形状的属性。支持三种使用模式：\n  (A) 单形状模式：传入 shape_id + 属性字段（位置/尺寸/旋转/填充/边框）。\n  (B) 批量一对一模式：传入 shapes 数组，每项包含 shape_id 及各自的属性（填充/边框/位置/尺寸/旋转）。视觉属性变更合并为一次撤销单元，transform 变更合并为另一次撤销单元。\n  (C) 批量多对一模式：传入 shape_ids 数组 + 顶层属性，所有形状统一应用相同变更。\n未指定的属性保持不变。\n形状类型支持说明：\n  - 普通形状(shape/connector)：支持 fill_color / fill_alpha / border_color / border_alpha / border_width / border_dash / 位置尺寸旋转。\n  - 图片形状(picture)：支持 fill_alpha（控制整张图片透明度）/ border_color / border_alpha / border_width / border_dash / 位置尺寸旋转；不支持 fill_color（图片颜色由图片本身决定）。\n  - 其他类型（表格、图表等）：仅支持位置/尺寸/旋转，不支持 fill/border 颜色属性。\n坐标 / 尺寸单位为磅（pt，1pt = 12700 EMU）；rotation 单位为度；border_width 单位为磅（pt）；border_dash 为 OOXML STPresetLineDashVal 字符串（如 "solid" / "dash" / "dashDot"）
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片URL，与 file_id 二选一 |
| `page_index` | number | 否 | 目标幻灯片页索引，从 0 开始 |
| `shape_id` | string | 否 | 单形状模式 (A)：要修改的形状 ID |
| `shapes` | array | 否 | 批量一对一模式 (B)：对象数组，每项包含 shape_id 及其独立的属性（fill_color/fill_alpha/border_color/border_alpha/border_width/border_dash/x/y/w/h/rotation）。与 shape_id、shape_ids 互斥 |
| `shape_ids` | array | 否 | 批量多对一模式 (C)：形状 ID 数组，所有形状统一应用顶层属性。与 shape_id、shapes 互斥 |
| `fill_color` | string | 否 | 十六进制填充色（如 "FF0000"）。传 "none" 移除填充。不传则保持不变。图片形状不支持此属性 |
| `fill_alpha` | number | 否 | 填充透明度，百分比 0-100（0=完全不透明，100=完全透明）。对普通形状控制 solidFill 透明度；对图片形状控制图片整体透明度（alphaModFix）。设置 fill_color 时若不传则默认 0 |
| `border_color` | string | 否 | 十六进制边框色（如 "000000"）。传 "none" 移除边框。不传则保持不变。普通形状和图片形状均支持 |
| `border_alpha` | number | 否 | 边框透明度，百分比 0-100（0=完全不透明，100=完全透明）。设置 border_color 时若不传则默认 0。普通形状和图片形状均支持 |
| `border_width` | number | 否 | 边框宽度，单位磅（1pt=12700 EMU）。不传则保持不变 |
| `border_dash` | string | 否 | 边框线型：solid/dot/dash/lgDash/dashDot/lgDashDot/lgDashDotDot/sysDash/sysDot/sysDashDot/sysDashDotDot。不传则保持不变 |
| `x` | number | 否 | 新的 X 坐标，单位磅。不传则保持不变 |
| `y` | number | 否 | 新的 Y 坐标，单位磅。不传则保持不变 |
| `w` | number | 否 | 新的宽度，单位磅。不传则保持不变 |
| `h` | number | 否 | 新的高度，单位磅。不传则保持不变 |
| `rotation` | number | 否 | 旋转角度（度），如 90 表示顺时针旋转 90°。不传则保持不变 |
---

## `slide_set_slide_size`

#### 功能说明
设置幻灯片尺寸
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片的URL链接，与 file_id 二选一 |
| `aspect_ratio` | number | 否 | 页面宽高比：1=4:3, 2=16:9 |
| `scale_mode` | string | 否 | 缩放模式：default（等比缩放）/ no_scale（不缩放，居中）/ enlarge（向放大方向缩放）；空串默认 default |
| `scale_master_layout` | bool | 否 | 是否同步缩放 master / layout 页（默认 false） |
---

## `slide_set_text_property`

#### 功能说明
设置文本格式
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片的URL链接，与 file_id 二选一 |
| `shape_id` | string | 否 | shape ID |
| `index` | integer | 否 | 起始字符偏移（utf-16 code unit） |
| `count` | integer | 否 | 区间字符数 |
| `color` | string | 否 | 文字颜色 RRGGBB |
| `font_size` | number | 否 | 字号 pt；<=0 表示不修改 |
| `font_name` | string | 否 | 字体名 |
| `bold` | bool | 否 | 粗体 |
| `italic` | bool | 否 | 斜体 |
| `underline` | string | 否 | 下划线类型，如 single / double / none |
| `strikethrough` | string | 否 | 删除线类型，如 single / double / none |
| `letter_spacing` | number | 否 | 字符间距 |
| `baseline` | number | 否 | 基线偏移 |
---

## `slide_set_theme`

#### 功能说明
设置演示文稿的主题。支持两种模式：(1) switch：传入已存在于文档中的 theme_id，切换到该主题；(2) builtin：is_builtin=true，传入内置主题 ID（可通过 slide_list_builtin_themes 获取），由服务端自动加载内置 ThemeElements
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片URL，与 file_id 二选一 |
| `theme_id` | string | 否 | 目标主题 ID（必填） |
| `is_builtin` | bool | 否 | 是否使用内置主题（true 时 theme_id 须为内置主题 ID） |
---

## `slide_ungroup_shapes`

#### 功能说明
取消组合
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片的URL链接，与 file_id 二选一 |
| `group_id` | string | 否 | group shape ID |
| `page_index` | integer | 否 | 幻灯片页索引（0-based） |
---

## `slide_unmerge_table_cells`

#### 功能说明
取消表格 shape 中指定矩形区域的单元格合并，区域由 start_row/start_col 和 row_span/col_span 指定
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片的URL链接，与 file_id 二选一 |
| `page_index` | number | 否 | 目标幻灯片页索引，从 0 开始计数 |
| `shape_id` | string | 否 | 目标表格 shape id |
| `start_row` | number | 否 | 区域左上角行索引，从 0 开始 |
| `start_col` | number | 否 | 区域左上角列索引，从 0 开始 |
| `row_span` | number | 否 | 区域行跨度，必须大于 0 |
| `col_span` | number | 否 | 区域列跨度，必须大于 0 |
---

## `slide_update_chart_data`

#### 功能说明
更新图表数据
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片的URL链接，与 file_id 二选一 |
| `shape_id` | string | 否 | 图表 shape ID |
| `categories` | array | 否 | 分类标签 |
| `series` | array | 否 | 数据系列 |
| `sub_chart_index` | integer | 否 | 子图表索引 |
| `page_index` | integer | 否 | 幻灯片页索引（0-based） |
---

## `slide_update_group_shape_properties`

#### 功能说明
修改组合内形状属性
#### 参数说明
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `file_id` | string | 否 | 文档ID，与 file_url 二选一 |
| `file_url` | string | 否 | 在线幻灯片的URL链接，与 file_id 二选一 |
| `<groupPropertyArgs>` | object | 否 | 更多参数见加载后的工具 schema |
---

