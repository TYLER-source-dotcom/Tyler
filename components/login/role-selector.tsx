'use client'

import { ShieldCheck, Stethoscope, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { UserRole } from '@/lib/roles'

const roles: { value: UserRole; label: string; description: string; icon: LucideIcon }[] = [
  {
    value: 'admin',
    label: 'Administrator',
    description: 'Sources, users & settings',
    icon: ShieldCheck,
  },
  {
    value: 'health_officer',
    label: 'Health officer',
    description: 'Readings, alerts & reports',
    icon: Stethoscope,
  },
]

export function RoleSelector({
  value,
  onChange,
}: {
  value: UserRole
  onChange: (role: UserRole) => void
}) {
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-2 text-sm font-medium text-foreground">Sign in as</legend>
      <div className="grid grid-cols-2 gap-3">
        {roles.map((role) => {
          const Icon = role.icon
          const selected = value === role.value
          return (
            <label
              key={role.value}
              className={cn(
                'relative flex cursor-pointer flex-col gap-2 rounded-lg border p-3 transition-colors',
                'has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-2',
                selected
                  ? 'border-primary bg-accent text-accent-foreground'
                  : 'border-border bg-card text-card-foreground hover:bg-muted',
              )}
            >
              <input
                type="radio"
                name="role"
                value={role.value}
                checked={selected}
                onChange={() => onChange(role.value)}
                className="sr-only"
              />
              <Icon
                className={cn('size-5', selected ? 'text-primary' : 'text-muted-foreground')}
                aria-hidden="true"
              />
              <span className="text-sm font-semibold">{role.label}</span>
              <span className="text-xs leading-snug text-muted-foreground">
                {role.description}
              </span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
