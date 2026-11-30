# Page 上云与二次编辑

> 工具作用取自服务器返回的描述，**服务器按 ≤200 字符截断**；以 `…` 结尾表示该句未完结（参数以 `load_tools` 加载后的 schema 为准）。

tier-1 可用 **3 条**。

## 入口

- 需要已有 Page 的 file_id 或在线链接；上云链路见本文件。

> 打包脚本随技能提供：`scripts/aipage_pack.js`（纯 node、零依赖），用它产出 `.aipage`。（详见 `tier2-delta.md`）

## 工具

### 绑定（1）

- `aicanvas.bind_smartsheet` —— 将当前 Page 绑定到智能表文档，一个 Page 只能绑定一个智能表文档（多个 Page 可绑定同一个智能表文档）。
### 读取（1）

- `aicanvas.read_page_source` —— 按行范围读取已有 Page 的入口 HTML 源码内容，用法类似读取本地文件。适用于用户上传 HTML 文件自动导入成的 Page：拿到在线链接对应的 file_id 后调用，即可取回当前 HTML 源码用于分析或改造。入口 HTML 总大小超过 20MiB 时请求会失败。
### 覆盖导入（1）

- `aicanvas.reimport_page` —— 用新的.aipage导入制品整份覆盖已有Page（二次编辑场景）。前置条件：需先调用manage.pre_import获取upload_url和file_key，并把重新打包的.aipage文件PUT上传到upload_url，然后调用本工具。

参数细节以 `load_tools` 加载后的 schema 为准；本文件只回答「有什么、什么时候用」。 官方参考文档裁剪出的参数说明见 `params/aipage.md`（如有）。
