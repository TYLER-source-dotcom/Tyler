import { Droplet } from 'lucide-react'

export function ClearwellLogo() {
  return (
    <div className="flex items-center gap-3 text-primary-foreground">
      <span className="flex size-11 items-center justify-center rounded-xl bg-sidebar-primary shadow-lg">
        <Droplet className="size-5" aria-hidden="true" />
      </span>
      <div className="flex flex-col leading-tight">
        <span className="font-heading text-xl font-bold tracking-tight">clearwell</span>
        <span className="text-[11px] font-medium uppercase tracking-widest text-primary-foreground/75">
          Community water watch
        </span>
      </div>
    </div>
  )
}
