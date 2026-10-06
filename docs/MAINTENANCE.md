# 维护（Maintenance）

## 更新内容

所有内容都在 `src/data/` 里，改完 push 到 `main` 即自动部署：

| 内容 | 文件 |
|------|------|
| 个人信息 / 简介 / 联系方式 | `src/data/aboutme.ts` |
| 页面标题、描述、关键词 | `src/data/title-description.ts` |
| 论文 | `src/data/publication.ts` |
| 经历 | `src/data/experience.ts` |
| 时间线 | `src/data/timeline.ts` |
| 教育 | `src/data/education.ts` |
| 新闻 | `src/data/news.ts` |
| 作品集 | `src/data/portfolio.ts` |
| 版块顺序 | `src/data/section-order.ts` |
| 站点 URL（canonical / OG） | `src/app/layout.tsx` 的 `metadataBase`、`openGraph.url` |
| 图片、logo | `public/`（如 `public/logos/`、`public/photo.png`） |

## 静态导出的限制

站点是纯静态的（`output: "export"`），不能使用 `cookies()`、`headers()`、Server Actions、
带 Request 的 Route Handler、middleware、ISR/`revalidate`；`next/image` 不做服务端优化（已设 `images.unoptimized: true`）。
图片请直接放 `public/`，体积尽量压缩后再提交。

## 本地开发

```bash
npm ci
npm run dev        # http://localhost:3000
npm run lint && npm run build
```

## 依赖升级

```bash
npm outdated
npm update
npm install next@15 eslint-config-next@15   # 升级 Next，先读官方升级说明
npm run build                                # 确认 out/ 正常再提交
```

只用 npm，不要再生成 `yarn.lock` / `pnpm-lock.yaml`。提交前用 PR 跑一次 CI（`ci.yml`）。
Wrangler 版本在 `deploy.yml` 里固定为 `4.40.3`。

## 排障

| 现象 | 排查 |
|------|------|
| Actions 部署失败 `Authentication error` | 检查仓库 Secrets `CLOUDFLARE_API_TOKEN` / `CLOUDFLARE_ACCOUNT_ID` |
| `npm ci` 报 lock 不一致 | 本地 `npm install` 重新生成 `package-lock.json` 并提交 |
| 构建报使用了动态 API | 有代码用了服务端动态功能，静态导出不支持 |
| 刚部署后个别资源 404 | Cloudflare 边缘同步需要几十秒，稍后重试 |
| 文件名含空格/特殊字符的图片 404 | 引用时保持与文件名一致（如 `Texas A&M University.webp`），Next 会自动编码 |
| 线上还是旧内容 | 看 Actions 是否成功；Dashboard 查看当前 deployment |

## 分析统计

已移除 `@vercel/analytics`（迁移出 Vercel 后不再可用），目前没有接入其他统计。
