import { NextResponse } from 'next/server'
import crypto from 'crypto'

export async function POST(request: Request) {
  const signature = request.headers.get('x-paystack-signature') || ''
  const bodyText = await request.text()
  const secret = process.env.PAYSTACK_SECRET_KEY || ''

  if (!secret) {
    return NextResponse.json({ error: 'PAYSTACK_SECRET_KEY not configured' }, { status: 500 })
  }

  const hash = crypto.createHmac('sha512', secret).update(bodyText).digest('hex')
  if (hash !== signature) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  try {
    const payload = JSON.parse(bodyText)
    const event = payload.event || payload.type

    // Attempt to save order when transaction succeeds
    if (event === 'charge.success' || event === 'transaction.success') {
      try {
        const { PrismaClient } = await import('@prisma/client')
        // @ts-ignore global caching for Prisma client in serverless
        globalThis.__prisma = globalThis.__prisma ?? new PrismaClient()
        const prisma = globalThis.__prisma

        const data = payload.data || payload
        const reference = data.reference || data.ref
        const email = data.customer?.email || data.customer?.email
        const amount = typeof data.amount === 'number' ? Number(data.amount) : parseInt(data.amount ?? '0')
        const product = data.metadata?.product || null

        if (reference && email) {
          await prisma.order.upsert({
            where: { reference },
            create: { reference, email, amount, currency: data.currency || 'USD', product, status: 'success' },
            update: { status: 'success' }
          })

          // send receipt email (best-effort)
          try {
            const key = process.env.SENDGRID_API_KEY
            if (key) {
              const mail = {
                personalizations: [{ to: [{ email }], subject: `Payment received — ${product ?? 'Order'}` }],
                from: { email: 'no-reply@yourdomain.com', name: 'Nathaniel' },
                content: [{ type: 'text/plain', value: `Thanks — we received your payment for ${product ?? 'your order'} (reference: ${reference}). Amount: ${(amount/100).toFixed(2)} ${data.currency || 'USD'}` }]
              }
              await fetch('https://api.sendgrid.com/v3/mail/send', { method: 'POST', headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' }, body: JSON.stringify(mail) })
            }
          } catch (e:any) {
            console.log('Receipt email failed:', e?.message ?? e)
          }
        }
      } catch (e:any) {
        console.log('Prisma save failed:', e?.message ?? e)
      }
    }

    console.log('Paystack webhook received:', payload.event || payload.type)
    return NextResponse.json({ ok: true })
  } catch (e: any) {
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 })
  }
}
