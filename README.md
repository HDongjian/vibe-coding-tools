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
src/
  components/   # 通用 UI 组件
  data/         # mock JSON 数据
  layouts/      # 页面布局
  router/       # 路由
  stores/       # Pinia（主题等）
  types/        # TypeScript 类型
  utils/        # 目录检索与搜索
  views/        # 页面
```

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

当前内容为本地 mock 数据，便于联调页面与搜索。后续可将 `src/data/*.json` 替换为真实数据源。
