# 技能清单 (Skills Catalog)

按领域组织的技能清单。每个领域包含安装命令和技能索引。

> 安装时请用 `--skill` 显式指定需要的技能，禁止直接安装整个仓库。
> `-g` 为全局安装；`--agent codex` 为项目级安装（根目录执行）；`--agent openclaw` 在 `.agents/skills.collected/` 目录下执行。

---

## 全局技能（-g 全局安装，所有项目可用）

### 安装命令

```bash
# openai/skills
vpx skills add openai/skills --skill screenshot -g -y
```

### 技能索引

| 技能 | 来源 | 一句话 |
|------|------|--------|
| `screenshot` | openai/skills | 桌面/系统截图：全屏、指定应用或窗口、像素区域 |

---

## 项目技能（本仓自包含安装示例）

> ⚠️ **仅作案例，不实际安装。** 演示如何把本仓 `.agents/skills/` 下的本地技能用 skills CLI 以本地路径方式安装。
> 原 `openai/plugins` 4 技能（gh-address-comments / gh-fix-ci / github / yeet）已于 2026-08-26（PR #388）被上游删除，现合并为单个本地技能 `gh-toolkit`，无上游、手动维护。

### 安装命令（示例）

```bash
# 本地路径安装 —— 指向本仓技能目录
# --agent codex 项目级（根目录执行），安装到 ./.agents/skills/
vpx skills add ./.agents/skills/gh-toolkit --agent codex -p -y

# 或 openclaw 项目级（.agents/skills.collected/ 下执行），安装到 ./skills/
# vpx skills add ../skills/gh-toolkit --agent openclaw -p -y
```

> 本地技能已在 `.agents/skills/` 生效，无需再装；此处仅演示 `add <local-path>` 的用法。

### 技能索引

| 技能 | 来源 | 一句话 |
|------|------|--------|
| `gh-toolkit` | 本仓自包含（原 openai/plugins 4 技能合并） | PR 评论分析 / CI 失败诊断 / 提交发布开 PR 三合一 |

---

## rbz-artifact — 设计与创意

Tech: 文档生成、视觉设计、演示文稿

### 安装命令

```bash
# anthropics/skills
vpx skills add anthropics/skills \
  --skill algorithmic-art \
  --skill brand-guidelines \
  --skill canvas-design \
  --skill doc-coauthoring \
  --skill docx \
  --skill frontend-design \
  --skill internal-comms \
  --skill pdf \
  --skill pptx \
  --skill slack-gif-creator \
  --skill theme-factory \
  --skill web-artifacts-builder \
  --skill webapp-testing \
  --skill xlsx \
  --agent openclaw -p -y

vpx skills add https://github.com/standardagents/arrow-js/blob/main/packages/skill/resources/skill --agent openclaw -p -y

vpx skills add slidevjs/slidev --skill slidev --agent openclaw -p -y

# cathrynlavery/diagram-design
vpx skills add cathrynlavery/diagram-design --skill diagram-design --agent openclaw -p -y
```

> `storyset` 为个人创建，无 skills.sh 安装命令。
> `jianying` 为本地维护（吸收 skills.sh `capcut-edit` 的草稿写保护约束），无上游一键安装命令。

### 技能索引

| 技能 | 来源 | 一句话 |
|------|------|--------|
| `docx` | anthropics/skills | Word 文档生成与读取 |
| `xlsx` | anthropics/skills | Excel 表格解析与导出 |
| `pptx` | anthropics/skills | PowerPoint 幻灯片生成 |
| `pdf` | anthropics/skills | PDF 渲染与处理 |
| `canvas-design` | anthropics/skills | Canvas 动态图形与海报 |
| `frontend-design` | anthropics/skills | 高保真 UI 设计还原 |
| `algorithmic-art` | anthropics/skills | 算法生成艺术 |
| `theme-factory` | anthropics/skills | 主题工厂与 Design Tokens |
| `brand-guidelines` | anthropics/skills | 品牌色彩与排版规范 |
| `internal-comms` | anthropics/skills | 内部沟通文档模板 |
| `doc-coauthoring` | anthropics/skills | 协同文档编写 |
| `web-artifacts-builder` | anthropics/skills | Web 构建产物沙盒 |
| `webapp-testing` | anthropics/skills | Web 应用测试策略 |
| `slack-gif-creator` | anthropics/skills | Slack 动图生成 |
| `arrow-js` | standardagents/arrow-js | 轻量响应式 UI 框架 |
| `slidev` | slidevjs/slidev | Markdown 幻灯片 |
| `storyset` | 个人创建 | Storyset 插画检索、下载、品牌换色与动画 SVG/GIF 导出 |
| `ardot` | 本仓（repros + 插件技能吸收） | Ardot 设计工具 MCP 伞技能：像素网格 / 衍生展示区 / 文本布局适配 / 设计稿转代码 / UI 领域规范 |
| `photocraft` | mroxso/artcraft-skills | PhotoCraft 图像编辑自动化：CLI/serve/MCP/control，打印 PDF、RAW 显影、图层选区文字与批处理 |
| `jianying` | 本仓（repros jianying-1/2 + skills.sh 约束） | 剪映专业版 11.8：明文多轨草稿/修改/首页登记 + native 导出 + SRT 生成与烧录，写前备份、抽帧验收 |
| `ai-visual-design` | 本地维护 | AI 视觉生成方法论：图像/品牌资产/系列一致性锚点链/电商详情图/视频镜头语言 + 交付质量门 |
| `diagram-design` | cathrynlavery/diagram-design | 编辑级技术图表：45 种图型，自包含 HTML+SVG，支持品牌配色与 draw.io/Mermaid 重绘 |

---

## rbz-client — Vue 3 + Vite 前端

Tech: Vue 3 Composition API, TypeScript, Vite, UnoCSS, Pinia

### 安装命令

```bash
# antfu/skills（仅保留 7 个一手生成技能；vendored 技能已于 2026-09-25 上游移除，见下方注释）
vpx skills add antfu/skills \
  --skill vue \
  --skill pinia \
  --skill vite \
  --skill vitepress \
  --skill vitest \
  --skill unocss \
  --skill pnpm \
  --agent openclaw -p -y

# 以下 4 个原属 antfu/skills 的 vendored 技能，2026-09-25 上游移除（commit e98e476e），已换到官方独立来源
vpx skills add vueuse/skills --skill vueuse-functions --agent openclaw -p -y
vpx skills add rolldown/tsdown --skill tsdown --agent openclaw -p -y
vpx skills add vercel/turborepo --skill turborepo --agent openclaw -p -y
vpx skills add https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines --agent openclaw -p -y

# vuejs-ai/skills
vpx skills add vuejs-ai/skills \
  --skill vue-best-practices \
  --skill vue-router-best-practices \
  --skill vue-pinia-best-practices \
  --skill vue-testing-best-practices \
  --skill vue-jsx-best-practices \
  --skill vue-debug-guides \
  --skill create-adaptable-composable \
  --agent openclaw -p -y

# unovue/shadcn-vue
vpx skills add unovue/shadcn-vue --agent openclaw -p -y

# open-circle/agent-skills
vpx skills add open-circle/agent-skills \
  --skill valibot \
  --skill formisch \
  --agent openclaw -p -y

# microsoft/playwright-cli
vpx skills add microsoft/playwright-cli --skill playwright-cli --agent openclaw -p -y

# vercel/ai
vpx skills add https://github.com/vercel/ai --skill ai-sdk --agent openclaw -p -y
```

> `vize` 为个人创建/收集，无 skills.sh 安装命令。
> `arrow-js` 来自 standardagents/arrow-js，已包含在上方安装命令中。

### 技能索引

| 技能 | 来源 | 一句话 |
|------|------|--------|
| `vue` | antfu/skills | Vue 3 核心框架 |
| `vue-best-practices` | vuejs-ai/skills | Composition API + TypeScript 最佳实践 |
| `pinia` | antfu/skills | Vue 状态管理 |
| `vite` | antfu/skills | Vite 构建配置与插件 |
| `unocss` | antfu/skills | 即时原子化 CSS 引擎 |
| `vue-router-best-practices` | vuejs-ai/skills | Vue Router 4 导航守卫 |
| `vue-pinia-best-practices` | vuejs-ai/skills | Pinia Store 模式 |
| `vueuse-functions` | vueuse/skills | VueUse 组合式工具 |
| `vue-jsx-best-practices` | vuejs-ai/skills | Vue 中的 JSX 语法 |
| `vue-debug-guides` | vuejs-ai/skills | Vue 3 调试与错误处理 |
| `vue-testing-best-practices` | vuejs-ai/skills | 组件测试与 E2E |
| `create-adaptable-composable` | vuejs-ai/skills | MaybeRef 可复用组合式 |
| `vitest` | antfu/skills | 基于 Vite 的单元测试 |
| `playwright-cli` | microsoft/playwright-cli | 浏览器自动化测试 |
| `pnpm` | antfu/skills | 包管理与 Workspace |
| `tsdown` | rolldown/tsdown | TypeScript 库打包 |
| `turborepo` | vercel/turborepo | Monorepo 构建系统 |
| `vitepress` | antfu/skills | 静态文档站生成 |
| `web-design-guidelines` | vercel-labs/agent-skills | Web 设计与无障碍规范 |
| `shadcn-vue` | unovue/shadcn-vue | shadcn/ui Vue 组件库 |
| `valibot` | open-circle/agent-skills | 轻量 Schema 验证库 |
| `formisch` | open-circle/agent-skills | 类型安全表单库（Valibot 生态） |
| `ai-sdk` | vercel/ai | Vercel AI SDK（LLM 流式对话与工具调用） |
| `vize` | 个人创建 | Vue.js Rust 原生工具链（SFC 编译、Lint、格式化、类型检查、LSP） |

---

## app-mini — 微信小程序

Tech: 微信小程序, Skyline 渲染引擎, glass-easel

### 安装命令

```bash
# wechat-miniprogram/skyline-skills
vpx skills add wechat-miniprogram/skyline-skills \
  --skill skyline-overview \
  --skill skyline-config \
  --skill skyline-components \
  --skill skyline-route \
  --skill skyline-worklet \
  --skill skyline-scroll-api \
  --skill skyline-wxss \
  --agent openclaw -p -y

# wechat-miniprogram/glass-easel
vpx skills add https://github.com/wechat-miniprogram/glass-easel/blob/master/glass-easel-skills/glass-easel --agent openclaw -p -y
```

- `wechat-miniprogram` 和 `tdesign-miniprogram` 为手动收集，无 skills.sh 安装命令。
- `wechatide-skill` 来自微信开发者工具。

### 技能索引

| 技能 | 来源 | 一句话 |
|------|------|--------|
| `wechat-miniprogram` | 手动收集 | 微信小程序框架（模板、组件、API、云开发） |
| `glass-easel` | wechat-miniprogram/glass-easel | 新一代组件运行框架 |
| `tdesign-miniprogram` | 手动收集 | TDesign 小程序组件库（60+ 组件） |
| `skyline-overview` | wechat-miniprogram/skyline-skills | Skyline 架构与迁移概览 |
| `skyline-config` | wechat-miniprogram/skyline-skills | app.json / page.json 配置 |
| `skyline-components` | wechat-miniprogram/skyline-skills | 高性能原生组件 |
| `skyline-route` | wechat-miniprogram/skyline-skills | 自定义路由与页面转场 |
| `skyline-worklet` | wechat-miniprogram/skyline-skills | UI 线程动画 |
| `skyline-scroll-api` | wechat-miniprogram/skyline-skills | 滚动控制与下拉刷新 |
| `skyline-wxss` | wechat-miniprogram/skyline-skills | WXSS/CSS 支持范围 |
| `wechatide-skill` | 手动收集 | 微信开发者工具 wechatide |

---

## app-android — Android 原生

Tech: Kotlin, Jetpack Compose, Android SDK

### 安装命令

```bash
# android/skills
vpx skills add android/skills \
  --skill android-cli \
  --skill agp-9-upgrade \
  --skill adaptive \
  --skill android-intent-security \
  --skill appfunctions \
  --skill camerax \
  --skill display-glasses-with-jetpack-compose-glimmer \
  --skill edge-to-edge \
  --skill engage-sdk-integration \
  --skill migrate-xml-views-to-jetpack-compose \
  --skill navigation-3 \
  --skill perfetto-sql \
  --skill perfetto-trace-analysis \
  --skill play-billing-library-version-upgrade \
  --skill play-policy-insights \
  --skill r8-analyzer \
  --skill styles \
  --skill testing-setup \
  --skill verified-email \
  --skill wear-compose-m3 \
  --agent openclaw -p -y
```

### 技能索引

| 技能 | 来源 | 一句话 |
|------|------|--------|
| `android-cli` | android/skills | Android CLI：SDK 设置、模拟器、部署、文档搜索 |
| `agp-9-upgrade` | android/skills | Android Gradle Plugin 9 升级与迁移 |
| `adaptive` | android/skills | 自适应布局：Window Size Classes 与响应式 UI |
| `android-intent-security` | android/skills | Intent 安全审计与最佳实践 |
| `appfunctions` | android/skills | Device AI AppFunctions 集成 |
| `camerax` | android/skills | CameraX 相机开发指南 |
| `display-glasses-with-jetpack-compose-glimmer` | android/skills | XR 显示眼镜 + Compose Glimmer |
| `edge-to-edge` | android/skills | 全屏显示 / Edge-to-Edge 适配 |
| `engage-sdk-integration` | android/skills | Engage SDK 集成 |
| `migrate-xml-views-to-jetpack-compose` | android/skills | XML Views → Jetpack Compose 迁移 |
| `navigation-3` | android/skills | Navigation 3 设置与迁移 |
| `perfetto-sql` | android/skills | Perfetto 性能追踪 SQL 查询 |
| `perfetto-trace-analysis` | android/skills | Perfetto Trace 文件分析 |
| `play-billing-library-version-upgrade` | android/skills | Google Play Billing Library 版本升级 |
| `play-policy-insights` | android/skills | Google Play 政策合规审计 |
| `r8-analyzer` | android/skills | R8/ProGuard 配置分析与审计 |
| `styles` | android/skills | Material 3 主题、样式与 Design Tokens |
| `testing-setup` | android/skills | Android 测试环境配置 |
| `verified-email` | android/skills | 邮箱验证功能集成 |
| `wear-compose-m3` | android/skills | Wear OS Compose Material 3 指南 |
| `mobile-use` | 手动收集 | 通用手机操控：adb/simctl(WDA)/HDC 直驱 Android/iOS/HarmonyOS，语义 UI、截图录屏、原生测试，无厂商绑定 |

---

## rbz-admin — Kotlin + Spring Boot 后端

Tech: Kotlin, Spring Boot, Gradle KTS, PostgreSQL

### 安装命令

```bash
# jetbrains/skills
vpx skills add jetbrains/skills \
  --skill ci-cd-containerization-advisor \
  --skill configuration-properties-profiles-kotlin-safe \
  --skill dependency-conflict-resolver \
  --skill domain-decomposition-api-design-advisor \
  --skill error-model-validation-architect \
  --skill gradle-kotlin-dsl-doctor \
  --skill integration-resilience-engineer \
  --skill jackson-kotlin-serialization-specialist \
  --skill java-kotlin-migration-assistant \
  --skill jpa-spring-data-kotlin-mapper \
  --skill kotlin-idiomatic-refactorer-spring-aware \
  --skill kotlin-spring-proxy-compatibility \
  --skill observability-integrator \
  --skill performance-concurrency-advisor \
  --skill production-incident-responder \
  --skill project-context-ingestion \
  --skill schema-migration-planner \
  --skill spring-context-di-reasoning \
  --skill spring-kotlin-code-review \
  --skill spring-mvc-webflux-api-builder \
  --skill spring-security-configurator-auditor \
  --skill stacktrace-log-triage \
  --skill test-suite-builder \
  --skill transaction-consistency-designer \
  --skill upgrade-breaking-change-navigator \
  --agent openclaw -p -y

# timescale/pg-aiguide
vpx skills add timescale/pg-aiguide --skill design-postgres-tables --agent openclaw -p -y

# redis/agent-skills — Redis
vpx skills add redis/agent-skills --skill redis-core --agent openclaw -p -y
```

### 技能索引

| 技能 | 来源 | 一句话 |
|------|------|--------|
| `gradle-kotlin-dsl-doctor` | jetbrains/skills | Gradle 构建调试与修复 |
| `kotlin-spring-proxy-compatibility` | jetbrains/skills | @Transactional/@Cacheable 代理兼容 |
| `kotlin-idiomatic-refactorer-spring-aware` | jetbrains/skills | Kotlin 代码清理（Spring 安全） |
| `java-kotlin-migration-assistant` | jetbrains/skills | Java → Kotlin 迁移 |
| `jpa-spring-data-kotlin-mapper` | jetbrains/skills | JPA 实体、Repository、N+1 |
| `jdbc-dsl` | 个人创建 | JDBC DSL 查询构建（用户自定义提供） |
| `design-postgres-tables` | timescale/pg-aiguide | PostgreSQL 表设计、索引、JSONB |
| `redis-core` | redis/agent-skills | Redis 数据建模：数据结构选择与键名规范 |
| `schema-migration-planner` | jetbrains/skills | Flyway/Liquibase 零停机迁移 |
| `transaction-consistency-designer` | jetbrains/skills | 事务边界、幂等性、锁策略 |
| `spring-mvc-webflux-api-builder` | jetbrains/skills | REST/WebFlux API 构建 |
| `jackson-kotlin-serialization-specialist` | jetbrains/skills | Jackson + Kotlin 序列化 |
| `error-model-validation-architect` | jetbrains/skills | 统一错误模型与校验 |
| `domain-decomposition-api-design-advisor` | jetbrains/skills | 限界上下文与 API 契约 |
| `spring-security-configurator-auditor` | jetbrains/skills | Spring Security 配置审计 |
| `configuration-properties-profiles-kotlin-safe` | jetbrains/skills | 配置属性绑定与 Profile |
| `spring-context-di-reasoning` | jetbrains/skills | 上下文启动失败诊断 |
| `observability-integrator` | jetbrains/skills | 日志/指标/链路追踪 |
| `performance-concurrency-advisor` | jetbrains/skills | 性能与并发分析 |
| `stacktrace-log-triage` | jetbrains/skills | 堆栈与日志分诊 |
| `production-incident-responder` | jetbrains/skills | 生产事故响应 |
| `integration-resilience-engineer` | jetbrains/skills | 重试/熔断/DLQ 韧性设计 |
| `spring-kotlin-code-review` | jetbrains/skills | Kotlin + Spring 代码审查 |
| `test-suite-builder` | jetbrains/skills | 分层测试设计 |
| `dependency-conflict-resolver` | jetbrains/skills | Gradle 依赖冲突 |
| `project-context-ingestion` | jetbrains/skills | 项目上下文采集 |
| `upgrade-breaking-change-navigator` | jetbrains/skills | 大版本升级导航 |
| `ci-cd-containerization-advisor` | jetbrains/skills | CI/CD 与容器化 |
| `idea-mcp` | 个人创建 | IntelliJ IDEA 项目模型：符号定位、编译检查、xdebug 调试、数据库 |

---

## 其他技能

### 安装命令

```bash
# dgreenheck/webgpu-claude-skill — WebGPU 3D
vpx skills add dgreenheck/webgpu-claude-skill --skill webgpu-threejs-tsl --agent openclaw -p -y

# 本仓自带的本地技能（源在 .agents/skills.collected/skills/）
vpx skills add ./skills/wps-data-pipeline --agent openclaw -p -y
```

> `tencent-docs` 为手动收集维护，无 skills.sh 安装命令；**依赖腾讯文档插件（连接器）提供鉴权与工具调用**，技能本身只承载知识（档位、参数、踩坑、流程），不含连接与凭据。
> `tencentos-expert` 为手动收集，无 skills.sh 安装命令。
> `shadowbot-cli` 为个人创建（基于官方 shadowbot.shell-cli，需影刀 6.3+ 客户端），无 skills.sh 安装命令。
> `kdocs-skill`、`wps-skills` 不安装：前者的取数通道依赖 OAuth/Token，企业账号走不通；后者在 Windows 上是 PowerShell 调 COM，与本仓 `wps-data-pipeline` 重复。两者的可用部分已并入该技能。
> [飞书文档技能](https://www.skills.sh/larksuite/cli) 尚未收集。
> 其余未作说明部分均来自个人创建或收集

### 技能索引

| 技能 | 来源 | 一句话 |
|------|------|--------|
| `webgpu-threejs-tsl` | dgreenheck/webgpu-claude-skill | Three.js WebGPU + TSL 着色器 |
| `tencent-docs` | 本地维护（吸收官方 skill 包 + 插件端清单 + 引擎端点实测） | 腾讯文档在线协作：Word/表格/幻灯片/智能表格/智能文档/收集表 + Page 上云；含插件端 251 条工具索引与引擎端点 144 条增量能力 |
| `wps-data-pipeline` | 本地实现 | 金山文档云表格取数 → 本机 WPS 处理：云端只读下载 + 条件导出/快照指纹；本机 COM 批量读写、透视、保真导 PDF |
| `office-pro` | 本地维护 | Office 专业工具链：pdfkit 50+ 命令 PDF 处理 + 公文/财务/排版规范 + DOCX/XLSX/PDF 质检脚本 + PPTX 程序化校验流程 |
| `tencentos-expert` | 手动收集 | TencentOS 服务器运维诊断 |
| `sql-parser-cst` | 个人创建 | 解析 SQL 生成 CST 语法树，提取表结构与 SQL 元信息 |
| `shadowbot-cli` | 个人创建 | 通过官方 CLI 操作本地影刀 RPA：运行应用、编辑流程指令、查任务日志 |
| `computer-flow` | 个人创建 | 通用电脑工作流自动化：读 Excel/CSV、驱动桌面 GUI/网页/API/邮件，固化为本地 Python 脚本（运行时零 AI） |
| `agentic-game-dev` | 个人创建 | 小游戏研发实操：调研→GDD→美术/音频→编码→关卡工厂→宿主接入→验收三性 |
