import 'server-only'
import { CLEARWELL_DASHBOARD_HTML } from './clearwell-dashboard-html'

const HTML_ESCAPES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => HTML_ESCAPES[char])
}

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  const initials = parts.length > 1 ? parts[0][0] + parts[parts.length - 1][0] : (parts[0] ?? '?').slice(0, 2)
  return initials.toUpperCase()
}

function getShortName(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length < 2) return parts[0] ?? name
  return `${parts[0]} ${parts[parts.length - 1][0]}.`
}

const SIGN_OUT_BUTTON =
  '<button type="button" id="clearwellSignOut" title="Sign out" aria-label="Sign out" style="margin-left:auto;background:none;border:0;padding:6px;border-radius:8px;color:#9cb0a6;cursor:pointer;display:flex"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg></button>'

const SIGN_OUT_SCRIPT = `<script>
document.getElementById('clearwellSignOut').addEventListener('click', async function () {
  this.disabled = true;
  try {
    await fetch('/api/auth/sign-out', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}', credentials: 'same-origin' });
  } finally {
    window.location.href = '/';
  }
});
</script>
</body>`

export function renderClearwellDashboard({ name, roleLabel }: { name: string; roleLabel: string }) {
  const firstName = escapeHtml(name.trim().split(/\s+/)[0] || name)
  const initials = escapeHtml(getInitials(name))

  return CLEARWELL_DASHBOARD_HTML.replaceAll(
    '<div class="avatar">TM</div>',
    `<div class="avatar" title="${escapeHtml(name)}">${initials}</div>`,
  )
    .replace(
      '<b>Tariro M.</b><small>Health officer</small>',
      `<b>${escapeHtml(getShortName(name))}</b><small>${escapeHtml(roleLabel)}</small>`,
    )
    .replace('Good morning, Tariro', `Good morning, ${firstName}`)
    .replace('<span style="margin-left:auto;color:#9cb0a6">···</span>', SIGN_OUT_BUTTON)
    .replace('</body>', SIGN_OUT_SCRIPT)
}
