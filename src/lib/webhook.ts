// TODO: Replace this placeholder webhook URL with the live n8n workflow URL for Auto Wassen
// once the dedicated n8n flow + Google Sheet are provisioned. The Ecospin webhook MUST NOT be reused.
export const AUTO_WASSEN_WEBHOOK_URL =
  'https://PLACEHOLDER-REPLACE-ME/webhook/auto-wassen-order'

export type FormType = 'booking' | 'locate'

export type WebhookPayload = {
  name: string
  phone: string
  email: string
  type: FormType
  status: 'new'
  timestamp: string
  meta?: Record<string, string>
}

export async function postToWebhook(
  fields: Omit<WebhookPayload, 'status' | 'timestamp'>,
): Promise<{ ok: boolean; error?: string }> {
  const payload: WebhookPayload = {
    ...fields,
    status: 'new',
    timestamp: new Date().toISOString(),
  }

  try {
    const res = await fetch(AUTO_WASSEN_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    if (!res.ok) {
      return { ok: false, error: `Server returned ${res.status}` }
    }
    return { ok: true }
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Network error'
    return { ok: false, error: message }
  }
}
