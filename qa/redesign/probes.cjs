const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const fs=require('fs');
(async()=>{const b=await chromium.launch({headless:true});const output={};try{
const c=await b.newContext({viewport:{width:390,height:844}}),p=await c.newPage();let calls=[];
await p.route('**/api/contact',async route=>{calls.push(route.request().postDataJSON());await route.fulfill({status:calls.length===1?500:200,contentType:'application/json',body:calls.length===1?'{}':'{"success":true}'});});
await p.goto('http://127.0.0.1:3100/',{waitUntil:'load'});
await p.locator('#contact-name').fill('Portfolio local regression');await p.locator('#contact-email').fill('qa@example.com');await p.locator('#contact-subject').fill('Intercepted browser regression');await p.locator('#contact-message').fill('This request is intercepted; no email is sent.');
await p.locator('#contact-submit-button').click();await p.waitForFunction(()=>document.getElementById('contact-feedback').textContent.includes('Sorry'));
output.interceptedFailure={feedback:await p.locator('#contact-feedback').innerText(),inputRetained:await p.locator('#contact-message').inputValue()!==''};
await p.locator('#contact-submit-button').click();await p.waitForFunction(()=>document.getElementById('contact-feedback').textContent.includes('Thank you'));
output.interceptedSuccess={feedback:await p.locator('#contact-feedback').innerText(),inputCleared:await p.locator('#contact-message').inputValue()==='',calls:calls.length,payloadValid:calls.every(x=>x.locale==='en'&&x.website===''&&x.subject==='Intercepted browser regression')};
await c.close();
output.publicDemos=[];
for(const url of ['https://mini-erp-invoicing.vercel.app','https://sharing-vision-frontend-silk.vercel.app/']){
 const c=await b.newContext(),p=await c.newPage(),start=Date.now();try{
 const res=await p.goto(url,{waitUntil:'domcontentloaded',timeout:45000});
 if(url.includes('mini-erp')){await p.waitForURL('**/login',{timeout:20000});await p.locator('input[type="password"]').waitFor();output.publicDemos.push({url,finalUrl:p.url(),status:res.status(),demoPrefilled:await p.locator('input[type="email"]').inputValue()!==''&&await p.locator('input[type="password"]').inputValue()!=='',elapsedMs:Date.now()-start,scope:'Login landing only; no login submitted'});}
 else{await p.waitForTimeout(18000);const body=await p.locator('body').innerText();output.publicDemos.push({url,finalUrl:p.url(),status:res.status(),elapsedMs:Date.now()-start,empty:body.includes('No publish posts'),apiFailure:body.includes('Unable to load posts'),loading:body.includes('Loading posts'),scope:'Read-only; no seeding or writes'});}
 }catch(e){output.publicDemos.push({url,error:e.message});}finally{await c.close();}
}
const perf=await b.newContext({viewport:{width:390,height:844},isMobile:true,deviceScaleFactor:1});const page=await perf.newPage();await page.goto('http://127.0.0.1:3100/',{waitUntil:'networkidle'});output.localPerformance=await page.evaluate(()=>({paint:performance.getEntriesByType('paint').map(e=>({name:e.name,startTime:e.startTime})),transfers:performance.getEntriesByType('resource').map(e=>({name:e.name.split('/').pop(),bytes:e.transferSize,type:e.initiatorType})),heroVisible:document.querySelector('h1').getBoundingClientRect().height>0}));await perf.close();
}finally{await b.close();fs.writeFileSync('qa/redesign/probes.json',JSON.stringify(output,null,2));}console.log(JSON.stringify(output,null,2));if(!output.interceptedSuccess?.inputCleared||!output.interceptedFailure?.inputRetained)process.exitCode=1;})().catch(e=>{console.error(e);process.exitCode=1});
