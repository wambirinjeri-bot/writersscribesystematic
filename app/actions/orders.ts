'use server'

import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { orders, orderUpdates } from '@/lib/db/schema'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'

export async function placeOrder(formData: FormData) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) redirect('/sign-in')
  const service = String(formData.get('service') || 'Writing support').slice(0, 80)
  const title = String(formData.get('title') || '').trim().slice(0, 160)
  const notes = String(formData.get('notes') || '').trim().slice(0, 4000)
  const deadline = String(formData.get('deadline') || '')
  if (!title || !notes) throw new Error('Please add a project title and brief.')
  const [created] = await db.insert(orders).values({ userId: session.user.id, service, title, notes, dueDate: deadline ? new Date(`${deadline}T23:59:59`) : null, status: 'Received', amount: 0 }).returning({ id: orders.id })
  await db.insert(orderUpdates).values({ orderId: created.id, status: 'Received', note: 'Your brief is in. Our team will review it and confirm the next step.' })
  redirect(`/portal/orders/${created.id}`)
}
