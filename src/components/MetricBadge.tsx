import type { ReactNode } from 'react'

type MetricBadgeProps = {
  icon: ReactNode
  label: string
  value: string
}

export default function MetricBadge({ icon, label, value }: MetricBadgeProps) {
  return (
    <div className="min-w-0 border border-white/10 bg-white/[0.04] px-3 py-3">
      <div className="flex items-center gap-2 text-xs font-medium uppercase text-zinc-500">
        <span className="grid size-7 place-items-center border border-cyan-300/20 bg-cyan-300/10 text-cyan-200">
          {icon}
        </span>
        <span className="min-w-0 break-words">{label}</span>
      </div>
      <p className="mt-3 break-words text-2xl font-semibold text-zinc-50">{value}</p>
    </div>
  )
}
