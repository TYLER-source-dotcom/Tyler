export type UserRole = 'admin' | 'health_officer'

export const ROLE_LABELS: Record<UserRole, string> = {
  admin: 'Administrator',
  health_officer: 'Health officer',
}

export function isUserRole(value: unknown): value is UserRole {
  return value === 'admin' || value === 'health_officer'
}
