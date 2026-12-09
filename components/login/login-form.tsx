'use client'

import { useId, useState } from 'react'
import Link from 'next/link'
import { AlertCircle, Eye, EyeOff, Loader2, LogIn, UserPlus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { authClient } from '@/lib/auth-client'
import { ROLE_LABELS, type UserRole } from '@/lib/roles'
import { RoleSelector } from './role-selector'

type Mode = 'sign-in' | 'sign-up'

const inputClass =
  'h-11 w-full rounded-md border border-input bg-card px-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring/30'

export function LoginForm({ mode }: { mode: Mode }) {
  const [role, setRole] = useState<UserRole>('health_officer')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)
  const nameId = useId()
  const emailId = useId()
  const passwordId = useId()
  const isSignUp = mode === 'sign-up'

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setPending(true)
    const form = new FormData(event.currentTarget)
    const email = String(form.get('email') ?? '').trim()
    const password = String(form.get('password') ?? '')

    try {
      if (isSignUp) {
        const name = String(form.get('name') ?? '').trim()
        const { error } = await authClient.signUp.email({ name, email, password })
        if (error) {
          setError('We could not create that account. Check your details and try again.')
          return
        }
      } else {
        const { data, error } = await authClient.signIn.email({
          email,
          password,
          rememberMe: form.get('remember') === 'on',
        })
        if (error || !data) {
          setError('Incorrect email or password.')
          return
        }
        if (data.user.role !== role) {
          await authClient.signOut()
          setError(
            `This account is not registered as ${ROLE_LABELS[role].toLowerCase()}. Choose the correct role and try again.`,
          )
          return
        }
      }
      window.location.assign('/dashboard')
      return
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="flex flex-col gap-6 rounded-2xl border border-border bg-card/95 p-6 text-card-foreground shadow-2xl backdrop-blur-md md:p-8">
      <div className="flex flex-col gap-1">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
          {isSignUp ? 'Request access' : 'Secure sign in'}
        </p>
        <h1 className="text-balance font-heading text-2xl font-bold tracking-tight">
          {isSignUp
            ? 'Create your Clearwell account'
            : `${ROLE_LABELS[role]} sign in`}
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {isSignUp
            ? 'New accounts join as health officers. An administrator can change your role.'
            : 'Choose your role and enter your credentials to open the Clearwell dashboard.'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        {!isSignUp && (
          <RoleSelector
            value={role}
            onChange={(next) => {
              setRole(next)
              setError(null)
            }}
          />
        )}

        {isSignUp && (
          <div className="flex flex-col gap-2">
            <label htmlFor={nameId} className="text-sm font-medium">
              Full name
            </label>
            <input
              id={nameId}
              name="name"
              type="text"
              autoComplete="name"
              required
              maxLength={100}
              placeholder="Tariro Moyo"
              className={inputClass}
            />
          </div>
        )}

        <div className="flex flex-col gap-2">
          <label htmlFor={emailId} className="text-sm font-medium">
            Work email
          </label>
          <input
            id={emailId}
            name="email"
            type="email"
            autoComplete={isSignUp ? 'email' : 'username'}
            required
            placeholder="you@health.gov.zw"
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor={passwordId} className="text-sm font-medium">
            Password
          </label>
          <div className="relative">
            <input
              id={passwordId}
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete={isSignUp ? 'new-password' : 'current-password'}
              required
              minLength={8}
              maxLength={128}
              placeholder={isSignUp ? 'At least 8 characters' : 'Enter your password'}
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

        {!isSignUp && (
          <label className="flex items-center gap-2 text-sm text-muted-foreground">
            <input
              type="checkbox"
              name="remember"
              defaultChecked
              className="size-4 rounded border-input accent-primary"
            />
            Keep me signed in on this device
          </label>
        )}

        {error && (
          <p
            role="alert"
            className="flex items-start gap-2 rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm leading-relaxed text-destructive"
          >
            <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            {error}
          </p>
        )}

        <Button
          type="submit"
          size="lg"
          disabled={pending}
          className="h-11 w-full gap-2 text-sm font-semibold"
        >
          {pending ? (
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          ) : isSignUp ? (
            <UserPlus className="size-4" aria-hidden="true" />
          ) : (
            <LogIn className="size-4" aria-hidden="true" />
          )}
          {isSignUp ? 'Create account' : `Sign in as ${ROLE_LABELS[role].toLowerCase()}`}
        </Button>
      </form>

      <p className="text-center text-sm text-muted-foreground">
        {isSignUp ? 'Already have an account? ' : 'New to Clearwell? '}
        <Link
          href={isSignUp ? '/' : '/sign-up'}
          className="font-medium text-primary hover:underline"
        >
          {isSignUp ? 'Sign in' : 'Create an account'}
        </Link>
      </p>
    </div>
  )
}
