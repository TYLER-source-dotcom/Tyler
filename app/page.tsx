import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { AuthShell } from '@/components/login/auth-shell'
import { LoginForm } from '@/components/login/login-form'
import { getSession } from '@/lib/auth'

export default async function SignInPage() {
  const session = await getSession(await headers())
  if (session?.user) redirect('/dashboard')

  return (
    <AuthShell>
      <LoginForm mode="sign-in" />
    </AuthShell>
  )
}
