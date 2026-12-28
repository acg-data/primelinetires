import { z } from 'zod';
import { adQuoteSchema, landingQuoteSchema } from '../shared/landing-quote';
import { isValidRoute } from '../shared/valid-routes';

const field = z.string().trim().min(1).max(200);
const optional = z.string().trim().max(300).optional();
const email = z.string().trim().email().max(254);
const phone = z.string().trim().max(30).regex(/^[+\d\s().-]+$/)
  .refine(v => v.replace(/\D/g, '').length >= 10);
const base = z.object({ name: field, phone, email });
const forms = new Map<string, z.ZodType>([
  ['ad-quote', adQuoteSchema],
  ['landing-quote', landingQuoteSchema.extend({phone})],
  ['contact', base.extend({ company: optional, fleetSize: optional, message: z.string().trim().min(10).max(5000) })],
  ['quote', base.extend({ tireType: field, company: field, email: email.or(z.literal('')).optional(),
    additionalInfo: z.string().trim().max(5000).optional() })],
  ['career', base.extend({ address: optional, city: optional, state: optional, zipCode: optional,
    howHeard: optional, dateOfApplication: optional, startDate: optional })]
]);
const campaignFields = new Set(['landing','page','utm_source','utm_medium','utm_campaign','utm_term',
  'utm_content','utm_id','fbclid','gclid','gbraid','wbraid','msclkid']);

function reply(status: number, result: object = {}) {
  return Response.json({ success: status === 201, ...result }, {
    status, headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }
  });
}

async function notify(env: Env & { RESEND_API_KEY: string }, id: string, form: string, details: Record<string,string>) {
  const to=['justin@aryocg.com','sales@primelinetiresinc.com','jeissler7@gmail.com'];
  if(form==='landing-quote' || form==='ad-quote') to.push('vivian@aryocg.com','sdas@aryocg.com');
  const body=JSON.stringify({
    from:'Prime Line Tires <primelinetires@automator.aryocg.com>',to,
    ...(details.email ? {reply_to:details.email}:{}),
    subject:'Prime Line Tires | '+form.replace('-',' '),
    text:Object.entries(details).filter(([,v])=>v).map(([k,v])=>k+': '+v).join('\n')+'\n\nReference '+id
  });
  let status='failed';
  for(let attempt=0;attempt<3;attempt++){
    try {
      const res=await fetch('https://api.resend.com/emails',{
        method:'POST',redirect:'error',signal:AbortSignal.timeout(6000),
        headers:{Authorization:'Bearer '+env.RESEND_API_KEY,'Content-Type':'application/json','Idempotency-Key':'lead/'+id},body
      });
      if(res.ok && (await res.json<{id?:string}>()).id){status='accepted';break}
      if(res.status<500 && res.status!==429) break;
    }catch{}
    if(attempt<2) await new Promise(resolve=>setTimeout(resolve,1000*(attempt+1)));
  }
  if(status==='failed') console.error('Form notification failed',id);
  await env.DB.prepare('UPDATE submissions SET notification = ? WHERE id = ?').bind(status,id).run();
}

async function submit(request: Request, url: URL, env: Env & { RESEND_API_KEY?: string }, ctx: ExecutionContext) {
  const form = url.pathname.slice(5);
  const schema = forms.get(form);
  if (!schema) return reply(404);
  if (request.method !== 'POST') return reply(405);
  if (request.headers.get('Origin') !== url.origin) return reply(403);
  if (request.headers.get('Content-Type')?.split(';')[0].trim() !== 'application/json') return reply(415);
  const length = Number(request.headers.get('Content-Length'));
  if (!length || length > 32768) return reply(413);
  const { success } = await env.FORMS.limit({ key: request.headers.get('CF-Connecting-IP') || 'local' });
  if (!success) return reply(429);
  const body = await request.json<Record<string, unknown>>().catch(() => null);
  if (form === 'landing-quote' && typeof body?.fleetSize === 'string') {
    body.fleetSize = body.fleetSize.replace(/^(1|3|11)-/, '$1–');
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) return reply(400);
  const details = parsed.data;
  const campaign = Object.fromEntries(Object.entries(body?.attribution || {})
    .filter(([key, value]) => campaignFields.has(key) && typeof value === 'string' && value.length <= 512));
  const qualified = form === 'landing-quote' && ['11–25 trucks','25+ trucks'].includes(details.fleetSize);
  const id = crypto.randomUUID();
  await env.DB.prepare('INSERT INTO submissions (id,form,details,attribution,qualified) VALUES (?,?,?,?,?)')
    .bind(id, form, JSON.stringify(details), JSON.stringify(campaign), Number(qualified)).run();
  if (env.RESEND_API_KEY) {
    ctx.waitUntil(notify(env as Env & { RESEND_API_KEY:string }, id, form, details));
  }
  return reply(201, { id });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/api/')) {
      // Version aliases must not write to the live database or notify sales.
      if (url.hostname.endsWith('.workers.dev') && url.hostname !== 'primelinetires.justin-b75.workers.dev') return reply(403);
      try { return await submit(request, url, env, ctx); }
      catch { return reply(503); }
    }
    if (!['GET','HEAD'].includes(request.method)) return new Response(null, { status: 405 });
    if (url.pathname === '/thank-you' || url.pathname === '/thank-you/') {
      url.pathname = '/thanks';
      return Response.redirect(url.href, 302);
    }
    if (['/brochure', '/quick-brochure', '/prime-line-tires-brochure.pdf',
      '/prime-line-tires-brochure-short.pdf', '/prime-line-tires-quick.pdf'].includes(url.pathname)) {
      const pdf = await env.ASSETS.fetch(new Request(new URL('/prime-line-tires-quick.pdf', url), request));
      const response = new Response(pdf.body, pdf);
      response.headers.set('Content-Disposition','inline; filename="Prime-Line-Tires.pdf"');
      return response;
    }
    if (!isValidRoute(url.pathname.replace(/\/$/, '') || '/')) return new Response('Not found', {status: 404});
    // Also serve the SPA to ad crawlers that omit Sec-Fetch-Mode.
    return env.ASSETS.fetch(new Request(new URL('/', url), request));
  }
} satisfies ExportedHandler<Env>;
