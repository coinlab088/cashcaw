# Cash Caw 项目归档说明

> **归档日期：** 2026-06-23  
> **本地路径：** `~/Desktop/exchange-app-cashcaw`  
> **与 CoinLab 关系：** 同源原型脚手架，**独立产品、独立仓库、独立部署**

---

## 1. 项目定位

| 维度 | Cash Caw（本仓库） | CoinLab（`exchange-app-coinlab`） |
|------|-------------------|-----------------------------------|
| 产品名 | Cash Caw（CC） | CoinLab / CoinNova |
| 业务 | 现货 + 合约 + **信号带单** | 现货为主，一期交易所 |
| 视觉 | **蓝白**（`#3689FF` + 白底） | 黄黑极简 |
| 端 | **仅 App**（390×812） | App / H5 / PC |
| 演示入口 | `/demo` | `/` 原型 + 调试面板 |
| GitHub 仓库 | `coinlab088/cashcaw` | `coinlab088/coinlab` |
| Pages 子路径 | `/cashcaw/` | `/coinlab/` |
| 访问验证码 | `cc202606` | `cl202606` |
| npm 包名 | `cashcaw-prototype` | `coinlab-prototype` |

**开发方式：** 在 CoinLab 原型 UI 脚手架基础上做 **功能与品牌差异化**（首页、合约页、API 带单、主题色等），不反向合并回 CoinLab。

---

## 2. 目录结构

```
exchange-app-cashcaw/
├── README.md                 # 项目入口
├── docs/
│   ├── ARCHIVE.md            # 本文件 — 归档与对照
│   ├── cc-scope.md           # 产品范围（带单合约）
│   ├── DEPLOY.md             # GitHub Pages 部署
│   └── FIGMA-WORKFLOW.md     # Figma / 演示稿工作流
├── design-system/            # Cash Caw 设计规范（蓝白）
├── references/figma/         # HKX 参考 + 历史 NXone 逻辑归档
├── public/cashcaw-logo.png     # 品牌 Logo
├── src/
│   ├── DemoHubPage.tsx       # /demo 演示目录
│   ├── DemoApp.tsx           # 单场景全屏演示
│   ├── pages/                # 业务页面（首页、合约、API…）
│   └── data/demo.ts          # 演示场景预设
└── .github/workflows/deploy.yml
```

---

## 3. 线上地址（部署后）

| 用途 | URL |
|------|-----|
| 原型（含调试） | https://coinlab088.github.io/cashcaw/ |
| **产品演示稿** | https://coinlab088.github.io/cashcaw/demo |
| Figma 导出目录 | https://coinlab088.github.io/cashcaw/figma |

本地开发默认：`http://localhost:5173`（`vite.config.ts` 开发模式 `base: '/'`）

---

## 4. 首次推送到 GitHub

```bash
cd ~/Desktop/exchange-app-cashcaw

git add .
git commit -m "chore: archive Cash Caw as standalone exchange prototype"

git branch -M main
git remote add origin https://github.com/coinlab088/cashcaw.git
git push -u origin main
```

仓库 Settings → Pages → Source 选 **GitHub Actions**，推送 `main` 后自动部署。

---

## 5. 与 CoinLab 勿混用项

- **不要** 修改 `vite.config.ts` 的 `base` 为 `/coinlab/`
- **不要** 共用 Pages 仓库或 dist 产物
- **不要** 在 Cash Caw 中引用 CoinLab 黄黑主题或 PC 页面
- 协作文档、Figma Frame 命名使用前缀 `APP/cash-caw/`，与 `APP/coinlab/` 区分

---

## 6. 功能增量（相对 CoinLab 脚手架）

- 白底首页 + 5 Tab 导航（中间交易 FAB）
- 合约交易页（表单 + 订单簿分栏、持仓/委托底栏）
- 信号带单 Banner、API 与连接凭证全流程
- 带单合约锁定态（合约不可手动下单）
- 演示稿 `/demo` 场景目录（无 DevPanel）

详见 [cc-scope.md](./cc-scope.md)。
