import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

// Created per request so a build without RESEND_API_KEY (e.g. preview) does not fail at import time.
function getResend(): Resend | null {
  const key = process.env.RESEND_API_KEY;
  return key ? new Resend(key) : null;
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]!);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const rawEmail = body?.email;

    if (typeof rawEmail !== 'string' || !rawEmail.trim()) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }
    const email = escapeHtml(rawEmail.trim());

    const resend = getResend();
    if (!resend) return NextResponse.json({ error: "L’envoi n’a pas abouti." }, { status: 503 });

    const result = await resend.emails.send({
      from: 'IAPME Suisse <noreply@iapmesuisse.ch>',
      to: process.env.LEADS_EMAIL_TO || 'contact@vocalis.pro',
      subject: `Nouvelle inscription newsletter : ${rawEmail.trim()}`,
      html: `
        <h2>Nouvelle inscription newsletter</h2>
        <p><strong>Email :</strong> <a href="mailto:${email}">${email}</a></p>
        <hr>
        <small>Inscrit depuis iapmesuisse.ch le ${new Date().toLocaleString('fr-CH', { timeZone: 'Europe/Zurich' })}</small>
      `,
    });
    if (result.error || !result.data?.id) return NextResponse.json({ error: "L’envoi n’a pas abouti." }, { status: 502 });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
