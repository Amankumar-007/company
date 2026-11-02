import { NextResponse } from 'next/server';
import { clip, escapeHtml, isEmail, leadEmailShell, leadRow, rateLimited, saveLead, sendLeadEmail } from '@/lib/leads';

// Footer newsletter box. Stored in the same `contacts` table as other leads
// (services = ['Newsletter']) and emailed to the owner.
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: 'Invalid request.' }, { status: 400 });
  }

  if (body.website) return NextResponse.json({ message: 'ok' }, { status: 200 }); // honeypot

  if (rateLimited(request, 'subscribe', 5)) {
    return NextResponse.json({ message: 'Too many requests. Please try again later.' }, { status: 429 });
  }

  const email = clip(body.email, 254);
  if (!isEmail(email)) {
    return NextResponse.json({ message: 'Please enter a valid email address.' }, { status: 400 });
  }

  const [saved, emailed] = await Promise.all([
    saveLead({ name: 'Newsletter subscriber', email, project_description: 'Subscribed via the website footer.', services: ['Newsletter'] }),
    sendLeadEmail({
      subject: `New newsletter subscriber: ${email}`,
      replyTo: email,
      html: leadEmailShell('New Newsletter Subscriber', 'twofloww.in footer', leadRow('Email', escapeHtml(email))),
    }),
  ]);

  if (!saved && !emailed) {
    console.error('[subscribe] SUBSCRIBER LOST — both Supabase and email failed:', { email });
    return NextResponse.json({ message: 'Something went wrong. Please try again.' }, { status: 500 });
  }
  return NextResponse.json({ message: 'ok' }, { status: 200 });
}
