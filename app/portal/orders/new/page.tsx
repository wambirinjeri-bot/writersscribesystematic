import Link from 'next/link'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import { placeOrder } from '@/app/actions/orders'
import { OrderForm } from '@/components/order-form'

export default async function NewOrderPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) redirect('/sign-in')
  return <main className="portal-screen"><header className="portal-header"><Link href="/portal" className="brand-lockup"><span className="brand-mark">N</span><span>Northstar<br /><small>Academic</small></span></Link><Link href="/portal">← Back to portal</Link></header><div className="new-order-layout"><div className="new-order-intro"><span className="eyebrow">Northstar intake / 02</span><h1>Make your<br /><em>next move.</em></h1><p>Your specialist needs a clear brief, not a perfect one. Give us the context and we’ll help turn it into a focused plan.</p><div className="intake-list"><span><b>01</b> Tell us what matters</span><span><b>02</b> Choose a realistic deadline</span><span><b>03</b> We confirm the path forward</span></div></div><OrderForm action={placeOrder} /></div></main>
}
