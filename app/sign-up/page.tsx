import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { AuthShell } from '@/components/login/auth-shell'
import { LoginForm } from '@/components/login/login-form'
import { getSession } from '@/lib/auth'

export const metadata: Metadata = {
  title: 'Create account | Clearwell — Community Water Watch',
}

export default async function SignUpPage() {
  const session = await getSession(await headers())
  if (session?.user) redirect('/dashboard')

  return (
    <AuthShell>
      <LoginForm mode="sign-up" />
    </AuthShell>
  )
}
