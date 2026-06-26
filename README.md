# Cash Caw（CC）交易所 — 产品演示稿

**独立项目**，与桌面上的 `exchange-app-coinlab`（CoinLab）为两个产品、两个 GitHub 仓库、两套 Pages 部署。

| | Cash Caw | CoinLab |
|---|----------|---------|
| 目录 | `exchange-app-cashcaw` | `exchange-app-coinlab` |
| GitHub | [coinlab088/cashcaw](https://github.com/coinlab088/cashcaw) | [coinlab088/coinlab](https://github.com/coinlab088/coinlab) |
| 线上 | [/cashcaw/](https://coinlab088.github.io/cashcaw/) | [/coinlab/](https://coinlab088.github.io/coinlab/) |
| 主题 | 蓝白 App | 黄黑多端 |

在 CoinLab 原型脚手架基础上做 **功能与品牌调整**：现货 + 合约 + 信号带单、API 对接、蓝白移动端 UI。

## 快速开始

```bash
npm install
npm run dev
```

| 入口 | 地址 |
|------|------|
| **产品演示目录（推荐评审）** | http://localhost:5173/demo |
| 交互原型（含调试面板） | http://localhost:5173 |
| Figma 单页导出 | http://localhost:5173/figma |

演示目录无 DevPanel，适合投屏；单页 390×812，可 html.to.design 导入 Figma。

## 产品范围

现货 · 合约 · 信号带单（Copy Trading）· API 管理 · 账户 / KYC / 充提 / 行情

详见 [docs/cc-scope.md](./docs/cc-scope.md)

## 设计

- UI 参考：[HKX-APP Figma](https://www.figma.com/proto/ZACSpTcWQ9hLXZJb2C1Iag/HKX-APP-%E5%86%85%E9%83%A8%E8%AE%BE%E8%AE%A1%E7%89%88?node-id=0-1)
- 规范：[design-system/MASTER.md](./design-system/MASTER.md)
- 主色：**#3689FF** 蓝 + **#FFFFFF** 白（`blue-white` 主题）

## 部署

```bash
npm run build
```

- GitHub Pages 子路径：**`/cashcaw/`**（见 `vite.config.ts`）
- 完整说明：[docs/DEPLOY.md](./docs/DEPLOY.md)
- 归档与 CoinLab 对照：[docs/ARCHIVE.md](./docs/ARCHIVE.md)

## 文档

| 文档 | 说明 |
|------|------|
| [docs/ARCHIVE.md](./docs/ARCHIVE.md) | 项目归档、仓库与 CoinLab 区别 |
| [docs/cc-scope.md](./docs/cc-scope.md) | 产品范围 |
| [docs/DEPLOY.md](./docs/DEPLOY.md) | GitHub Pages 部署 |
| [docs/FIGMA-WORKFLOW.md](./docs/FIGMA-WORKFLOW.md) | Figma 工作流 |
