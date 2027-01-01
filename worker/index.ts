/**
 * Cloudflare Worker for causewaysoft.com.
 *
 * The site itself is static (Astro build in ./dist, served by the ASSETS
 * binding). This Worker only adds POST /api/enquiry, which takes the site's
 * enquiry forms and emails them to the studio through Resend
 * (https://resend.com). Same approach as causewayrenovations.co.uk.
 *
 * Configuration (see wrangler.jsonc):
 *   RESEND_API_KEY  secret:  npx wrangler secret put RESEND_API_KEY
 *   ENQUIRY_TO      var:     where enquiries go
 *   ENQUIRY_FROM    var:     sender; its domain must be verified in Resend
 */

interface Env {
  ASSETS: { fetch: (request: Request) => Promise<Response> };
  RESEND_API_KEY?: string;
  ENQUIRY_TO: string;
  ENQUIRY_FROM: string;
}

// Optional fields, in the order they appear in the email. Sent by the project
// wizard and the accountants form; the general contact form has none of them.
const OPTIONAL_FIELDS = [
  ['enquiry_type', 'Enquiry type'],
  ['company', 'Company / organisation'],
  ['project_type', 'Looking to build'],
  ['budget', 'Approximate budget'],
  ['start', 'Looking to start'],
  ['has_existing', 'Existing website or app'],
  ['existing_url', 'Existing URL'],
] as const;

const MAX_FIELD = 200;
const MAX_MESSAGE = 5000;
const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;

const json = (status: number, body: { status: 'success' | 'error'; message: string }) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });

/** Single-line text: trimmed, control characters and newlines removed, length capped. */
const clean = (value: unknown, max = MAX_FIELD) =>
  typeof value === 'string'
    ? value
        // eslint-disable-next-line no-control-regex
        .replace(/[\u0000-\u001f\u007f]+/g, ' ')
        .trim()
        .slice(0, max)
    : '';

/** Multi-line text: keeps newlines, drops other control characters. */
const cleanMultiline = (value: unknown, max = MAX_MESSAGE) =>
  typeof value === 'string'
    ? value
        .replace(/\r\n?/g, '\n')
        // eslint-disable-next-line no-control-regex
        .replace(/[\u0000-\u0009\u000b-\u001f\u007f]+/g, ' ')
        .trim()
        .slice(0, max)
    : '';

async function handleEnquiry(request: Request, env: Env): Promise<Response> {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json(400, { status: 'error', message: 'Could not read the form.' });
  }

  // Spam trap: the hidden "website" field is only ever filled in by bots.
  // Pretend it worked so they don't retry.
  if (clean(form.get('website'))) {
    return json(200, { status: 'success', message: 'Your message has been sent.' });
  }

  const name = clean(form.get('name'));
  const email = clean(form.get('email'));
  const message = cleanMultiline(form.get('message'));
  const subject = clean(form.get('subject')) || 'Contact form';

  if (!name || !email || !message) {
    return json(400, { status: 'error', message: 'Please fill in all required fields.' });
  }
  if (!EMAIL_RE.test(email)) {
    return json(400, { status: 'error', message: 'Invalid email address.' });
  }

  if (!env.RESEND_API_KEY) {
    console.error('Enquiry not sent: RESEND_API_KEY secret is not set.');
    return json(500, { status: 'error', message: 'Failed to send message.' });
  }

  const lines = [
    `From: ${name}`,
    `Email: ${email}`,
    ...OPTIONAL_FIELDS.map(([field, label]) => [label, clean(form.get(field))] as const)
      .filter(([, value]) => value)
      .map(([label, value]) => `${label}: ${value}`),
  ];

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: env.ENQUIRY_FROM,
      to: [env.ENQUIRY_TO],
      reply_to: email,
      subject,
      text: `${lines.join('\n')}\n\nMessage:\n${message}\n`,
    }),
  });

  if (!res.ok) {
    console.error(`Resend rejected the enquiry: HTTP ${res.status} ${await res.text()}`);
    return json(502, { status: 'error', message: 'Failed to send message.' });
  }

  return json(200, { status: 'success', message: 'Your message has been sent.' });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/enquiry') {
      if (request.method !== 'POST') {
        return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST' } });
      }
      try {
        return await handleEnquiry(request, env);
      } catch (err) {
        console.error('Enquiry handler failed:', err);
        return json(500, { status: 'error', message: 'Failed to send message.' });
      }
    }

    return env.ASSETS.fetch(request);
  },
};
