import { AuthShell } from '@/components/login/auth-shell'
import { LoginForm } from '@/components/login/login-form'

export default function SignInPage() {
  return (
    <AuthShell>
      <LoginForm />
    </AuthShell>
  )
}
