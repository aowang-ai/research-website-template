# 维护（Maintenance）

## 更新内容

主要内容在 `src/data/`，推送到 `main` 后会自动部署。

| 内容 | 文件 |
|------|------|
| 个人信息 / 简介 / 联系方式 | `src/data/aboutme.ts` |
| 页面标题、描述、关键词 | `src/data/title-description.ts` |
| 论文和作者 | `src/data/publication.ts` |
| 论文区的录用提示 | `src/components/publications.tsx` |
| 开源项目 | `src/data/open-source.ts` |
| 荣誉与奖项 | `src/data/awards.ts` |
| 经历 | `src/data/experience.ts` |
| 按起始月份合并工作和教育记录 | `src/data/timeline.ts` |
| 教育 | `src/data/education.ts` |
| 新闻 | `src/data/news.ts` |
| 早期项目（默认折叠） | `src/data/portfolio.ts` |
| 版块顺序 | `src/data/section-order.ts` |
| 站点 URL（canonical / OG） | `src/app/layout.tsx` 的 `metadataBase`、`openGraph.url` |
| 图片、logo | `public/`（如 `public/logos/`、`public/photo.png`） |

论文按数组顺序显示。`selected: true` 表示代表作。作者之间用英文逗号加空格分隔，首位作者与 `aboutMe.name` 一致的论文会自动显示 First author 标记，并出现在一作筛选里。`Under Review` 和 `Manuscript` 会单独列在稿件区。论文原图放在 `public/research/`，用 `figure` 记录图片路径、实际宽高、图意和论文来源链接。缩略图和放大视图共用同一张完整原图。如果 OpenReview 论文已有公开预印本，填入 `arxivId` 后，标题和 PDF 会指向 arXiv，同时保留 OpenReview 论坛入口。

经历和教育的 `start` 与 `end` 用 `YYYY-MM` 格式。仍在进行的经历省略 `end`。首页的理想实习信息引用 `experience.ts` 里的 `liAuto`。

开源项目在页面打开时读取 GitHub 公开仓库的 `stargazers_count`，前台标签页每 3 分钟刷新一次。网络异常时显示上次成功读取的数据，首次访问时会使用 `open-source.ts` 中有日期的 `snapshot`。更换仓库时请同步更新这份备用数据。网站不需要 GitHub 令牌。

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
