# Vibe Coding Tools

程序员的 AI 工具导航中心（纯前端）。用于浏览 AI Coding 工具、Skills 与 Prompt 模板，并支持暗色主题与本地搜索。

## 技术栈

- Vue 3
- Vite
- TypeScript
- Vue Router
- Pinia

## 本地启动

```bash
npm install
npm run dev
```

浏览器打开终端提示的本地地址即可。

## 常用命令

```bash
npm run dev      # 开发
npm run build    # 类型检查 + 生产构建
npm run preview  # 预览构建产物
```

## 目录结构

```text
content/skills/          # Skills 源文件（可重新打包）
public/downloads/        # 可下载资料（zip / md）
public/examples/         # 使用案例截图与文档
src/
  components/            # 通用 UI 组件
  data/                  # 站点展示数据（JSON）
  layouts/
  router/
  stores/
  types/
  utils/
  views/
```

## 重新打包 Skills

若更新了本地 skills 源（BaiduSyncdisk `skills1`），执行：

```bash
npm run sync:skills
```

会同步源文件、生成 `src/data/skills.json`、更新说明文档，并产出：

- `public/downloads/skills/<skill>.zip`
- `public/downloads/skills-all.zip`
- `public/skills/<skill>/**/*.md`（详情页预览用）
- `public/skills/manifest.json`
- `public/downloads/skills-guide.md`

## 部署到自有服务器

1. 执行 `npm run build`，产物在 `dist/`。
2. 将 `dist/` 上传到 Nginx / Caddy / 静态资源目录。
3. 若站点不在域名根路径，请在 `vite.config.ts` 设置 `base` 后重新构建。
4. SPA 需配置回退到 `index.html`（history 路由）。

示例 Nginx：

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

## 说明

站点数据来自本地资料整理（工具链接、Skills 说明、Prompt 规范与案例）。Skills 支持单个/全部 zip 下载；完整规范文档也可在首页与对应列表页下载。
