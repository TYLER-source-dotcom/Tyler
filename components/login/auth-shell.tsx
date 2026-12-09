import Image from 'next/image'
import { ClearwellLogo } from '@/components/brand/clearwell-logo'

export function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="relative isolate flex min-h-dvh flex-col">
      <Image
        src="/images/water-bg.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[70%_center]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-scrim/90 via-scrim/60 to-scrim/10"
      />

      <header className="px-6 py-6 md:px-12">
        <ClearwellLogo />
      </header>

      <div className="flex flex-1 items-center px-4 pb-10 md:px-12">
        <div className="flex w-full max-w-6xl flex-col gap-12 lg:flex-row lg:items-center lg:justify-between">
          <section className="w-full max-w-md">{children}</section>

          <section className="hidden max-w-sm flex-col gap-4 text-primary-foreground lg:flex">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary-foreground/80">
              Water quality · Harare North
            </p>
            <h2 className="text-balance font-heading text-3xl font-bold leading-tight">
              Every borehole, well and tank — watched in one place.
            </h2>
            <p className="text-pretty leading-relaxed text-primary-foreground/85">
              Track pH, turbidity and temperature across your monitored sources,
              review alerts and export reports for your community.
            </p>
          </section>
        </div>
      </div>

      <footer className="px-6 pb-6 text-xs leading-relaxed text-primary-foreground/75 md:px-12">
        Screening tool only. Sensor readings flag changes for follow-up and do not replace
        laboratory testing.
      </footer>
    </main>
  )
}
