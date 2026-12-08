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
    const { name, email, company, message, phone, website } = body ?? {};

    if (![name, email, message].every((value) => typeof value === 'string' && value.trim())) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }
    if (typeof phone !== 'string' || !/^[0-9+().\s-]+$/.test(phone)
      || phone.replace(/\D/g, '').length < 9 || phone.replace(/\D/g, '').length > 13) {
      return NextResponse.json({ error: 'Numéro de téléphone requis ou invalide.' }, { status: 400 });
    }
    if ((company != null && typeof company !== 'string') || (website != null && typeof website !== 'string')) {
      return NextResponse.json({ error: 'Invalid optional fields' }, { status: 400 });
    }
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);

    const resend = getResend();
    if (!resend) return NextResponse.json({ error: "L’envoi n’a pas abouti." }, { status: 503 });

    const result = await resend.emails.send({
      from: 'IAPME Suisse <noreply@iapmesuisse.ch>',
      to: process.env.LEADS_EMAIL_TO || 'contact@vocalis.pro',
      replyTo: email,
      subject: `Nouveau contact de ${name}${company ? ` (${company})` : ''}`,
      html: `
        <h2>Nouveau message via iapmesuisse.ch</h2>
        <p><strong>Nom :</strong> ${safeName}</p>
        <p><strong>Email :</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
        <p><strong>Téléphone :</strong> ${escapeHtml(phone)}</p>
        ${company ? `<p><strong>Entreprise :</strong> ${escapeHtml(company)}</p>` : ''}
        ${website ? `<p><strong>Site web :</strong> ${escapeHtml(website)}</p>` : ''}
        <p><strong>Message :</strong></p>
        <blockquote style="border-left:3px solid #1B2A4A;padding-left:12px;color:#444;">${escapeHtml(message).replace(/\n/g, '<br>')}</blockquote>
        <hr>
        <small>Envoyé depuis iapmesuisse.ch le ${new Date().toLocaleString('fr-CH', { timeZone: 'Europe/Zurich' })}</small>
      `,
    });
    if (result.error || !result.data?.id) return NextResponse.json({ error: "L’envoi n’a pas abouti." }, { status: 502 });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
