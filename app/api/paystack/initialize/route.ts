import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { email, amount, currency = 'USD', callback_url, product } = body

    if (!process.env.PAYSTACK_SECRET_KEY) {
      return NextResponse.json({ error: 'PAYSTACK_SECRET_KEY not configured' }, { status: 500 })
    }

    if (!email || !amount) {
      return NextResponse.json({ error: 'email and amount are required' }, { status: 400 })
    }

    const amountInCents = Math.round(Number(amount) * 100)

    const payload: any = {
      email,
      amount: amountInCents,
      currency,
      metadata: { product }
    }
    if (callback_url) payload.callback_url = callback_url

    const res = await fetch('https://api.paystack.co/transaction/initialize', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    })

    const data = await res.json()
    if (!res.ok) return NextResponse.json({ error: data }, { status: res.status })

    return NextResponse.json({ authorization_url: data.data.authorization_url, reference: data.data.reference })
  } catch (err: any) {
    return NextResponse.json({ error: err?.message ?? 'Initialization failed' }, { status: 500 })
  }
}
