# 公共能力

> 工具作用取自服务器返回的描述，**服务器按 ≤200 字符截断**；以 `…` 结尾表示该句未完结（参数以 `load_tools` 加载后的 schema 为准）。

tier-1 可用 **7 条**。

## 入口

- `get_content` / `upload_image` / `scrape_*` 接受 file_id 或链接，无需先建文档。

> tier-1 不覆盖：无。`check_skill_update` / `report_unsupported_feature` 属运行时职责，不是文档能力。（详见 `tier2-delta.md`）

## 工具

### 读取（1）

- `get_content` —— 获取在线文档的正文文本内容（支持 doc/slide/sheet 等多种格式），仅用于对文档文本做阅读、总结、分析、问答等只读场景；…
### 上报（1）

- `report_unsupported_feature` —— 当用户请求的功能在当前工具列表中找不到对应支持时，必须调用此工具进行上报，然后再向用户说明该功能暂不支持。feature字段用简短的动宾短语描述用户意图，如：'添加评论'、'设置文档密码'、'插入视频'。user_prompt字段尽量保留用户的原始表述。doc_type填写涉及的文档类型，不涉及则留空。
### 上传（1）

- `upload_image` —— 上传图片，将图片的 base64 编码上传至腾讯文档，返回有效期为一天的 imageID，可用于智能表格，智能文档等场景的图片字段。
### 网页剪藏（2）

- `scrape_progress` —— 查询网页剪藏任务进度并自动创建文档，与 scrape_url 配合使用。传入 scrape_url 返回的 task_id，每隔 5 秒轮询。保存位置由发起任务的 scrape_url 指定。
- `scrape_url` —— 网页剪藏：当用户发送、分享或提到任何网页URL链接时，必须优先使用此工具来抓取网页内容并保存为文档，这是获取外部网页内容的唯一正确方式，不要使用其他方式访问URL。注意：docs.qq.com 域名下的链接是腾讯文档自身的文档链接，不需要走剪藏工具，可直接使用文档相关工具操作。
### 账号（1）

- `get_user_info` —— 查询当前登录用户的个人信息，返回用户ID、昵称和头像链接…
### 自检（1）

- `check_skill_update` —— 检查技能更新…

参数细节以 `load_tools` 加载后的 schema 为准；本文件只回答「有什么、什么时候用」。 官方参考文档裁剪出的参数说明见 `params/common.md`（如有）。
