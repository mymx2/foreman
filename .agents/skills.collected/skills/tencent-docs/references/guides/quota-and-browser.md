# 配额成本模型与浏览器兜底（实测）

> 2026-12 在「17,883 行智能表格」任务上实测得出。**先读这一页，再动大表。**

## 一、每日调用配额

| 账号 | 上限 |
|---|---|
| 免费用户 | **2,000 次/天** |
| 超级会员 | 20,000 次/天 |
| 超级会员Plus | 40,000 次/天 |

超限报 `400007 REQUESTS_OVER_LIMIT`（官方错误码表：限频错误）。**按「天」计**，等几分钟没用，要等次日重置。

## 二、成本模型（这是最容易踩的坑）

**`smartsheet.list_records` 每页最多 100 条，且单次返回还有约 35KB 字节上限。**
传 `limit: 2000` 也只回 ~100 条。所以：

| 表规模 | 全表扫一遍 |
|---|---|
| 1 万行 | 100 次 |
| 1.8 万行 | 180 次 |
| 16 万行 | 1,600 次（免费额度直接见底） |

**推论**：

1. **不要为了核对做全表扫描**。要 3 个视角的校验，先本地导出 CSV，把文件发给子代理去算，**它们 0 次 API 调用**。
2. 读表只取需要的列：`field_titles: ["库存编号","分类*"]`，比读全字段快且省字节。
3. 定位用 `filter_json` 精确取，不要翻页找。
4. 批量写比批量读划算：`add_records` 一次 500 行，1.8 万行只要 **36 次**。**重灌比逐列打补丁便宜**（补 1 列要 180 读 + 180 写）。

## 三、已知的接口坑

- `list_tables` **必须**带 `with_stats: true`，否则 `field_count`/`record_count` 为 null，触发「structured content does not match the output schema」。
- `update_fields` 的 `patch_json` 不接受未知字段，报 `json: unknown field "xxx"`。
- 选项类字段写入传**文本**即可（`option_value.items[].text`），服务端按文本匹配选项，不必先拿 option id。
- 关联字段必须传目标表 `record_id`（`reference_value.items`），传名字会静默丢失——**写完要回读核对**。
- 选项改名（改 option.text）后 id 不变，历史数据自动跟随；但**自己导出的 CSV 会立刻过期**，需要重新导出。

## 四、配额耗尽时的兜底：直接操作浏览器

**浏览器里的手工操作不计入 MCP 配额**。适合：大批量粘贴、改一个字段的整列。

### 4.1 连上 Chrome

```powershell
# Chrome 136+ 在「默认用户配置」上禁用了远程调试，必须换 user-data-dir
chrome.exe --remote-debugging-port=9333 --user-data-dir=D:\temp\cdp-profile
```

- 换 profile = **没有登录态**，需要用户在新窗口扫码登录一次。
- 默认的 9222 常被别的服务占用，**用 9333 这类冷门端口**。
- 验证：`Invoke-WebRequest http://127.0.0.1:9333/json/version` 返回 JSON 即通。

### 4.2 Node 26 自带 WebSocket，不用装 puppeteer

```js
const ts = await (await fetch('http://127.0.0.1:9333/json/list')).json();
const page = ts.find(t => t.type === 'page' && /docs\.qq\.com/.test(t.url));
const ws = new WebSocket(page.webSocketDebuggerUrl);
```

`Runtime.evaluate` 做探针、`Page.captureScreenshot` 截图、`Input.*` 打键鼠。

### 4.3 批量粘贴：合成事件不行，必须走剪贴板 + 真实按键

| 做法 | 结果 |
|---|---|
| `document.body.dispatchEvent(new ClipboardEvent('paste',{clipboardData:dt}))` | 3 行能进，**1,000 行无效** |
| `Set-Clipboard` + `Input.dispatchKeyEvent` 发 Ctrl+V | ✅ **1,000 行一次成功** |

要点：

1. 先用 `Set-Clipboard -Value $text` 把整列数据放进系统剪贴板。
2. 点击目标单元格后，**先 `document.activeElement.blur()`**——智能表格单击会进入 `contenteditable`，不 blur 会把整段塞进一个格子。
3. 再发 `rawKeyDown`/`keyUp`：`{modifiers:2, key:'v', code:'KeyV', windowsVirtualKeyCode:86}`。

### 4.4 对齐策略

整列粘贴最大的风险是**错行一格**。可靠做法：

- 给目标列加「为空」筛选，最上面一行永远是下一批待填行；填完自动消失，天然对齐。
- 不要靠像素算行号跳转，虚拟滚动的行高不稳定。

### 4.5 页面内幕（实测，别再花时间挖）

- `window.smartsheetDevtool` 只有 `snapshotToLocalStorage`，无写入能力。
- `window.SmartSheet` 只暴露 `version`、`_initMemoryChecker`。
- **没有公开的页内写接口**，走 UI 粘贴是当前唯一可行路径。

## 五、桌面自动化（CUA）在这里不可用

`cua.listApps()` 返回 **0 个应用**（即使 Chrome 正在运行、`accessibility: true`）。原因是会话隔离：agent 侧看不到用户桌面上的窗口。**遇到这种情况不要反复重试**，直接转 CDP 路线。