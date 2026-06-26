import { useState } from 'react'
import {
  AlertCircle,
  Check,
  ChevronDown,
  ChevronRight,
  Eye,
  EyeOff,
  Info,
  MoreHorizontal,
  Plus,
  Server,
  Shield,
  X,
} from 'lucide-react'
import {
  apiManagementCopy,
  apiPermissionLabels,
  maskApiKey,
  MAX_API_KEYS,
  permissionsLabel,
  type ApiPermission,
  type ContractApiKey,
} from '../../data/apiManagement'
import { usePrototype } from '../../context/PrototypeContext'
import { SubPageLayout } from '../../components/account/SubPageLayout'
import { CopyButton } from '../../components/common/CopyButton'

export function ApiManagementPage() {
  const { contractApiKeys, navigateAccount, removeContractApiKey, showToast } =
    usePrototype()
  const [menuKeyId, setMenuKeyId] = useState<string | null>(null)
  const atLimit = contractApiKeys.length >= MAX_API_KEYS
  const menuKey = contractApiKeys.find((k) => k.id === menuKeyId)

  return (
    <SubPageLayout
      title={apiManagementCopy.hubTitle}
      onBack={() => navigateAccount({ screen: 'hub' })}
      footer={
        <button
          type="button"
          disabled={atLimit}
          onClick={() => navigateAccount({ screen: 'api-create' })}
          className="h-12 w-full rounded-full bg-brand text-body font-semibold text-brand-dark disabled:opacity-40"
        >
          创建 API key
        </button>
      }
    >
      <p className="mb-2 text-body-sm leading-relaxed text-secondary">
        {apiManagementCopy.hubIntro}
      </p>
      <button type="button" className="mb-4 text-body-sm font-medium text-brand">
        {apiManagementCopy.hubGuideLink}
      </button>

      <AccountSelect />

      {contractApiKeys.length === 0 ? (
        <ApiEmptyState />
      ) : (
        <div className="space-y-3 pb-4">
          {contractApiKeys.map((key) => (
            <ApiKeyCard
              key={key.id}
              apiKey={key}
              onMenu={() => setMenuKeyId(key.id)}
            />
          ))}
        </div>
      )}

      {atLimit && (
        <p className="pb-2 text-center text-caption text-secondary">
          {apiManagementCopy.maxReached}
        </p>
      )}

      {menuKey && (
        <ApiActionSheet
          onView={() => {
            setMenuKeyId(null)
            navigateAccount({ screen: 'api-detail', apiId: menuKey.id })
          }}
          onUpdate={() => {
            setMenuKeyId(null)
            navigateAccount({ screen: 'api-create' })
          }}
          onDelete={() => {
            removeContractApiKey(menuKey.id)
            showToast('API 已删除', 'success')
            setMenuKeyId(null)
          }}
          onClose={() => setMenuKeyId(null)}
        />
      )}
    </SubPageLayout>
  )
}

function AccountSelect() {
  return (
    <button
      type="button"
      className="mb-4 flex h-10 w-full items-center justify-between rounded-lg border border-border-subtle bg-elevated px-3 text-body-sm text-primary"
    >
      主账户
      <ChevronDown className="h-4 w-4 text-secondary" />
    </button>
  )
}

function ApiEmptyState() {
  return (
    <div className="flex flex-col items-center px-4 py-16 text-center">
      <span className="relative mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-sunken text-secondary">
        <Server className="h-8 w-8" strokeWidth={1.25} />
        <span className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-brand-muted text-brand">
          <AlertCircle className="h-4 w-4" />
        </span>
      </span>
      <p className="text-body-sm font-semibold text-primary">
        {apiManagementCopy.hubEmptyTitle}
      </p>
      <p className="mt-2 max-w-[280px] text-caption leading-relaxed text-secondary">
        {apiManagementCopy.hubEmptyBody}
      </p>
    </div>
  )
}

function ApiKeyCard({
  apiKey,
  onMenu,
}: {
  apiKey: ContractApiKey
  onMenu: () => void
}) {
  return (
    <div className="rounded-xl border border-border-subtle bg-elevated p-4">
      <div className="mb-3 flex items-start justify-between gap-2">
        <p className="text-body-sm font-semibold text-primary">{apiKey.label}</p>
        <button
          type="button"
          aria-label="更多"
          onClick={onMenu}
          className="flex h-8 w-8 shrink-0 items-center justify-center text-secondary active:opacity-70"
        >
          <MoreHorizontal className="h-5 w-5" />
        </button>
      </div>
      <div className="grid grid-cols-2 gap-x-3 gap-y-3">
        <FieldCell label="用途" value={apiKey.purpose} />
        <FieldCell label="API key" value={maskApiKey(apiKey.apiKey)} mono />
        <FieldCell label="权限" value={permissionsLabel(apiKey.permissions)} />
        <FieldCell label="创建时间" value={apiKey.createdAt} small />
      </div>
    </div>
  )
}

function FieldCell({
  label,
  value,
  mono,
  small,
}: {
  label: string
  value: string
  mono?: boolean
  small?: boolean
}) {
  return (
    <div className="min-w-0">
      <p className="text-[10px] text-secondary">{label}</p>
      <p
        className={`mt-0.5 truncate text-primary ${
          small ? 'text-[11px]' : 'text-body-sm'
        } ${mono ? 'font-mono' : ''}`}
      >
        {value}
      </p>
    </div>
  )
}

function ApiActionSheet({
  onView,
  onUpdate,
  onDelete,
  onClose,
}: {
  onView: () => void
  onUpdate: () => void
  onDelete: () => void
  onClose: () => void
}) {
  return (
    <div className="absolute inset-0 z-50 flex items-end justify-center">
      <button type="button" aria-label="关闭" className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative z-10 w-full max-w-[390px] rounded-t-2xl bg-elevated px-4 pb-8 pt-2">
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-border" />
        <div className="divide-y divide-border-subtle overflow-hidden rounded-xl border border-border-subtle">
          <SheetAction label="查看" onClick={onView} />
          <SheetAction label="更新" onClick={onUpdate} />
          <SheetAction label="删除" onClick={onDelete} danger />
        </div>
        <button
          type="button"
          onClick={onClose}
          className="mt-3 h-12 w-full rounded-xl bg-sunken text-body-sm font-medium text-primary"
        >
          取消
        </button>
      </div>
    </div>
  )
}

function SheetAction({
  label,
  onClick,
  danger,
}: {
  label: string
  onClick: () => void
  danger?: boolean
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex h-12 w-full items-center justify-center text-body-sm font-medium active:bg-sunken ${
        danger ? 'text-danger' : 'text-primary'
      }`}
    >
      {label}
    </button>
  )
}

export function ApiCreatePage() {
  const { addContractApiKey, navigateAccount } = usePrototype()
  const [remark, setRemark] = useState('')
  const [permissions, setPermissions] = useState<ApiPermission[]>(['read', 'trade'])
  const [ipEnabled, setIpEnabled] = useState(false)
  const [ipText, setIpText] = useState('')
  const [passphrase, setPassphrase] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [createdKey, setCreatedKey] = useState<ContractApiKey | null>(null)

  const checks = passphraseChecks(passphrase)
  const canSubmit =
    remark.trim().length > 0 &&
    checks.every((c) => c.ok) &&
    (!ipEnabled || ipText.trim().length > 0)

  const handleSubmit = () => {
    if (!canSubmit) return
    const ips = ipEnabled
      ? ipText.split(/[,\s]+/).map((s) => s.trim()).filter(Boolean)
      : []
    const key = addContractApiKey({
      remark: remark.trim(),
      ipWhitelist: ips,
      permissions,
      purpose: 'API 交易',
      account: '主账户',
    })
    if (key) setCreatedKey(key)
  }

  return (
    <>
      <SubPageLayout
        title={apiManagementCopy.createTitle}
        onBack={() => navigateAccount({ screen: 'api-management' })}
        footer={
          <button
            type="button"
            disabled={!canSubmit}
            onClick={handleSubmit}
            className="h-12 w-full rounded-full bg-brand text-body font-semibold text-brand-dark disabled:bg-sunken disabled:text-secondary"
          >
            {apiManagementCopy.createSubmit}
          </button>
        }
      >
        <p className="mb-3 text-center text-caption text-secondary">
          已完成 {createdKey ? 1 : 0} / 1 份草稿
        </p>

        <div className="mb-4 flex items-center gap-2 border-b border-border-subtle">
          <button
            type="button"
            className="flex items-center gap-1.5 border-b-2 border-brand pb-2 text-body-sm font-medium text-primary"
          >
            <span className="flex h-4 w-4 items-center justify-center rounded bg-brand/15 text-[10px] text-brand">
              ●
            </span>
            {apiManagementCopy.signalLabel}
          </button>
          <button type="button" aria-label="添加" className="ml-auto pb-2 text-secondary">
            <Plus className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4 pb-4">
          <FormField label={apiManagementCopy.fields.remark}>
            <input
              value={remark}
              onChange={(e) => setRemark(e.target.value)}
              placeholder="输入备注名"
              className={inputClass}
            />
          </FormField>

          <FormField label={apiManagementCopy.fields.account}>
            <SelectLike value="主账户" />
          </FormField>

          <FormField label={apiManagementCopy.fields.purpose}>
            <SelectLike value="API 交易" />
          </FormField>

          <div>
            <p className="mb-2 text-caption text-secondary">{apiManagementCopy.fields.permissions}</p>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(apiPermissionLabels) as ApiPermission[]).map((perm) => (
                <PermissionPill
                  key={perm}
                  label={apiPermissionLabels[perm]}
                  active={permissions.includes(perm)}
                  onClick={() =>
                    setPermissions((prev) =>
                      prev.includes(perm)
                        ? prev.filter((p) => p !== perm)
                        : [...prev, perm],
                    )
                  }
                />
              ))}
            </div>
          </div>

          <IpWhitelistSection
            enabled={ipEnabled}
            onToggle={() => setIpEnabled((v) => !v)}
            value={ipText}
            onChange={setIpText}
          />

          <FormField label={apiManagementCopy.fields.passphrase} hint>
            <div className="relative">
              <input
                type={showPass ? 'text' : 'password'}
                value={passphrase}
                onChange={(e) => setPassphrase(e.target.value)}
                placeholder="输入 API 密码"
                className={`${inputClass} pr-16`}
              />
              <div className="absolute right-2 top-1/2 flex -translate-y-1/2 gap-1">
                {passphrase && (
                  <button type="button" onClick={() => setPassphrase('')} className="p-1 text-secondary">
                    <X className="h-4 w-4" />
                  </button>
                )}
                <button type="button" onClick={() => setShowPass((v) => !v)} className="p-1 text-secondary">
                  {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            <PassphraseChecklist checks={checks} />
          </FormField>

          <ul className="space-y-2 pb-2 text-[11px] leading-relaxed text-secondary">
            {apiManagementCopy.securityNotes.map((note) => (
              <li key={note} className="flex gap-2">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-secondary" />
                {note}
              </li>
            ))}
          </ul>
        </div>
      </SubPageLayout>

      {createdKey && (
        <CreateSuccessSheet
          apiKey={createdKey}
          onClose={() => navigateAccount({ screen: 'api-management' })}
          onDetail={() =>
            navigateAccount({ screen: 'api-detail', apiId: createdKey.id })
          }
        />
      )}
    </>
  )
}

export function ApiDetailPage({ apiId }: { apiId: string }) {
  const { contractApiKeys, navigateAccount, removeContractApiKey, showToast } =
    usePrototype()
  const apiKey = contractApiKeys.find((k) => k.id === apiId)

  if (!apiKey) {
    return (
      <SubPageLayout
        title={apiManagementCopy.detailTitle}
        onBack={() => navigateAccount({ screen: 'api-management' })}
      >
        <p className="text-body-sm text-secondary">API 不存在</p>
      </SubPageLayout>
    )
  }

  const copyAll = async () => {
    const text = [
      `用途: ${apiKey.purpose}`,
      `权限: ${permissionsLabel(apiKey.permissions)}`,
      `IP: ${apiKey.ipWhitelist.join(', ') || '未设置'}`,
      `API key: ${apiKey.apiKey}`,
      `Secret key: ${apiKey.apiSecret}`,
    ].join('\n')
    try {
      await navigator.clipboard.writeText(text)
      showToast('已复制 API 信息', 'success')
    } catch {
      showToast('复制失败', 'error')
    }
  }

  return (
    <SubPageLayout
      title={apiKey.label}
      onBack={() => navigateAccount({ screen: 'api-management' })}
      footer={
        <button
          type="button"
          onClick={copyAll}
          className="h-12 w-full rounded-full bg-brand text-body font-semibold text-brand-dark"
        >
          {apiManagementCopy.detailCopyAll}
        </button>
      }
    >
      <div className="mb-5 flex items-start gap-2 rounded-lg border border-brand/20 bg-brand/5 px-3 py-2.5">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
        <p className="text-caption leading-relaxed text-secondary">
          {apiManagementCopy.detailSecurityWarning}
        </p>
      </div>

      <ApiQrPlaceholder className="mx-auto mb-6" />

      <div className="space-y-4 pb-4">
        <DetailRow label="用途" value={apiKey.purpose} />
        <DetailRow label="权限" value={permissionsLabel(apiKey.permissions)} />
        <DetailRow
          label="IP 白名单"
          value={apiKey.ipWhitelist.length ? apiKey.ipWhitelist.join(', ') : '未设置'}
        />
        <DetailRow label="API key" value={apiKey.apiKey} copyable />
        <DetailRow label="Secret key" value={apiKey.apiSecret} copyable mono />
      </div>

      <button
        type="button"
        onClick={() => {
          removeContractApiKey(apiKey.id)
          showToast('API 已删除', 'success')
          navigateAccount({ screen: 'api-management' })
        }}
        className="mb-4 w-full text-center text-body-sm text-danger"
      >
        删除 API
      </button>
    </SubPageLayout>
  )
}

function DetailRow({
  label,
  value,
  copyable,
  mono,
}: {
  label: string
  value: string
  copyable?: boolean
  mono?: boolean
}) {
  return (
    <div>
      <p className="mb-1 text-caption text-secondary">{label}</p>
      <div className="flex items-start justify-between gap-2">
        <p className={`break-all text-body-sm text-primary ${mono ? 'font-mono text-[13px]' : ''}`}>
          {value}
        </p>
        {copyable && <CopyButton value={value} iconOnly className="shrink-0" />}
      </div>
    </div>
  )
}

function CreateSuccessSheet({
  apiKey,
  onClose,
  onDetail,
}: {
  apiKey: ContractApiKey
  onClose: () => void
  onDetail: () => void
}) {
  return (
    <div className="absolute inset-0 z-50 flex items-end justify-center">
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 w-full max-w-[390px] rounded-t-2xl bg-elevated px-4 pb-8 pt-4">
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-border" />
        <h2 className="text-center text-h3 text-primary">{apiManagementCopy.createSuccessTitle}</h2>
        <p className="mt-1 text-center text-caption text-secondary">
          {apiManagementCopy.createSuccessBody(1)}
        </p>
        <button
          type="button"
          onClick={onDetail}
          className="mt-4 w-full rounded-xl border border-border-subtle bg-sunken p-4 text-left active:opacity-80"
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-body-sm font-medium text-primary">{apiKey.label}</p>
              <span className="mt-1 inline-block rounded bg-sunken px-1.5 py-0.5 text-[10px] text-secondary">
                {apiKey.account}
              </span>
            </div>
            <div className="flex items-center gap-1 text-caption text-success">
              已创建
              <ChevronRight className="h-4 w-4 text-secondary" />
            </div>
          </div>
          <p className="mt-2 text-caption text-brand">显示详情 &gt;</p>
        </button>
        <button
          type="button"
          onClick={onClose}
          className="mt-4 h-12 w-full rounded-full bg-brand text-body font-semibold text-brand-dark"
        >
          {apiManagementCopy.createSuccessOk}
        </button>
      </div>
    </div>
  )
}

function IpWhitelistSection({
  enabled,
  onToggle,
  value,
  onChange,
}: {
  enabled: boolean
  onToggle: () => void
  value: string
  onChange: (v: string) => void
}) {
  return (
    <div className="rounded-xl border border-border-subtle bg-elevated p-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="flex items-center gap-1.5 text-body-sm text-primary">
            {apiManagementCopy.fields.ipWhitelist}
            <span className="rounded bg-brand/15 px-1.5 py-0.5 text-[10px] font-medium text-brand">
              推荐
            </span>
          </p>
          <p className="mt-0.5 text-caption text-secondary">仅限可信 IP 地址调用此 Key</p>
        </div>
        <Toggle checked={enabled} onChange={onToggle} />
      </div>
      {enabled && (
        <>
          <div className="mt-3 flex items-start gap-2 rounded-lg border border-brand/20 bg-brand/5 px-3 py-2">
            <Shield className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
            <p className="text-[11px] leading-relaxed text-secondary">
              未知 IP 访问将被拦截，API Key 安全有保障
            </p>
          </div>
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="输入可信 IP 地址"
            rows={2}
            className="mt-3 w-full resize-none rounded-lg border border-border-subtle bg-base px-3 py-2 text-body-sm text-primary outline-none focus:border-brand"
          />
          <p className="mt-1.5 text-[10px] leading-relaxed text-secondary">
            最多可输入 20 个 IPv4 或者 IPv6 地址。请使用逗号或者空格分隔每个地址。
          </p>
        </>
      )}
    </div>
  )
}

function PassphraseChecklist({ checks }: { checks: { label: string; ok: boolean }[] }) {
  return (
    <div className="mt-3 rounded-lg bg-sunken p-3">
      <p className="mb-2 text-caption text-secondary">您的密码 (Passphrase) 必须包含:</p>
      <ul className="space-y-1.5">
        {checks.map((c) => (
          <li key={c.label} className="flex items-center gap-2 text-[11px]">
            <Check
              className={`h-3.5 w-3.5 ${c.ok ? 'text-success' : 'text-secondary/40'}`}
              strokeWidth={2.5}
            />
            <span className={c.ok ? 'text-primary' : 'text-secondary'}>{c.label}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function PermissionPill({
  label,
  active,
  onClick,
}: {
  label: string
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-4 py-1.5 text-caption font-medium ${
        active
          ? 'border-brand bg-brand/10 text-brand'
          : 'border-border-subtle bg-sunken text-secondary'
      }`}
    >
      {label}
    </button>
  )
}

function FormField({
  label,
  hint,
  children,
}: {
  label: string
  hint?: boolean
  children: React.ReactNode
}) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-center gap-1 text-caption text-secondary">
        {label}
        {hint && <Info className="h-3.5 w-3.5" />}
      </span>
      {children}
    </label>
  )
}

function SelectLike({ value }: { value: string }) {
  return (
    <button
      type="button"
      className="flex h-11 w-full items-center justify-between rounded-lg border border-border-subtle bg-sunken px-3 text-body-sm text-primary"
    >
      {value}
      <ChevronDown className="h-4 w-4 text-secondary" />
    </button>
  )
}

function Toggle({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onChange}
      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
        checked ? 'bg-brand' : 'bg-border'
      }`}
    >
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
          checked ? 'translate-x-5' : 'translate-x-0.5'
        }`}
      />
    </button>
  )
}

function ApiQrPlaceholder({ className = '' }: { className?: string }) {
  return (
    <div
      className={`flex h-44 w-44 items-center justify-center rounded-lg border border-border-subtle bg-white p-3 ${className}`}
      aria-hidden
    >
      <div className="grid h-full w-full grid-cols-8 grid-rows-8 gap-px">
        {Array.from({ length: 64 }, (_, i) => (
          <span
            key={i}
            className={`${(i * 7 + 13) % 3 === 0 ? 'bg-primary' : 'bg-transparent'}`}
          />
        ))}
      </div>
    </div>
  )
}

const inputClass =
  'h-11 w-full rounded-lg border border-border-subtle bg-sunken px-3 text-body-sm text-primary outline-none placeholder:text-secondary/60 focus:border-brand'

function passphraseChecks(value: string) {
  return [
    { label: '8 ~ 32 个字符', ok: value.length >= 8 && value.length <= 32 },
    { label: '至少 1 个小写字母 (a-z)', ok: /[a-z]/.test(value) },
    { label: '至少 1 个大写字母 (A-Z)', ok: /[A-Z]/.test(value) },
    { label: '至少 1 个数字', ok: /\d/.test(value) },
    { label: '至少 1 个符号 (如 ! @ # $ % 等)', ok: /[^A-Za-z0-9]/.test(value) },
  ]
}
