import { NextResponse } from 'next/server'

async function sendConfirmationEmail(to: string, name: string) {
  const key = process.env.SENDGRID_API_KEY
  if (!key) return

  const body = {
    personalizations: [{ to: [{ email: to }], subject: 'Thanks — inquiry received' }],
    from: { email: 'no-reply@yourdomain.com', name: 'Nathaniel' },
    content: [{ type: 'text/plain', value: `Hi ${name},\n\nThanks for your inquiry — I will respond within 48 hours.` }]
  }

  await fetch('https://api.sendgrid.com/v3/mail/send', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  })
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email } = body
    if (!name || !email) return NextResponse.json({ error: 'name and email are required' }, { status: 400 })

    // Save inquiry to Prisma if available
    try {
      const { PrismaClient } = await import('@prisma/client')
      // @ts-ignore global caching for Prisma client in serverless
      globalThis.__prisma = globalThis.__prisma ?? new PrismaClient()
      const prisma = globalThis.__prisma
      if (prisma.inquiry) {
        await prisma.inquiry.create({ data: { name: body.name, company: body.company ?? null, email: body.email, phone: body.phone ?? null, projectType: body.projectType ?? null, budget: body.budget ?? null, timeline: body.timeline ?? null, description: body.description ?? null } })
      }
    } catch (e: any) {
      console.log('Prisma save skipped:', e?.message ?? e)
    }

    // Send confirmation email (best-effort)
    try {
      await sendConfirmationEmail(email, name)
    } catch (e) {
      console.log('SendGrid send skipped:', (e as any)?.message ?? e)
    }

    return NextResponse.json({ ok: true }, { status: 201 })
  } catch (e: any) {
    return NextResponse.json({ error: e?.message ?? 'Invalid request' }, { status: 400 })
  }
}
