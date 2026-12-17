// Git preview only. No access to production email or lead storage.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/api/') || !['GET','HEAD'].includes(request.method)) {
      return Response.json({success:false,error:'Forms are disabled on this preview.'},{status:503});
    }
    const response = await env.ASSETS.fetch(request);
    if (!response.headers.get('content-type')?.includes('text/html')) return response;
    return new HTMLRewriter()
      .on('body',{element(el) {
        el.prepend('<div role="status" style="position:fixed;bottom:0;left:0;right:0;z-index:2147483647;background:#14243a;color:white;padding:6px;text-align:center;font:14px system-ui">Preview only · Form submissions disabled</div>',{html:true});
      }})
      .on('head',{element(el) {
        el.append('<script>document.addEventListener("submit",function(e){e.preventDefault();e.stopImmediatePropagation();alert("Form submissions are disabled on this preview.")},true)</script>',{html:true});
      }}).transform(response);
  }
};
