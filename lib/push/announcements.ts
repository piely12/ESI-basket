import 'server-only'

import { createAdminClient } from '@/lib/supabase/admin'
import { sendWebPush } from '@/lib/push/webpush'
import { vapidPublicKey } from '@/lib/push/config'
import { ANNOUNCEMENTS, type Announcement } from '@/lib/data/announcements'

const MAX_AGE_MS = 3 * 24 * 60 * 60 * 1000
const CONCURRENCY = 20
const PAGE = 1000

// Announcements this server instance has already dealt with (sent or claimed
// elsewhere): most requests stop here without touching the database.
const handled = new Set<string>()
let disabled = false

function due(announcement: Announcement, now: number) {
  const added = Date.parse(`${announcement.date}T00:00:00Z`)
  if (!Number.isFinite(added) || now - added > MAX_AGE_MS) return false
  return !announcement.notBefore || Date.parse(announcement.notBefore) <= now
}

type Device = { id: string; endpoint: string; p256dh: string; auth: string; user_id: string | null }

async function allDevices(admin: ReturnType<typeof createAdminClient>) {
  const devices: Device[] = []
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await admin.from('match_reminder_subscriptions')
      .select('id,endpoint,p256dh,auth,user_id').order('id').range(from, from + PAGE - 1)
    if (error) throw error
    devices.push(...(data ?? []))
    if (!data || data.length < PAGE) return devices
  }
}

/** Accounts of the players called up for a match (published composition). */
async function calledUpAccounts(admin: ReturnType<typeof createAdminClient>, matchId: string) {
  const { data, error } = await admin.from('match_rosters')
    .select('player:players(user_id)').eq('match_id', matchId).eq('is_called_up', true)
  if (error) throw error
  const ids = (data ?? []).map((row) => {
    const player = row.player as { user_id: string | null } | { user_id: string | null }[] | null
    return (Array.isArray(player) ? player[0] : player)?.user_id ?? null
  })
  return new Set(ids.filter((id): id is string => !!id))
}

/**
 * Sends every due announcement once to all subscribed devices. Called after
 * page renders; never throws and never delays the page.
 */
export async function deliverPendingAnnouncements() {
  if (disabled) return
  const now = Date.now()
  const pending = ANNOUNCEMENTS.filter((item) => !handled.has(item.id) && due(item, now))
  if (!pending.length) return

  const privateKey = process.env.VAPID_PRIVATE_KEY?.trim()
  const publicKey = vapidPublicKey()
  if (!privateKey || !publicKey || !process.env.VAPID_SUBJECT?.trim()) return

  try {
    const admin = createAdminClient()
    for (const announcement of pending) {
      // Only one server instance wins this insert: the notification leaves once.
      const { error: claimError } = await admin.from('push_announcements').insert({ id: announcement.id })
      if (claimError) {
        if (claimError.code === '23505') { handled.add(announcement.id); continue }
        if (['42P01', 'PGRST205'].includes(claimError.code ?? '')) {
          disabled = true
          console.error('[push] push_announcements table missing: apply migration 047')
          return
        }
        throw claimError
      }
      handled.add(announcement.id)

      const payload = JSON.stringify({ title: announcement.title, body: announcement.body, url: announcement.url })
      let devices = await allDevices(admin)
      const audience = announcement.audience
      if (audience) {
        const called = await calledUpAccounts(admin, audience.matchId)
        devices = devices.filter((device) => {
          const isCalled = !!device.user_id && called.has(device.user_id)
          return audience.only === 'called-up' ? isCalled : !isCalled
        })
      }
      let sent = 0
      for (let index = 0; index < devices.length; index += CONCURRENCY) {
        await Promise.all(devices.slice(index, index + CONCURRENCY).map(async (device) => {
          try {
            await sendWebPush({ endpoint: device.endpoint, keys: { p256dh: device.p256dh, auth: device.auth } }, payload, publicKey, privateKey)
            sent += 1
          } catch (error) {
            const statusCode = (error as { statusCode?: number }).statusCode
            if (statusCode === 404 || statusCode === 410) await admin.from('match_reminder_subscriptions').delete().eq('id', device.id)
          }
        }))
      }
      await admin.from('push_announcements').update({ sent_count: sent, finished_at: new Date().toISOString() }).eq('id', announcement.id)
      console.info(`[push] Announcement ${announcement.id} sent to ${sent}/${devices.length} devices`)
    }
  } catch (error) {
    console.error('[push] Announcement delivery failed', error instanceof Error ? error.message : (error as { code?: string })?.code ?? 'unknown')
  }
}
