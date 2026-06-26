# Cash Caw Figma 文件结构

> 代码原型为设计源，Figma 为镜像与评审载体。  
> 建议文件命名：`Cash Caw App — UI`

## 画板尺寸

| 端 | Frame | 说明 |
|----|-------|------|
| APP | 390 × 812 | iPhone 逻辑分辨率 |

## Frame 命名

```
APP/cash-caw/{module}/{state}

示例：
APP/cash-caw/market/guest
APP/cash-caw/trade/contract
APP/cash-caw/account/api-management
```

## 导入来源

- 演示目录：`/demo` → 单场景全屏
- 导出目录：`/figma` → 单页直链

## 组件建议

- `Nav/BottomTabBar`
- `Nav/Header`
- `Trade/SpotContractTabs`
- `Logo/CashCaw`
