import clsx from 'clsx'

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  glow?: boolean
  onClick?: () => void
  style?: React.CSSProperties
}

export default function GlassCard({ children, className, glow, onClick, style }: GlassCardProps) {
  return (
    <div
      onClick={onClick}
      className={clsx('glass-card', glow && 'animate-glow', onClick && 'cursor-pointer', className)}
      style={style}>
      {children}
    </div>
  )
}
