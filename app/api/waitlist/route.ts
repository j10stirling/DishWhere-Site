import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { supabase } from '@/lib/supabase'
import { waitlistEmailHtml, waitlistEmailText } from '@/lib/email-templates'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json()

    // Basic validation
    if (!email || !email.includes('@')) {
      return NextResponse.json({ error: 'Invalid email address.' }, { status: 400 })
    }

    const normalizedEmail = email.toLowerCase().trim()

    // Save to Supabase waitlist table
    const { error: dbError } = await supabase
      .from('waitlist')
      .insert({ email: normalizedEmail })

    if (dbError) {
      // Duplicate email — treat as success to avoid enumeration
      if (dbError.code === '23505') {
        return NextResponse.json({ success: true, alreadyJoined: true })
      }
      console.error('Supabase error:', dbError)
      return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 })
    }

    // Send confirmation email via Resend
    const { error: emailError } = await resend.emails.send({
      from: `DishWhere <${process.env.RESEND_FROM_EMAIL}>`,
      to: normalizedEmail,
      subject: "You're on the DishWhere waitlist",
      html: waitlistEmailHtml(normalizedEmail),
      text: waitlistEmailText(normalizedEmail),
    })

    if (emailError) {
      // Don't fail the request just because the email bounced —
      // they're already in the DB. Log and move on.
      console.error('Resend error:', emailError)
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Waitlist error:', err)
    return NextResponse.json({ error: 'Server error. Please try again.' }, { status: 500 })
  }
}
