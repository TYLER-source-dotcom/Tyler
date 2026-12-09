'use client'

import { useId, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff, Loader2, LogIn } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ROLE_LABELS, type UserRole } from '@/lib/roles'
import { RoleSelector } from './role-selector'

const inputClass =
  'h-11 w-full rounded-md border border-input bg-card px-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring/30'

export function LoginForm() {
  const router = useRouter()
  const [role, setRole] = useState<UserRole>('health_officer')
  const [showPassword, setShowPassword] = useState(false)
  const [pending, setPending] = useState(false)
  const emailId = useId()
  const passwordId = useId()

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setPending(true)
    router.push('/dashboard')
  }

  return (
    <div className="flex flex-col gap-6 rounded-2xl border border-border bg-card/95 p-6 text-card-foreground shadow-2xl backdrop-blur-md md:p-8">
      <div className="flex flex-col gap-1">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">Sign in</p>
        <h1 className="text-balance font-heading text-2xl font-bold tracking-tight">
          {`${ROLE_LABELS[role]} sign in`}
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Choose your role and select sign in to open the Clearwell dashboard.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <RoleSelector value={role} onChange={setRole} />

        <div className="flex flex-col gap-2">
          <label htmlFor={emailId} className="text-sm font-medium">
            Work email <span className="font-normal text-muted-foreground">(optional)</span>
          </label>
          <input
            id={emailId}
            name="email"
            type="email"
            autoComplete="username"
            placeholder="you@health.gov.zw"
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor={passwordId} className="text-sm font-medium">
            Password <span className="font-normal text-muted-foreground">(optional)</span>
          </label>
          <div className="relative">
            <input
              id={passwordId}
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="Enter your password"
              className={`${inputClass} pr-11`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              aria-pressed={showPassword}
              className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-md text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {showPassword ? (
                <EyeOff className="size-4" aria-hidden="true" />
              ) : (
                <Eye className="size-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <Button
          type="submit"
          size="lg"
          disabled={pending}
          className="h-11 w-full gap-2 text-sm font-semibold"
        >
          {pending ? (
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <LogIn className="size-4" aria-hidden="true" />
          )}
          {`Sign in as ${ROLE_LABELS[role].toLowerCase()}`}
        </Button>
      </form>
    </div>
  )
}
