import 'server-only'
import Pusher from 'pusher'

// Server-side Pusher instance
export const pusherServer = new Pusher({
  appId: process.env.PUSHER_APP_ID!,
  key: process.env.NEXT_PUBLIC_PUSHER_KEY!,
  secret: process.env.PUSHER_SECRET!,
  cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER!,
  useTLS: true,
})

/** True when every Pusher setting is present (local and preview builds may have none). */
export function pusherConfigured(): boolean {
  return Boolean(
    process.env.PUSHER_APP_ID &&
    process.env.NEXT_PUBLIC_PUSHER_KEY &&
    process.env.PUSHER_SECRET &&
    process.env.NEXT_PUBLIC_PUSHER_CLUSTER
  )
}

/**
 * Send a real-time event without ever failing the request that caused it. The write the
 * event announces is already saved, so a missing Pusher setup, an outage or a used-up quota
 * only means the other person sees the change on their next load. Returns whether it was sent.
 */
export async function triggerSafely(channel: string, event: string, data: unknown): Promise<boolean> {
  if (!pusherConfigured()) return false
  try {
    await pusherServer.trigger(channel, event, data)
    return true
  } catch (error) {
    console.error(`Pusher trigger failed (${event}):`, error)
    return false
  }
}

// Browser code: use getPusherClient from '@/lib/pusher-client'.
