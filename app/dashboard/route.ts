import { NextResponse } from 'next/server'
import { CLEARWELL_DASHBOARD_HTML } from '@/lib/clearwell-dashboard-html'

export function GET() {
  return new NextResponse(CLEARWELL_DASHBOARD_HTML, {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  })
}
