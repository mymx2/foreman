# 错误与信号速查

遇到报错先对照这张表定位，**不要靠改参数重试**。

## 三个最常见的信号

| 现象 | 含义 | 正确反应 |
|---|---|---|
| `MCP server tencent-docs does not offer "<工具名>"` | 当前档位没有这个工具（典型：tier-1 下的 `form_*`） | 停手，说明档位边界，给替代路径；不要换名重试 |
| 调用返回 `400006` | Token 失效 / 未授权 | 让用户去宿主插件页重新连接腾讯文档账号；不要自己重置凭据 |
| 调用返回 `400007` | 需要腾讯文档 VIP | 告知用户该操作需 VIP，不要反复重试 |

## 授权范围不足（scope）

```
insufficient_scope: tool <工具名> requires scope docs:manage,
current authorization only grants [docs:read docs:write]
```

**含义**：连得上，但当前 grant 不含该范围。删除、改权限、空间节点管理通常需要 `docs:manage`。

**正确反应**：告知用户「该操作需要更高的腾讯文档授权范围」，请其在宿主插件页重新连接/授权；**不要**换工具重试、不要改成先建后删绕过。

## 其它常见错误（来源于官方鉴权文档）

| 错误 | 含义 | 处理 |
|---|---|---|
| `not_authorized` / `AUTH_REQUIRED` | 用户未完成授权 | 请用户完成授权后再继续，**不要**在未确认时反复调用 |
| `expired` | 授权码过期（链接约 5 分钟有效） | 重新发起授权 |
| `token_invalid` | Token 鉴权失败 | 重新授权 |
| `vip_required` | 权限不足 | 引导升级 VIP |
| `unknown tool` / `Method not found` | 工具名写错或该端点没有该工具 | 对照 `tools/` 索引核对全名；仍无则判定档位不足 |
| `Parse JSON-RPC request` / `400010` | 请求体不合法 | 检查请求封装；这与文档内容无关 |

## 自诊断顺序

1. `get_user_info` 能不能返回 → 判断 tier-1 是否连通。
2. `load_tools` 能不能加载目标工具 → 判断该工具是否在档位内。
3. 加载成功但调用失败 → 看错误码（400006/400007）或参数 schema。
4. 全都不行 → tier-3，只能做本地打包，文档能力不可用。
