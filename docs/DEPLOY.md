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
| 预览地址 | https://zhiwenchen-site.wangaotongji.workers.dev |
| 正式域名 | `zhiwenchen.com`、`www.zhiwenchen.com`（DNS 切换后生效，见下文；`src/app/layout.tsx` 的 `metadataBase` 也是 `https://zhiwenchen.com`） |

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

## 自定义域名（DNS 切换）

`zhiwenchen.com` 的 DNS 托管在 Cloudflare。切换步骤：

1. 在 Cloudflare 删除指向 Vercel 的记录：`zhiwenchen.com`、`www.zhiwenchen.com` 两条 CNAME（`*.vercel-dns-017.com`），
   `_vercel` TXT 验证记录可一并删除。**不要动** `static.zhiwenchen.com`（R2）以及 MX / SPF / DKIM 邮件记录。
2. 在 `wrangler.jsonc` 加入：
   ```jsonc
   "routes": [
     { "pattern": "zhiwenchen.com", "custom_domain": true },
     { "pattern": "www.zhiwenchen.com", "custom_domain": true }
   ]
   ```
3. push 到 `main`（或本地 `wrangler deploy`），Wrangler 会自动创建 DNS 记录和证书。

## 验证

- https://zhiwenchen.com/ 返回 200，头像 `/photo.png`、`/logos/*` 图片正常
- Dashboard → Workers → `zhiwenchen-site` 查看最近 deployment
