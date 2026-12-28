// Run using Playwright with a dev server on port 8799. Production mode never posts.
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const local = !process.argv[2];
const base = process.argv[2] || 'http://127.0.0.1:8799';
const mock = local && process.env.ISOLATED ? await import('./isolated.mjs') : null;
const browser = await chromium.launch({headless: true});
try {
  for (const [width, fleet, expected] of [[390, '11–25 trucks', 1], [1440, '3–10 trucks', 0]]) {
    const page = await browser.newPage({viewport:{width,height:900}});
    page.setDefaultTimeout(8000);
    const errors = [];
    page.on('pageerror', err=>errors.push(err.message));
    page.on('response', res=>{if(res.url().startsWith(base) && res.status()>=400) errors.push(res.url() + ' ' + res.status())});
    await page.route('**/*', route => {
      const req = route.request();
      if (!req.url().startsWith(base+'/') || (!local && req.method() !== 'GET')) return route.abort();
      return mock ? mock.intercept(route) : route.continue();
    });
    await page.goto(base+'/landing?utm_source=cloudflare-smoke&fbclid=synthetic-id');
    const field = key=>page.locator('[data-testid="landing-'+key+'"]:visible').first();
    await field('input-name').waitFor();
    console.log(width,await page.title(),await page.locator('h1').first().innerText());
    await page.waitForTimeout(1100);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
    assert.ok(await page.locator('a[href="tel:3233425080"]').count());
    await page.screenshot({path:'dist/smoke-'+width+'.png'});

    const events = ()=>page.evaluate(()=>window.fbq?.queue || []);
    assert.equal((await events()).filter(q=>q[2]==='PageView').length,1);
    if (local) {
      for (const [key,value] of Object.entries({name:'Test Only',phone:'2135550100',email:'smoke@example.com',tireSize:'11R22.5'}))
        await field('input-'+key).fill(value);
      for (const [key,value] of Object.entries({buyerType:'Trucking Company',fleetSize:fleet,tireType:'Steer Tires',timeframe:'ASAP'})){
        await field('input-'+key).click();
        await page.getByRole('option',{name:value,exact:true}).click();
      }
      await field('checkbox-terms').click();
      const post = page.waitForResponse(res=>res.url().endsWith('/api/landing-quote'));
      await field('button-submit-quote').click();
      const res = await post;
      assert.equal(res.status(),201);
      assert.equal(res.request().postDataJSON().attribution.fbclid,'synthetic-id');
      await page.waitForURL('**/thanks');
      const conversions = ()=>page.evaluate(()=>window.dataLayer.filter(e=>e[1]==='conversion').length);
      await page.waitForFunction(()=>window.dataLayer.some(e=>e[1]==='conversion'));
      assert.equal(await conversions(),1);
      assert.equal((await events()).filter(q=>q[2]==='Lead').length,expected);
      await page.reload();
      await page.locator('h1').first().waitFor();
      assert.equal(await conversions(),0);
    }
    assert.deepEqual(errors,[]);
    await page.goto(base+'/save30?utm_source=tv&gclid=sample&fbclid=ad-test');
    const ad = key=>page.getByTestId('ad-input-'+key);
    await ad('name').waitFor();
    assert.ok(await page.locator('a[href="tel:3233425080"]').count() >= 3);
    assert.equal(await page.locator('script[data-sdk-name="uapx"]').count(),1);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
    if (local) {
      const count = ()=>page.evaluate(()=>window.dataLayer.filter(e=>e[1]==='conversion').length);
      const send = page.getByTestId('ad-button-submit');
      await send.click();
      assert.equal(await count(),0);
      for(const [key,val] of Object.entries({name:'Test Only',phone:'2135550100',tireSize:'11R22.5'})) await ad(key).fill(val);
      const post=page.waitForResponse(r=>r.url().endsWith('/api/ad-quote'));
      await send.click();
      const result=await post;
      assert.equal(result.status(),201);
      assert.equal(result.request().postDataJSON().attribution.gclid,'sample');
      await page.waitForURL('**/thanks');
      assert.equal(await count(),1);
      await page.reload();
      await page.locator('h1').first().waitFor();
      assert.equal(await count(),0);
    }
    assert.deepEqual(errors,[]);
    await page.close();
  }
  if (local) {
    const client = await browser.newContext();
    const post = (url,{headers,data}) => {
      if(!mock)return client.request.post(url,{headers,data});
      const body=JSON.stringify(data);
      return mock.dispatch(url,{method:'POST',body,headers:{...headers,'content-type':'application/json','content-length':String(Buffer.byteLength(body))}});
    };
    const status = r=>mock?r.status:r.status();
    const data = {name:'Test',email:'qa@example.com',phone:'2135550111'};
    for (const [endpoint,extra] of Object.entries({quote:{company:'Test',tireType:'unsure'},career:{},contact:{message:'Test only, no reply.'}})){
      const res = await post(base+'/api/'+endpoint,{headers:{origin:base},data:{...data,...extra}});
      assert.equal(status(res),201);
    }
    assert.equal(status(await (mock?mock.dispatch(base+'/api/contact'):client.request.get(base+'/api/contact'))),405);
    assert.equal(status(await post(base+'/api/quote',{headers:{origin:base},data:{}})),400);
    assert.equal(status(await post(base+'/api/quote',{headers:{origin:'https://example.com'},data})),403);
  }
  if(mock)await mock.verify();
  console.log('All checks passed',base);
} finally {await browser.close()}
