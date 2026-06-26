export function PlatformSwitcher() {
  return (
    <div className="flex flex-col items-center gap-2 py-3">
      <p className="text-caption text-secondary">Cash Caw · App 390×812 · 蓝白主题</p>
      <a
        href={`${import.meta.env.BASE_URL}demo`}
        className="text-caption font-medium text-brand hover:underline"
      >
        打开产品演示稿 →
      </a>
    </div>
  )
}
