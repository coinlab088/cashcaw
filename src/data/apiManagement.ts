export const MAX_API_KEYS = 5

export type ApiPermission = 'read' | 'withdraw' | 'trade'

export interface ContractApiKey {
  id: string
  remark: string
  label: string
  purpose: string
  permissions: ApiPermission[]
  account: string
  apiKey: string
  apiSecret: string
  apiSecretMasked: string
  ipWhitelist: string[]
  createdAt: string
  lastUsedAt?: string
}

export const apiManagementCopy = {
  hubTitle: 'API 与连接凭证',
  hubIntro:
    '使用 API 密钥，可实现自动化交易或接入第三方工具。为保障您的账户安全，请勿与任何人分享您的密钥。',
  hubGuideLink: '查看 API 指南',
  hubEmptyTitle: '未找到 API key',
  hubEmptyBody:
    '请创建您的首个 API key，用以自动交易、获取市场数据以及连接第三方交易工具。每个主账户和子账户分别可持有最多 50 个有效 API key。',
  createTitle: '创建 API key',
  createSubmit: '提交全部',
  createSuccessTitle: '已创建的 API',
  createSuccessBody: (n: number) => `已成功创建 ${n} 个 API`,
  createSuccessOk: '好的',
  detailTitle: '信号带单',
  detailSecurityWarning: '为了您的账号安全，请不要泄露您的 API',
  detailCopyAll: '复制 API 信息',
  maxReached: `最多创建 ${MAX_API_KEYS} 个 API`,
  signalLabel: '信号带单',
  fields: {
    remark: '备注名',
    account: '账户',
    purpose: '用途',
    permissions: '权限',
    ipWhitelist: 'IP 白名单',
    passphrase: '密码短语',
  },
  securityNotes: [
    '每个主账户和子账户最多可持有 50 个活跃 API key',
    '请不要泄露您的 API key，并为 API key 绑定 IP 地址，以保障您的资金安全',
    '请谨慎将具有交易、提现权限的 API key 绑定至第三方平台',
    '未绑定 IP 且具有交易、提现权限的 API key，连续 14 天未使用将被删除；绑定 IP 或只读权限的 API key 无过期时间',
  ],
} as const

export const apiPermissionLabels: Record<ApiPermission, string> = {
  read: '只读',
  withdraw: '提现',
  trade: '交易',
}

export const mockApiKeys: ContractApiKey[] = []

export function maskApiKey(key: string): string {
  if (key.length <= 5) return `${key}*****`
  return `${key.slice(0, 5)}*****`
}

export function maskApiSecret(secret: string): string {
  if (secret.length <= 8) return '••••••••'
  return `${secret.slice(0, 4)}••••••••${secret.slice(-4)}`
}

export function formatApiCreatedAt(date = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${date.getFullYear()}/${pad(date.getMonth() + 1)}/${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
}

export function createApiKeyId() {
  return `api-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
}

export function permissionsLabel(perms: ApiPermission[]): string {
  return perms.map((p) => apiPermissionLabels[p]).join(', ')
}

export interface CreateApiKeyInput {
  remark: string
  ipWhitelist: string[]
  permissions: ApiPermission[]
  purpose?: string
  account?: string
}
