# Page 上云 参数段

从官方参考文档裁剪而来（原文按工具章节撰写）。**共 2 条**，其中 1 条官方文档没有独立章节，参数请直接看 `load_tools` 返回的 schema。

> 这里的参数说明是原文照录，可能与服务器当前 schema 有版本差异；**调用前以加载后的工具定义为准**。

## `aicanvas.read_page_source`

二次编辑前，通常先读回 Page 当前的**入口 HTML 源码**作为改造基线。本工具用法
**类似读取本地文件**：只返回入口 HTML 单个文件（不含外链的 js/css 等其它产物），
并支持**按行范围**读取，避免一次性把整份源码塞进上下文。
参数：
- `file_id`（必填）：已有 Page 的 file_id。
- `start_line`（可选）：起始行号，从 1 开始，默认 1。
- `end_line`（可选）：结束行号（含），默认 `start_line + 499`（即一次最多 500 行）；
  传 `-1` 表示读到文件末尾（返回完整源码）。
```bash

## `aicanvas.reimport_page`

适用场景：用户要「修改 / 编辑 / 更新」一个**已存在的** Page（拿到其 `file_id`），
而不是新做一个。覆盖后 `file_id` 与在线链接不变、已绑定的智能表关系保留，
**不要**重新走 `async_import`（会生成新文档导致 file_id 漂移）。
标准链路（3 步）：
1. **打包**：`node aipage_pack.js --dir <dist_dir>` 得到 `.aipage`（同上）。
2. **上传**：`manage.pre_import`（传 file_name / file_size / file_md5）拿 `upload_url` +
   `file_key`，curl PUT 上传（同 Step 2/3）。
3. **覆盖**：
```bash
调用 `aicanvas.reimport_page`，参数：\
  '{"file_id":"<已有Page的file_id>","file_key":"<file_key>","file_name":"<file_name>"}'
```
返回 `version`（覆盖后的新版本号）。要求当前用户对该 Page 有编辑权限，
无权限时返回权限错误。失败最多重试 2 次（间隔 5s）。
> 覆盖语义：新制品整份替换当前版本并落一个新版本号（旧版本在服务端保留，
> 可用于历史版本）。已发布（publish）的 Page 覆盖后不会自动更新发布内容，
> 需重新发布。
---


```
