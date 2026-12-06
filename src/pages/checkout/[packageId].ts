import type { APIRoute } from 'astro';
import { POST as createCheckoutSession } from '../api/create-checkout-session';
import { resolveCurrency } from '../../lib/currency';

// Shareable "buy now" links, e.g. https://thyme4sleep.com/checkout/standard-1
// Each visit creates a fresh Stripe Checkout session (Stripe's own checkout URLs expire after
// 24 hours, so they can't be shared) and redirects straight to it. Pricing, currency, metadata,
// thank-you page and the Brevo webhook all work exactly as for the buttons on the site.
//   ?currency=gbp   force a currency (otherwise the visitor's remembered choice or country)
//   ?addon=support-1w   add extra support weeks (Standard and Specialized only)
export const prerender = false;

// Link previews (WhatsApp, iMessage, Facebook, Slack…) fetch the URL too; give them a simple
// page instead of opening a checkout session for nobody.
const PREVIEW_BOT = /facebookexternalhit|facebot|whatsapp|twitterbot|slackbot|telegrambot|discordbot|linkedinbot|skypeuripreview|googlebot|bingbot|applebot|pinterest|embedly|preview/i;

const NAMES: Record<string, string> = {
  'starter-1': 'the Starter Sleep Package', 'starter-2': 'the Starter Sleep Package (multiples)',
  'standard-1': 'the Standard Sleep Package', 'standard-2': 'the Standard Sleep Package (multiples)',
  'specialized-1': 'Specialized Sleep Support', 'specialized-2': 'Specialized Sleep Support (multiples)',
  troubleshooting: 'a 60-minute troubleshooting call', 'reset-to-rest': 'From Reset to Rest',
  'calm-nights': 'the Calm Nights Method', 'calm-nights-bundle': 'Calm Nights + From Reset to Rest',
};

const page = (title: string, body: string, status = 200) =>
  new Response(`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><meta property="og:title" content="${title}"><meta property="og:site_name" content="Thyme4Sleep"><meta name="robots" content="noindex"></head>
<body style="font-family:Georgia,serif;background:#F3EAE3;color:#3F3B38;text-align:center;padding:60px 20px;"><h1 style="font-weight:400;">${title}</h1><p>${body}</p></body></html>`,
    { status, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });

export const GET: APIRoute = async (ctx) => {
  const { params, url, request } = ctx;
  const packageId = String(params.packageId || '');
  const name = NAMES[packageId];
  if (!name) return page('Link not found', 'Please check the link, or visit <a href="/pricing">thyme4sleep.com/pricing</a>.', 404);

  if (PREVIEW_BOT.test(request.headers.get('user-agent') || '')) {
    return page(`Book ${name} | Thyme4Sleep`, 'Secure checkout with Stripe.');
  }

  const { currency } = resolveCurrency(ctx as any);
  const addOnId = url.searchParams.get('addon') || undefined;
  const res = await createCheckoutSession({
    ...ctx,
    request: new Request(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ packageId, currency, addOnId }) }),
  } as any);
  const data = (await res.json().catch(() => ({}))) as { url?: string; error?: string };
  if (res.ok && data.url) return Response.redirect(data.url, 303);

  console.error('[checkout link]', packageId, data.error);
  return page('Something went wrong', 'We couldn’t open the secure checkout just now. Please try again in a moment, or email <a href="mailto:georgia@thyme4sleep.com">georgia@thyme4sleep.com</a>.', 502);
};
