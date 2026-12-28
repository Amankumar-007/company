import { NextResponse } from 'next/server';
import { clip, escapeHtml, isEmail, leadEmailShell, leadRow, rateLimited, safeUrl, saveLead, sendLeadEmail } from '@/lib/leads';

interface Attachment {
  url: string;
  format?: string;
  size?: number;
  name?: string;
  type?: string;
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: 'Invalid request.' }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this field; bots usually do.
  // Pretend it worked so the bot doesn't retry.
  if (body.website) return NextResponse.json({ message: 'Form submitted successfully!' }, { status: 200 });

  if (rateLimited(request, 'contact')) {
    return NextResponse.json({ message: 'Too many requests. Please try again in a few minutes.' }, { status: 429 });
  }

  const name = clip(body.name, 120);
  const email = clip(body.email, 254);
  const projectDescription = clip(body.projectDescription, 5000);
  const budget = clip(body.budget, 80);
  const currency = clip(body.currency, 10);
  const services = (Array.isArray(body.services) ? body.services : []).map((s) => clip(s, 80)).filter(Boolean).slice(0, 20);
  // Only files uploaded through /api/upload: otherwise anyone could put a link to
  // any website in the notification email and the admin panel.
  const uploadsPrefix = `https://res.cloudinary.com/${process.env.CLOUDINARY_CLOUD_NAME}/`;
  const attachments = (Array.isArray(body.attachments) ? (body.attachments as (Attachment | null)[]) : [])
    .filter((a): a is Attachment => typeof a?.url === 'string' && a.url.startsWith(uploadsPrefix))
    .slice(0, 10)
    .map((a) => ({ url: a.url.slice(0, 500), name: clip(a.name, 120), type: clip(a.type, 100) }));

  if (!name || !email || !projectDescription) {
    return NextResponse.json({ message: 'Please fill in all required fields.' }, { status: 400 });
  }
  if (!isEmail(email)) {
    return NextResponse.json({ message: 'Please enter a valid email address.' }, { status: 400 });
  }

  // 1) Save + 2) email, independently — a lead is only lost if BOTH fail.
  const [saved, emailed] = await Promise.all([
    saveLead({ name, email, project_description: projectDescription, services, budget, currency, attachments }),
    sendLeadEmail({
      subject: `New Contact Form Submission from ${name}`,
      replyTo: email,
      html: leadEmailShell(
        'New Contact Form Submission',
        'twofloww.in contact page',
        [
          leadRow('Name', `<strong>${escapeHtml(name)}</strong>`),
          leadRow('Email', `<a href="mailto:${escapeHtml(email)}" style="color:#E8521A;">${escapeHtml(email)}</a>`),
          services.length ? leadRow('Services', services.map(escapeHtml).join(', ')) : '',
          budget ? leadRow('Budget', escapeHtml(`${budget}${currency ? ` (${currency})` : ''}`)) : '',
          leadRow('Project', `<span style="white-space:pre-wrap;line-height:1.6;">${escapeHtml(projectDescription)}</span>`),
          attachments.length
            ? leadRow(
                'Files',
                attachments
                  .map((a) => `<a href="${escapeHtml(safeUrl(a.url))}" style="color:#E8521A;">${escapeHtml(clip(a.name, 120) || 'attachment')}</a>`)
                  .join('<br>')
              )
            : '',
        ].join('')
      ),
    }),
  ]);

  if (!saved && !emailed) {
    console.error('[contact] LEAD LOST — both Supabase and email failed:', { name, email });
    return NextResponse.json(
      { message: 'Sorry, we could not send your message. Please email us directly at hello@twofloww.in.' },
      { status: 500 }
    );
  }
  if (!emailed) console.error('[contact] Lead saved to Supabase but the notification email failed:', { name, email });

  return NextResponse.json({ message: "Form submitted successfully! We'll get back to you soon." }, { status: 200 });
}
