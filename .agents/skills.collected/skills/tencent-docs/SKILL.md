---
name: tencent-docs
description: '当用户要在腾讯文档（docs.qq.com）里新建、读取、改写、整理在线文档/表格/幻灯片/智能表格/智能文档/思维导图/流程图，或把网页、图片、本地 HTML 存成腾讯文档，或做搜索、移动、导出、权限与知识库空间操作时使用；也用于腾讯文档的收集表/问卷/投票/打卡/报名/接龙（这些需引擎端点，tier-1 只说明边界）。不用于本地 Office 文件排版与 PDF 处理（用 office），也不用于非腾讯文档平台的云文档。'
when_to_use: '腾讯文档, docs.qq.com, 腾讯文档表格, 腾讯文档幻灯片, 智能表格, 智能文档, 收集表, 问卷, 投票, 打卡, 报名表, 接龙, 知识库空间, 腾讯文档导出, 腾讯文档权限, 腾讯文档搜索, 腾讯文档脑图, 网页剪藏, 网页存成文档, Page 上云, 本地HTML转在线页, 流程图, 思维导图'
---
# 腾讯文档（在线文档）

先判档位，再动手；**档位里没有的工具，一个都别试**。

腾讯文档的能力边界不在「文档写得多全」，而在「宿主连到了哪一档」。同一句需求在不同档位下做法可能完全不同，所以每次任务第一步都是探测；第二步才是选品类。

## Outcome Contract

- **Outcome**: 用户在腾讯文档里得到一份可用的在线文档（新建 / 改写 / 转换 / 归档），并拿到可访问链接或导出文件。
- **Done when**: 目标文件存在且经回读校验（对应域的读取接口确认关键区域），或明确告知当前档位不支持并给出替代路径。
- **Evidence**: `file_id` 或 `file_url`、回读结果、或「某档位不可用」的判定依据（错误原文）。
- **Authorization**: 只读与新建可直接做；覆盖（`smartcanvas.overwrite_page`、`aicanvas.reimport_page`）、删除（`manage.delete_file`、`slide_remove_slide`、`smartcanvas.delete_page`）、改权限（`manage.set_privilege`）前必须先问用户。

## 第一步：判档位

1. 调 `get_user_info`。返回昵称/用户 ID → **tier-1**：可用 251 条，按下面的域参考执行。
2. tier-1 不通但有引擎端点（doc/sheet/slide/form 四个 `/api/v6/*/mcp`）→ **tier-2**：在 251 条之外再加 144 条，见 `references/tier2-delta.md`，收集表见 `references/form.md`。
3. 两者都不通 → **tier-3**：文档能力全部不可用。请用户去宿主插件页连接账号；**不要**用脚本伪造连接、不要让用户粘 token、不要调用 `manage.*`。

判定细节、降级动作、错误信号见 `references/tier.md`。

**动大表之前先读 `references/guides/quota-and-browser.md`**：每日配额只有 2,000 / 20,000 / 40,000 次，一次全表扫描就是上百次调用；配额耗尽后可以转浏览器（CDP）直接粘贴，那部分不占 MCP 配额。

## 第二步：选品类

| 用户想要 | 品类 | 首选创建 | 参考 |
|---|---|---|---|
| 公文 / 合同 / 报告，要 Word 排版 | Word | `doc.create_with_markdown` | `references/doc.md` |
| 数据表、统计、筛选 | Excel 表格 | `manage.create_file`（sheet） | `references/sheet.md` |
| 演示文稿、整套 PPT | 幻灯片 | `create_slide`（AI）或 `manage.create_file`（slide） | `references/slide.md` |
| 改某一页 PPT（tier-1） | 幻灯片 | `slide_get_info` → `slide_get_page_info` → `slide_add_texts` / `slide_set_shape_properties` | `references/slide.md`、`references/guides/slide-workflow.md` 的「0.5 tier-1 路径」 |
| 长文、笔记、多级页面 | 智能文档 | `create_smartcanvas_by_mdx` | `references/smartcanvas.md` |
| 台账、多视图、自动化 | 智能表格 | `manage.create_file`（smartsheet） | `references/smartsheet.md` |
| 问卷 / 投票 / 打卡 / 报名 / 接龙 | 收集表（仅 tier-2） | `form_create_questionnaire`；tier-1 只能说明边界并给替代方案 | `references/form.md`、`references/guides/form-workflow.md` |
| 脑图 / 流程图 | 图形 | `create_mind_by_markdown` / `create_flowchart_by_mermaid` | `references/ocr.md` |
| 本地 HTML 变成在线页 | Page | `.aipage` → `manage.pre_import` | `references/aipage.md` + `references/guides/aipage-guide.md` |

## 标准流程：从零产出

1. 判档位、选品类（上两步）。
2. 建文件：Word 用 `doc.create_with_markdown`；智能文档用 `create_smartcanvas_by_mdx`；PPT 用 `create_slide`；其余用 `manage.create_file`。
3. 写内容：按域的写入工具逐块写；智能文档正文按 MDX 写（`references/guides/mdx.md`），PPT 按设计流程写（`references/guides/slide-workflow.md`）。
4. 回读校验：`doc.resolve_document_structure` / `sheet.get_cell_data` / `slide_get_page_info` / `smartcanvas.read`。
5. 交付：给 `file_url`；要本地文件走 `manage.export_file` → `manage.export_progress` 轮询到 100。

## 标准流程：改已有文档

1. `manage.search_file` 拿 `file_id`（用户给链接就传 `file_url`）。
2. 读结构：`doc.get_outline`、`sheet.get_sheet_info`、`slide_get_info` → `slide_get_page_info`、`smartcanvas.find`。**不猜页索引、单元格、块 ID。**
3. 只动需要动的一处；批量写从后往前，或每步重读位置。
4. 回读同一区域确认，再报告改了什么。

## 场景路由

| 要做的 | 工具参考 | 深度指引 |
|---|---|---|
| Word 排版、表格、图片、批注、修订 | `references/doc.md` | `references/params/doc.md` |
| 表格读写、样式、合并、筛选、冻结 | `references/sheet.md` | `references/guides/sheet-workflow.md` |
| PPT 整套生成、逐页改、动画、主题 | `references/slide.md` | `references/guides/slide-workflow.md` |
| 智能文档块编辑、页面树、附件 | `references/smartcanvas.md` | `references/guides/smartcanvas-guide.md` |
| 智能表字段/记录/视图/自动化/仪表盘 | `references/smartsheet.md` | `references/params/smartsheet.md` |
| 文件搜索/移动/复制/删除/导入/导出/权限 | `references/manage.md` | `references/guides/workflows.md` |
| 知识库空间与目录树 | `references/space.md` | `references/params/space.md` |
| 图片转文档、脑图、流程图 | `references/ocr.md` | `references/guides/ocr-guide.md`、`references/guides/diagram-guide.md` |
| 网页剪藏、正文读取、图片上传 | `references/common.md` | `references/guides/workflows.md` |
| 本地 HTML 上云、Page 二次编辑 | `references/aipage.md` | `references/guides/aipage-guide.md` |

## 五条纪律

- **工具名写全名**：`sheet.set_range_value`、`smartcanvas.overwrite_page`。本文件里 `1.` 这类编号只是排版，不是工具名的一部分。
- **加载后的名字带哈希后缀**：`load_tools` 装完，真实调用名形如 `mcp__tencent-docs__sheet_get_cell_data_<哈希>`，以加载返回的名字为准，不要自己拼。
- **先读后写**：页索引、块 ID、单元格坐标、字段 ID 全从读取接口取；写操作会让位置漂移。
- **异步两段式**：导入、导出、剪藏、AI 生成幻灯片，拿到任务标识只是开始，必须查到 100。
- **单位与格式**：页索引 0-based；幻灯片坐标是磅（pt）；颜色 6 位 hex 不带 `#`；详见 `references/conventions.md`。

## 出问题先看这张表

| 现象 | 去哪查 |
|---|---|
| 工具加载不出来、报 does not offer | `references/errors.md`（档位边界） |
| 调用报 400006 / 400007 | `references/errors.md`（授权 / VIP） |
| 报 insufficient_scope | `references/errors.md`（授权范围不足，删除类常见） |
| 参数不知道填什么 | `references/params/<域>.md`，仍不确定就看加载后的 schema |
| 单位、索引、颜色、返回结构 | `references/conventions.md` |
| 想知道哪些是实测过的 | `references/verified.md` |

## 完工自检

1. 回读关键区域，确认不是「调用成功但内容空」。
2. 确认交付物是 `file_url` 或导出文件，且用户能打开。
3. 报告改了哪几处、用什么工具改的；涉及覆盖或删除时说明已获授权。

## 边界

- 本地 Office 排版、PDF 处理不在本技能内（用 `office`）。
- tier-1 无收集表；要问卷只能走 tier-2，或改用表格/智能表格近似。
- 本技能不配置 MCP 连接、不保存 token；连接由宿主插件页负责。
- **删除类操作可能被授权范围挡下**（需 `docs:manage`）；被挡时如实告知用户，不要绕过。
- 实测校准记录见 `references/verified.md`：哪些调用真跑过、返回长什么样、哪些被 scope 挡住。
- 维护：`scripts/tier2_refresh.js` 可重新拉取四个引擎端点的工具清单并对比基线。
