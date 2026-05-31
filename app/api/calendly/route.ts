import { NextResponse } from 'next/server'

export async function GET(){
  // Calendly integration stub — could proxy/publicize availability details
  return NextResponse.json({ calendly: process.env.NEXT_PUBLIC_CALENDLY_LINK ?? null })
}
