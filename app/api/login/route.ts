import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const pass = process.env.APP_PASSPHRASE
    if (!pass) return NextResponse.json({ error: 'APP_PASSPHRASE not set on server' }, { status: 500 })
    if (!body?.passphrase || body.passphrase !== pass) return NextResponse.json({ error: 'Invalid passphrase' }, { status: 401 })

    const res = NextResponse.json({ ok: true })
    const cookieOpts = {
      httpOnly: true,
      path: '/',
      maxAge: 60 * 60 * 24 * 30, // 30 days
      secure: process.env.NODE_ENV === 'production'
    }
    // @ts-ignore - NextResponseCookie type shorthand
    res.cookies.set('ets_quant_session', 'valid', cookieOpts as any)
    return res
  } catch (err) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }
}
