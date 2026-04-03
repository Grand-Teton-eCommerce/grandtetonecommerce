import { cn } from '@/lib/utils'

interface SectionLabelProps {
  children: React.ReactNode
  className?: string
  light?: boolean
}

export default function SectionLabel({ children, className, light = false }: SectionLabelProps) {
  return (
    <span
      className={cn(
        'font-sans text-label font-semibold uppercase tracking-widest',
        light ? 'text-amber/80' : 'text-amber',
        className
      )}
    >
      {children}
    </span>
  )
}
