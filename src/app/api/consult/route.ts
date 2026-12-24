import { NextResponse } from 'next/server';
import { clip, escapeHtml, isEmail, leadEmailShell, leadRow, rateLimited, saveLead, sendLeadEmail } from '@/lib/leads';

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: 'Invalid request.' }, { status: 400 });
  }

  // Honeypot — see /api/contact
  if (body.website) return NextResponse.json({ message: 'ok' }, { status: 200 });

  if (rateLimited(request, 'consult')) {
    return NextResponse.json({ message: 'Too many requests. Please try again in a few minutes.' }, { status: 429 });
  }

  const name = clip(body.name, 120);
  const phone = clip(body.phone, 30);
  const email = clip(body.email, 254);

  if (!name || !phone || !email) {
    return NextResponse.json({ message: 'All fields are required.' }, { status: 400 });
  }
  if (!isEmail(email)) {
    return NextResponse.json({ message: 'Please enter a valid email address.' }, { status: 400 });
  }
  if (!/^[+\d\s\-()]{7,20}$/.test(phone)) {
    return NextResponse.json({ message: 'Please enter a valid phone number.' }, { status: 400 });
  }

  // Saved to the same `contacts` table as the contact form so it shows up in
  // the admin panel's Submissions even if the notification email fails.
  const [saved, emailed] = await Promise.all([
    saveLead({
      name,
      email,
      project_description: `Free consultation request. Phone: ${phone}`,
      services: ['Free consultation'],
    }),
    sendLeadEmail({
      subject: `📅 Consultation Request from ${name}`,
      replyTo: email,
      html: leadEmailShell(
        '📅 New Consultation Request',
        'Submitted via the twofloww.in consultation popup',
        [
          leadRow('Name', `<strong>${escapeHtml(name)}</strong>`),
          leadRow('Phone', `<a href="tel:${escapeHtml(phone.replace(/[^\d+]/g, ''))}" style="color:#E8521A;">${escapeHtml(phone)}</a>`),
          leadRow('Email', `<a href="mailto:${escapeHtml(email)}" style="color:#E8521A;">${escapeHtml(email)}</a>`),
        ].join(''),
        `<p style="margin:24px 0 0;padding:16px;background:#fff7ed;border-left:4px solid #F97316;border-radius:6px;color:#92400e;font-size:13px;">
           <strong>Action needed:</strong> reply to ${escapeHtml(email)} or call ${escapeHtml(phone)} to schedule their free 30-min consultation.
         </p>`
      ),
    }),
  ]);

  if (!saved && !emailed) {
    console.error('[consult] LEAD LOST — both Supabase and email failed:', { name, phone, email });
    return NextResponse.json(
      { message: 'Sorry, something went wrong. Please call or email us directly at hello@twofloww.in.' },
      { status: 500 }
    );
  }
  if (!emailed) console.error('[consult] Lead saved to Supabase but the notification email failed:', { name, phone, email });

  return NextResponse.json({ message: 'ok' }, { status: 200 });
}
