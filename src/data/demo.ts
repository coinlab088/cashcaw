import type { PrototypePreset } from '../figma/types'
import type { ContractApiKey } from './apiManagement'
import { apiManagementCopy } from './apiManagement'

export type DemoCategory = 'core' | 'contract' | 'copy-trading' | 'account'

const sampleApiKey: ContractApiKey = {
  id: 'api-demo-1',
  remark: '信号带单',
  label: apiManagementCopy.signalLabel,
  purpose: 'API 交易',
  permissions: ['read', 'trade'],
  account: '主账户',
  apiKey: 'eba95demo12',
  apiSecret: 'sk_live_demo_secret_key_9q2w',
  apiSecretMasked: 'sk_l••••••••9q2w',
  ipWhitelist: ['3.3.3.3'],
  createdAt: '2026/06/23 17:31:33',
}

export interface DemoScenario {
  id: string
  title: string
  subtitle: string
  category: DemoCategory
  frame: string
  preset: PrototypePreset
}

const base = {
  previewPlatform: 'app' as const,
  figmaExport: true,
  isLoggedIn: true,
}

export const demoCategories: { id: DemoCategory; label: string }[] = [
  { id: 'core', label: '核心交易' },
  { id: 'contract', label: '合约' },
  { id: 'copy-trading', label: '带单合约' },
  { id: 'account', label: '账户与 API' },
]

export const demoScenarios: DemoScenario[] = [
  {
    id: 'market-guest',
    title: '行情 · 游客',
    subtitle: '品牌首页、购买引导、现货行情列表',
    category: 'core',
    frame: 'APP/cash-caw/market/guest',
    preset: { ...base, isLoggedIn: false, activeTab: 'home', appTheme: 'blue-white' },
  },
  {
    id: 'market-logged-in',
    title: '行情 · 已登录',
    subtitle: '资产总览、快捷充提、自选与深度行情',
    category: 'core',
    frame: 'APP/cash-caw/market/logged-in',
    preset: { ...base, activeTab: 'market' },
  },
  {
    id: 'trade-spot',
    title: '现货交易',
    subtitle: '市价/限价、订单簿、持仓与挂单',
    category: 'core',
    frame: 'APP/cash-caw/trade/spot',
    preset: { ...base, activeTab: 'trade', tradeMode: 'spot' },
  },
  {
    id: 'trade-contract',
    title: '合约交易',
    subtitle: '多空、全仓/逐仓、杠杆与保证金',
    category: 'contract',
    frame: 'APP/cash-caw/trade/contract',
    preset: { ...base, activeTab: 'trade', tradeMode: 'contract' },
  },
  {
    id: 'assets-overview',
    title: '资产总览',
    subtitle: '现货余额、合约保证金、充提入口',
    category: 'core',
    frame: 'APP/cash-caw/assets/logged-in',
    preset: { ...base, activeTab: 'assets' },
  },
  {
    id: 'copy-trading-locked',
    title: '带单授权 · 合约锁定',
    subtitle: '合约由信号控制，不可手动下单',
    category: 'copy-trading',
    frame: 'APP/cash-caw/trade/copy-locked',
    preset: {
      ...base,
      activeTab: 'trade',
      tradeMode: 'contract',
      copyTrading: { authorized: true, signalBound: true, settlementPhase: 'in_position' },
    },
  },
  {
    id: 'copy-trading-assets',
    title: '带单授权 · 资产隐藏',
    subtitle: '合约资产不可见，结算期仅可转入',
    category: 'copy-trading',
    frame: 'APP/cash-caw/assets/copy-hidden',
    preset: {
      ...base,
      activeTab: 'assets',
      copyTrading: { authorized: true, signalBound: true, settlementPhase: 'settling' },
    },
  },
  {
    id: 'api-management',
    title: 'API 与连接凭证',
    subtitle: '空状态、已创建列表、操作菜单',
    category: 'account',
    frame: 'APP/cash-caw/account/api-management',
    preset: {
      ...base,
      accountScreen: { screen: 'api-management' },
      contractApiKeys: [sampleApiKey],
    },
  },
  {
    id: 'api-management-empty',
    title: 'API · 空状态',
    subtitle: '未创建 API key 时的引导页',
    category: 'account',
    frame: 'APP/cash-caw/account/api-empty',
    preset: {
      ...base,
      accountScreen: { screen: 'api-management' },
      contractApiKeys: [],
    },
  },
  {
    id: 'api-create',
    title: '创建 API key',
    subtitle: '备注、权限、IP 白名单、密码短语与提交',
    category: 'account',
    frame: 'APP/cash-caw/account/api-create',
    preset: {
      ...base,
      accountScreen: { screen: 'api-create' },
    },
  },
  {
    id: 'api-detail',
    title: '信号带单 API 详情',
    subtitle: '二维码、密钥复制与安全提示',
    category: 'account',
    frame: 'APP/cash-caw/account/api-detail',
    preset: {
      ...base,
      accountScreen: { screen: 'api-detail', apiId: sampleApiKey.id },
      contractApiKeys: [sampleApiKey],
    },
  },
  {
    id: 'deposit',
    title: '充币',
    subtitle: 'BSC / TRC20 链上充值 USDT · BNB · TRX',
    category: 'core',
    frame: 'APP/cash-caw/wallet/deposit',
    preset: {
      ...base,
      walletScreen: { screen: 'deposit', coin: 'USDT', chain: 'TRC20' },
    },
  },
]

const byId = new Map(demoScenarios.map((s) => [s.id, s]))

export function getDemoScenario(id: string): DemoScenario | undefined {
  return byId.get(id)
}

export const demoProductCopy = {
  name: 'Cash Caw',
  tagline: '现货 · 合约 · 带单',
  pitch:
    'Cash Caw（CC）交易所产品演示稿：现货与合约交易，带单信号对接与 API 管理。',
  features: [
    {
      title: '现货交易',
      desc: '市价/限价、订单簿深度、自选行情与资产总览',
    },
    {
      title: '合约交易',
      desc: '全仓/逐仓、多空双向、杠杆与保证金管理',
    },
    {
      title: '带单合约',
      desc: '授权后合约由信号方控制，24–72h 延迟同步记录',
    },
  ],
} as const
