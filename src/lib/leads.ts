// Shared plumbing for the lead-capture API routes (/api/contact, /api/consult,
// /api/subscribe).
//
// Delivery is deliberately two-channel: every lead is saved to the Supabase
// `contacts` table (shown in /admin/submissions) AND emailed to the owner. A
// lead is only reported as failed if BOTH channels fail, so a broken Gmail app
// password can no longer silently lose enquiries.

import nodemailer from 'nodemailer';
import type { Transporter } from 'nodemailer';
import { createClient } from '@/utils/supabase/server';

// Gmail account used to send the notifications: EMAIL_USER + EMAIL_PASSWORD
// (a Google "app password"). The older GMAIL_USER / GMAIL_APP_PASSWORD names
// still work as a fallback. Leads go to the same account unless LEADS_TO_EMAIL
// is set, e.g. LEADS_TO_EMAIL=hello@twofloww.in
const MAIL_USER = process.env.EMAIL_USER || process.env.GMAIL_USER || 'amanr3388@gmail.com';
const MAIL_PASSWORD = process.env.EMAIL_PASSWORD || process.env.GMAIL_APP_PASSWORD;
export const LEADS_TO = process.env.LEADS_TO_EMAIL || MAIL_USER;

/** Escape user-supplied text before putting it in the notification email's HTML. */
export function escapeHtml(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Trim and cap a string field (also guards against non-string JSON values). */
export function clip(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) && v.length <= 254;

/** Only http(s) links may appear as clickable attachment URLs in the email. */
export const safeUrl = (v: unknown): string => {
  const s = typeof v === 'string' ? v : '';
  return /^https?:\/\//i.test(s) ? s : '#';
};

// ── Abuse protection ─────────────────────────────────────────────────────────
// Best-effort only: the counter lives in this server instance's memory, so it
// stops floods from a single client but isn't a global limit.
const hits = new Map<string, number[]>();

export function getClientIp(request: Request): string {
  return request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
}

export function rateLimited(request: Request, bucket: string, max = 5, windowMs = 10 * 60 * 1000): boolean {
  const key = `${bucket}:${getClientIp(request)}`;
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < windowMs)) hits.delete(k);
  return recent.length > max;
}

// ── Email ────────────────────────────────────────────────────────────────────
let transporter: Transporter | null = null;

function getTransporter(): Transporter | null {
  const pass = MAIL_PASSWORD;
  if (!pass) return null;
  transporter ??= nodemailer.createTransport({
    service: 'gmail',
    // Google shows app passwords as "abcd efgh ijkl mnop"; the spaces aren't part of it.
    auth: { user: MAIL_USER, pass: pass.replace(/\s/g, '') },
  });
  return transporter;
}

export async function sendLeadEmail(opts: { subject: string; html: string; replyTo?: string }): Promise<boolean> {
  const t = getTransporter();
  if (!t) {
    console.error('[leads] EMAIL_PASSWORD is not set — lead email NOT sent');
    return false;
  }
  try {
    await t.sendMail({ from: MAIL_USER, to: LEADS_TO, replyTo: opts.replyTo, subject: opts.subject, html: opts.html });
    return true;
  } catch (err) {
    const e = err as { code?: string; responseCode?: number; message?: string };
    console.error(
      `[leads] Lead email FAILED (${e.code ?? ''} ${e.responseCode ?? ''}): ${e.message ?? err}` +
        (e.responseCode === 535 || e.code === 'EAUTH'
          ? ' — the Gmail app password was rejected. Create a new one at https://myaccount.google.com/apppasswords and update EMAIL_PASSWORD.'
          : '')
    );
    transporter = null; // rebuild on the next attempt
    return false;
  }
}

// ── Database ─────────────────────────────────────────────────────────────────
type LeadRow = {
  name: string;
  email: string;
  project_description: string;
  services?: string[];
  budget?: string;
  currency?: string;
  attachments?: unknown[];
};

/** Best-effort insert into `contacts`. Never throws. */
export async function saveLead(row: LeadRow): Promise<boolean> {
  try {
    const supabase = await createClient();
    const { error } = await supabase.from('contacts').insert([row]);
    if (error) {
      console.error('[leads] Failed to save lead to Supabase:', error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.error('[leads] Supabase error while saving lead:', err);
    return false;
  }
}

/** Small shared layout for the notification emails. */
export function leadEmailShell(title: string, subtitle: string, rowsHtml: string, footerHtml = ''): string {
  return `
  <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;">
    <div style="background:linear-gradient(120deg,#E8521A,#F97316);padding:28px;">
      <h1 style="margin:0;color:#fff;font-size:22px;font-weight:800;">${escapeHtml(title)}</h1>
      <p style="margin:8px 0 0;color:rgba(255,255,255,0.85);font-size:14px;">${escapeHtml(subtitle)}</p>
    </div>
    <div style="padding:24px 28px;">
      <table style="width:100%;border-collapse:collapse;">${rowsHtml}</table>
      ${footerHtml}
      <p style="margin:20px 0 0;color:#9ca3af;font-size:12px;text-align:center;">
        ${escapeHtml(new Date().toLocaleString('en-IN', { dateStyle: 'full', timeStyle: 'short', timeZone: 'Asia/Kolkata' }))} IST
      </p>
    </div>
  </div>`;
}

export const leadRow = (label: string, valueHtml: string) =>
  `<tr><td style="padding:10px 0;color:#6b7280;font-size:13px;font-weight:600;width:110px;vertical-align:top;border-bottom:1px solid #f3f4f6;">${escapeHtml(label)}</td><td style="padding:10px 0;color:#111827;font-size:15px;border-bottom:1px solid #f3f4f6;">${valueHtml}</td></tr>`;
