import { NextResponse, type NextRequest } from 'next/server'
import { getSession } from '@/lib/auth'
import { renderClearwellDashboard } from '@/lib/clearwell-dashboard'
import { ROLE_LABELS, isUserRole } from '@/lib/roles'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  const session = await getSession(request.headers)

  if (!session?.user) {
    return NextResponse.redirect(new URL('/', request.url), {
      headers: { 'Cache-Control': 'private, no-store' },
    })
  }

  const role = isUserRole(session.user.role) ? session.user.role : 'health_officer'

  const html = renderClearwellDashboard({
    name: session.user.name,
    roleLabel: ROLE_LABELS[role],
  })

  return new NextResponse(html, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'private, no-store',
    },
  })
}
