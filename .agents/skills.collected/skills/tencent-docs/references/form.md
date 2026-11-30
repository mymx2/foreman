# 收集表（仅 tier-2）

`form_*` 实测 **31 条**（参考文档记的是 22 条，漏计 9 条），只住在 `https://docs.qq.com/api/v6/form/mcp`。**tier-1 下一条都不可用**。

## 前置条件

- 宿主需已连接 form-mcp 端点（与主入口共用同一账号授权）。
- 不要把「`manage.create_file` 能建收集表文件」当成「能用收集表」：建出来是空文件，没有工具发出去或收数据。
- 现场实测：tier-1 下 `load_tools(["form_create_questionnaire"])` 会报 `MCP server tencent-docs does not offer ...`，这是档位边界，不是名字写错。

## 工具

- `form_attachment_summary` —— 按附件题统计收集表的附件提交情况。所有计数均为“提交次数”口径（等于提交记录条数、人次）：同一个人多次提交会被重复计入，因此不是提交人数；一道题一次提交里上传了几个文件也只算 1 次，因此也不是附件文件个数。返回每道附件题的提交次数、缺交次数与全表总提交次数。本工具不提供按人去重的提交人数，也不提供
- `form_create_by_template` —— 按官方模板创建收集表草稿，返回新文件链接和就绪状态。仅 READY 时可继续编辑；编辑前调用 form_get_context 获取新文件题目 ID 和 base_version。未就绪、创建结果待确认或调用超时时，不自动重新创建。（FORM）
- `form_create_checkin` —— 从官方模板创建打卡收集表，并设置用户确认的标题和说明。打卡主体由模板提供，不接受普通题目。（FORM）
- `form_create_file_collection` —— 从官方模板创建文件收集表。请求必须至少包含一道文件题。（FORM）
- `form_create_following` —— 从官方模板创建接龙收集表，保留产品原生接龙主体。（FORM）
- `form_create_normal` —— 从官方模板创建普通收集表，并设置用户确认的标题、说明和初始题目；调用前应向用户展示草案并获得确认。（FORM）
- `form_create_questionnaire` —— 从官方模板创建问卷收集表，并设置用户确认的标题、说明和初始题目。（FORM）
- `form_create_roster` —— 创建通用或家校名单，不自动绑定表单。创建结果未知时不要重复创建。（FORM）
- `form_create_vote` —— 从官方模板创建投票收集表。请求必须至少包含一道投票题。（FORM）
- `form_get_checkin_config` —— 读取打卡收集表的打卡方式、选项、昵称/图片/位置和同日重复打卡配置。编辑器“定时和重复”面板请使用 form_get_periodic_config。（FORM）
- `form_get_collection_pause` —— 读取普通收集表、投票、打卡或接龙的手动暂停开关。需要表主或管理员权限。实际收集状态还受起止时间和周期限制。（FORM）
- `form_get_collection_time` —— 读取表单的定时开始和自动截止时间，与重复收集设置独立。（FORM）
- `form_get_context` —— 读取收集表的标题、说明、题目、分组和写入版本。编辑前必须先调用本工具；写入时必须回传 base_version。（FORM）
- `form_get_cross_analysis` —— 对收集表做行×列交叉统计（透视表），返回每对字段的选项共现计数矩阵。仅支持含有效选项的普通单选、多选和下拉题。使用前先不传 row_fields/col_fields，进入发现模式获取 analyzable_fields，据此与用户确认行、列字段后再查询。发现模式不做交叉聚合，total_recor
- `form_get_following_config` —— 读取接龙收集表的预设备注。预设备注显示在接龙编辑页“填写备注”输入框中，不等同于填写人已经提交的接龙内容。（FORM）
- `form_get_periodic_config` —— 读取重复收集设置：启用状态、周期、填写日期、周期起止时间、每天允许填写时间和提醒策略。支持普通收集表、问卷、文件收集和打卡；投票、作业、接龙不支持重复收集。表单定时开始和自动截止是独立设置，不通过本工具读取。（FORM）
- `form_get_question_stats` —— 按题目 ID 读取单题或少量题统计素材。高基数或不支持题型会返回 over_limit 或 unsupported_reason。（FORM）
- `form_get_result_overview` —— 读取收集表结果页轻量概览素材。只返回提交量、回收趋势、来源分布和可分析字段，不返回记录明细。（FORM）
- `form_get_roster_config` —— 读取收集表当前绑定名单、可选名单和关系版本。（FORM）
- `form_get_submission_notify_config` —— 读取设置页的「有人填写后通知我」。支持普通收集表、打卡、接龙和投票，仅表主可读。（FORM）
- `form_get_template` —— 读取官方收集表模板的题目、正文和可继承设置，用于判断模板是否适用和制定修改方案。返回的题目 ID 仅属于模板，不能用于编辑新建收集表。（FORM）
- `form_query_records` —— 按结构化筛选条件分页查询提交记录摘要或指定题目答案。必须显式指定返回字段，禁止一次返回全量答案。（FORM）
- `form_submission_checklist` —— 分页列出收集表的提交情况名单：scope=SUBMISSION_SCOPE_SUBMITTED 返回已提交成员（姓名+提交时间），scope=SUBMISSION_SCOPE_UNSUBMITTED 返回未提交成员。名单为整表维度（谁交了/没交这张表），不是单道附件题维度。未提交名单依赖应交人群基线
- `form_update_checkin_config` —— 基于最新 base_version 修改打卡专属配置；选项打卡必须同时提供有效选项。写入后会回读确认实际生效配置。（FORM）
- `form_update_collection_pause` —— 手动暂停或恢复普通收集表、投票、打卡或接龙。需要表主或管理员权限。先读取并展示预览，确认后写入并回读。无需重新发布，保留原有起止时间和周期限制。（FORM）
- `form_update_collection_time` —— 设置表单定时开始和自动截止时间。必须同时提供两个 Unix 秒值，0 表示不限制；先读取并展示预览，写入后回读。（FORM）
- `form_update_content` —— 基于最新 base_version 修改表单标题、说明和题目。使用 operations 的 ADD、UPDATE 或 CHANGE_KIND；UPDATE 必须通过 update_fields 明确修改字段。（FORM）
- `form_update_following_config` —— 基于最新 base_version 修改接龙收集表的预设备注。调用前应展示用户可见预览；写入后会回读确认。（FORM）
- `form_update_periodic_config` —— 修改重复收集设置。先调用 form_get_periodic_config 并向用户展示预览；enabled=true 时必须提供周期、允许填写时间和对应填写日期，写入后会回读确认。支持普通收集表、问卷、文件收集和打卡；不用于设置表单定时开始或自动截止。（FORM）
- `form_update_roster_config` —— 按完整目标集合设置填写名单。action=SET 设置非空名单，action=CLEAR 清空名单；使用最新 roster_version。（FORM）
- `form_update_submission_notify_config` —— 设置「有人填写后通知我」。支持普通收集表、打卡、接龙和投票，仅表主可改。先读取并展示预览，写入后回读。保存后无需重新发布。（FORM）

tier-1 用户要问卷/投票/打卡时：说明该能力需引擎端点，或改用表格/智能表格近似替代。
