# 部署（Deploy）

站点以 **Next.js 静态导出** 发布到 **Cloudflare Workers（Static Assets）**，不再使用 Vercel 或 GitHub Pages。

## 架构

1. `next.config.ts` 设置 `output: "export"`、`images.unoptimized: true`
2. `npm run build` → 静态文件输出到 **`out/`**
3. Wrangler 把 `out/` 作为 Worker Assets 部署（纯静态，无服务端代码）

Worker 配置见 `wrangler.jsonc`：

| 项 | 值 |
|----|----|
| Worker 名称 | `zhiwenchen-site` |
| 静态目录 | `./out` |
| 404 | `not_found_handling: "404-page"`（返回 `out/404.html`） |
| workers.dev 地址 | https://zhiwenchen-site.wangaotongji.workers.dev （`workers_dev: true`，便于排障） |
| 正式域名 | https://zhiwenchen.com 、https://www.zhiwenchen.com （Workers Custom Domains，2026-10-06 上线；`src/app/layout.tsx` 的 `metadataBase` 也是 `https://zhiwenchen.com`） |

Cloudflare Account ID：`a1d7542d06e5119c859e11e7755043c2`。

包管理器：**npm**（以 `package-lock.json` 为准；原来的 `yarn.lock` 已删除，避免两份锁文件不一致）。

## 需要的凭据（GitHub Actions Secrets）

| 名称 | 用途 |
|------|------|
| `CLOUDFLARE_API_TOKEN` | Wrangler 部署鉴权（需要 Workers Scripts 编辑权限；绑定自定义域名时还需要对应区域的 DNS / Workers Routes 编辑权限） |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare 账户 ID |

**永远不要**把 token 写进仓库、README、截图或 commit。

## CI 自动部署

- `.github/workflows/deploy.yml`：push 到 `main` 或手动 `workflow_dispatch` → `npm ci` → `npm run build` → 检查关键文件 → `wrangler deploy`
- `.github/workflows/ci.yml`：PR 只跑 lint + build + 文件检查，不部署
- 原 GitHub Pages 工作流（`nextjs.yml`）已删除

## 本地手动部署

```bash
npm ci
npm run build
CLOUDFLARE_ACCOUNT_ID=a1d7542d06e5119c859e11e7755043c2 \
  npx -y -p node@22 -p wrangler@4 wrangler deploy
```

前提：当前 shell 已设置 `CLOUDFLARE_API_TOKEN`（或已 `wrangler login`）。Wrangler 4 需要 Node 22+。

本地预览静态产物：`npx serve out`。

## 回滚

1. **Cloudflare 版本回滚（最快）**
   ```bash
   npx -y -p node@22 -p wrangler@4 wrangler deployments list
   npx -y -p node@22 -p wrangler@4 wrangler rollback <version-id>
   ```
   或 Dashboard → Workers & Pages → `zhiwenchen-site` → Deployments → Rollback。
2. **Git 回滚**：`git revert <bad-commit>` 后 push 到 `main`，Actions 会自动重新部署。

## 自定义域名

`zhiwenchen.com`、`www.zhiwenchen.com` 通过 `wrangler.jsonc` 里的 `routes`（`custom_domain: true`）绑定到本 Worker，
DNS 记录和证书由 Cloudflare 自动管理（Dashboard → Workers → `zhiwenchen-site` → Settings → Domains & Routes）。

2026-10-06 从 Vercel 切换时做的变更：

- 删除了指向 Vercel 的 `zhiwenchen.com`、`www.zhiwenchen.com` CNAME（`72b9922e6457fd3d.vercel-dns-017.com`）和两条 `_vercel` TXT 验证记录
- 保留 `static.zhiwenchen.com`（R2）以及 MX / SPF / DKIM 邮件记录
- `wrangler deploy` 自动创建了两个 Custom Domain

如需回退到 Vercel：在 `wrangler.jsonc` 删除 `routes` 并重新部署（或在 Dashboard 移除 Custom Domain），
再按原值重建上述 CNAME/TXT 记录（前提是 Vercel 项目已恢复可用）。

不要在 Cloudflare DNS 里手动给 apex / `www` 再加 A/CNAME 记录，会和 Custom Domain 冲突。

## 验证

- https://zhiwenchen.com/ 返回 200，头像 `/photo.png`、`/logos/*` 图片正常
- Dashboard → Workers → `zhiwenchen-site` 查看最近 deployment
