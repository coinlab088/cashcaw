# Cash Caw 部署

> 独立仓库，与 [CoinLab `coinlab088/coinlab`](https://github.com/coinlab088/coinlab) **分开部署**。

## GitHub Pages

### 1. 仓库

| 项 | 值 |
|----|-----|
| 组织/用户 | `coinlab088` |
| 仓库名 | `cashcaw` |
| 完整地址 | https://github.com/coinlab088/cashcaw |

### 2. 推送代码

```bash
cd ~/Desktop/exchange-app-cashcaw
git remote add origin https://github.com/coinlab088/cashcaw.git   # 仅首次
git push -u origin main
```

### 3. 开启 Pages

- 仓库 → **Settings** → **Pages**
- **Build and deployment** → Source：**GitHub Actions**
- 工作流：`.github/workflows/deploy.yml`（`main` 分支 push 自动构建）

### 4. 访问地址

| 入口 | URL |
|------|-----|
| 原型根路径 | https://coinlab088.github.io/cashcaw/ |
| **产品演示稿** | https://coinlab088.github.io/cashcaw/demo |
| Figma 导出 | https://coinlab088.github.io/cashcaw/figma |

`vite.config.ts` 生产构建 `base` 为 **`/cashcaw/`**，与仓库名一致；若改名须同步修改。

## 访问验证

- 生产环境（GitHub Pages）需输入验证码：**`cc202606`**
- 验证状态保存在当前浏览器 `sessionStorage`
- 本地 `npm run dev` **无** 门禁

## 本地预览生产构建

```bash
npm run build
npx vite preview --base /cashcaw/
```

## 常见问题

| 问题 | 处理 |
|------|------|
| 页面空白 / 资源 404 | 确认 `base` 为 `/cashcaw/` 且仓库名一致 |
| 刷新 404 | `postbuild` 已复制 `404.html` 做 SPA 回退 |
| Actions 失败 | Settings → Actions → 允许 workflow 读写权限 |
| 与 CoinLab 串站 | 两项目分别部署，勿共用 dist 或改错 base 路径 |

对照说明见 [ARCHIVE.md](./ARCHIVE.md)。
