export type HomeMarketTab = 'favorites' | 'crypto' | 'hot' | 'gainers' | 'new'

export const homeMarketTabs: { id: HomeMarketTab; label: string }[] = [
  { id: 'favorites', label: '自选' },
  { id: 'crypto', label: '加密货币' },
  { id: 'hot', label: '热门榜' },
  { id: 'gainers', label: '涨幅榜' },
  { id: 'new', label: '新币榜' },
]

export const homeServices = [
  { id: 'earn' as const, label: '理财' },
  { id: 'invite' as const, label: '邀请好友' },
  { id: 'pay' as const, label: '三方支付' },
  { id: 'c2c' as const, label: 'C2C交易' },
]
