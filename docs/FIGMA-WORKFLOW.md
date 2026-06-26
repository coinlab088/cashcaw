# Cash Caw：Figma 工作流

## 演示稿入口

| 用途 | 本地 | 线上（Pages） |
|------|------|----------------|
| 产品演示目录 | `/demo` | `/cashcaw/demo` |
| Figma 单页导出 | `/figma` | `/cashcaw/figma` |
| 设计规范 | `/figma/design-system` | `/cashcaw/figma/design-system` |

## html.to.design 导入

1. `npm run dev`
2. 打开 `/demo` 选择场景，或 `/figma` 复制单页直链
3. Figma → **html.to.design** → Import from URL
4. Frame：**390 × 812**，命名 `APP/cash-caw/{module}/{state}`

> CoinLab 项目使用前缀 `APP/coinlab/`，勿混用。

## 主题

Cash Caw 固定 **蓝白** 主题（`blue-white`）：品牌蓝 `#3689FF` + 白底首页。

## 部署后

| 项 | URL |
|----|-----|
| 根路径 | https://coinlab088.github.io/cashcaw/ |
| 演示目录 | https://coinlab088.github.io/cashcaw/demo |
| Figma 导出 | https://coinlab088.github.io/cashcaw/figma/... |
| 访问码 | `cc202606`（仅生产环境） |

仓库与 CoinLab 分离，见 [ARCHIVE.md](./ARCHIVE.md)。
