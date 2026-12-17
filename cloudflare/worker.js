// Reuse the existing Prime Line form service without exposing its database.
const forms = new Set(['/api/quote','/api/contact','/api/career','/api/landing-quote','/api/brochure']);
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/api/')) {
      if (!forms.has(url.pathname) || request.method !== 'POST') return new Response(null,{status:404});
      if (request.headers.get('Origin') !== url.origin) return new Response(null,{status:403});
      const result = await env.FORMS.fetch(request);
      if (!result.headers.get('content-type')?.includes('application/json')) {
        return Response.json({success:false,error:'Form service unavailable'},{status:502});
      }
      return result;
    }
    return env.ASSETS.fetch(request);
  }
};
