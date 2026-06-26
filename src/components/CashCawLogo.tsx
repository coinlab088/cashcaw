import type { AppTheme } from '../data/appTheme'
import { brandColors } from '../data/appTheme'

interface CashCawLogoProps {
  size?: number
  className?: string
  theme?: AppTheme | null
  /** 使用官方 Logo 图（默认 true） */
  useImage?: boolean
}

export function CashCawLogo({
  size = 96,
  className = '',
  theme = null,
  useImage = true,
}: CashCawLogoProps) {
  if (useImage) {
    return (
      <img
        src={`${import.meta.env.BASE_URL}cashcaw-logo.png`}
        width={size}
        height={size}
        alt="Cash Caw"
        className={`rounded-full object-cover ${className}`}
        draggable={false}
      />
    )
  }

  const blue = theme ? 'var(--color-brand)' : brandColors.blue

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Cash Caw"
      role="img"
    >
      <circle cx="48" cy="48" r="48" fill={blue} />
      <path
        d="M34 58V38c0-8 6-14 14-14 4 0 7 1 10 4M62 38v20c0 8-6 14-14 14-4 0-7-1-10-4"
        stroke="#fff"
        strokeWidth="5"
        strokeLinecap="square"
        fill="none"
      />
      <path d="M38 32l-6-10h8l4 8M58 32l6-10h-8l-4 8" fill="#fff" />
      <path d="M36 30h8l2 6M52 30h8l-2 6" fill="#fff" />
    </svg>
  )
}
