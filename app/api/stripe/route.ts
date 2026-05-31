import { NextResponse } from 'next/server'

export async function POST(){
  return NextResponse.json({ error: 'Stripe deprecated for this project. Use /api/paystack/initialize for payments (Paystack in USD).' }, { status: 410 })
}
