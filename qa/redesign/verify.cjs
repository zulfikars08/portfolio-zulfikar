const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const base=process.env.QA_BASE||'http://127.0.0.1:3100',out=path.resolve('qa/redesign');fs.mkdirSync(out,{recursive:true});
const results={base,checks:[],pages:[],errors:[],started:new Date().toISOString()};
const check=(name,pass,evidence)=>results.checks.push({name,pass:!!pass,...(evidence===undefined?{}:{evidence})});
(async()=>{
 const b=await chromium.launch({headless:true});
 try{
 for(const width of [1920,1233,768,390])for(const locale of ['en','id']){
 const c=await b.newContext({viewport:{width,height:1000},reducedMotion:'reduce'}),p=await c.newPage();
 p.on('pageerror',e=>results.errors.push(e.message));
 const response=await p.goto(base+'/?lang='+locale,{waitUntil:'load',timeout:120000});await p.waitForFunction(l=>document.documentElement.lang===l,locale);
 const prefix=width+' '+locale,body=await p.locator('body').innerText();
 check(prefix+' load',response.status()===200);
 check(prefix+' title',await p.title()==='Zulfikar Airlangga Siswanto — Full Stack Developer Portfolio');
 check(prefix+' section order',JSON.stringify(await p.locator('main > section[id]').evaluateAll(xs=>xs.map(x=>x.id)))===JSON.stringify(['home','about','experience','skills','projects','education','contact']));
 check(prefix+' no theme toggle',await p.getByRole('button',{name:/theme|tema/i}).count()===0);
 check(prefix+' one metadata description',await p.locator('meta[name="description"]').count()===1);
 const meta=await p.locator('meta[name="description"]').getAttribute('content');check(prefix+' localized metadata',meta.includes(locale==='en'?'in Jakarta':'di Jakarta'),meta);
 check(prefix+' OG Bolt asset',(await p.locator('meta[property="og:image"]').getAttribute('content')).endsWith('/og-image.png'));
 check(prefix+' OG title',await p.locator('meta[property="og:title"]').getAttribute('content')==='Zulfikar Airlangga Siswanto — Full Stack Developer');
 check(prefix+' icon link',await p.locator('link[rel="icon"]').getAttribute('href')==='/favicon.ico');
 check(prefix+' Apple link',await p.locator('link[rel="apple-touch-icon"]').getAttribute('href')==='/apple-touch-icon.png');
 check(prefix+' location',body.includes('Jakarta Timur, Jakarta, Indonesia'));
 check(prefix+' phone',body.includes('+62 813-8093-0824'));
 check(prefix+' correct dial string',await p.locator('#contact-phone-link').getAttribute('href')==='tel:+6281380930824');
 const hero=await p.locator('#home').innerText();check(prefix+' date',hero.includes(locale==='en'?'Available from 7 December 2026':'Tersedia mulai 7 Desember 2026'));
 check(prefix+' hero visible',await p.locator('h1').isVisible());
 const photo=await p.locator('#home img').evaluate(i=>({url:i.currentSrc,complete:i.complete,w:i.naturalWidth}));check(prefix+' only supplied portrait',photo.url.includes('zulfikar.webp')&&photo.complete&&photo.w>0,photo);
 const wistara=await p.locator('#experience details').first().innerText();
 check(prefix+' current honest Wistara',wistara.includes('PT Wistara Jaya Ananta')&&wistara.includes('Full Stack Developer Staff')&&/Present|Sekarang/.test(wistara)&&!/Python|JavaScript|MySQL/.test(wistara),wistara);
 check(prefix+' ERPNext skills',(await p.locator('#skills').innerText()).includes('ERPNext'));
 const education=await p.locator('#education').innerText();check(prefix+' degree',education.includes('Bachelor of Computer Science')&&education.includes('Universitas Bina Nusantara')&&education.includes('3.01')&&education.includes('547')&&education.includes('2019')&&education.includes('2025')&&!education.includes('Ilmu Komputer'),education);
 check(prefix+' GPA progress',await p.locator('#education progress[max="4"][value="3.01"]').count()===1);
 check(prefix+' no certifications',!/(Certifications|Sertifikasi)/.test(await p.locator('h2').allTextContents()));
 const nav=width<=950?'#mobile-navigation':'.desktop-nav';
 for(const id of ['about','experience','skills','projects','education','contact']){
 if(width<=950)await p.locator('#menu-toggle').click();
 await p.locator(nav+' a[href="#'+id+'"]').click();await p.waitForTimeout(80);
 const g=await p.evaluate(id=>{const r=document.getElementById(id).querySelector('h2').getBoundingClientRect(),h=document.querySelector('header').getBoundingClientRect();return {top:r.top,bottom:r.bottom,header:h.bottom,viewport:innerHeight};},id);
 check(prefix+' anchor '+id,g.top>=g.header&&g.bottom<=g.viewport,g);
 if(width<=950)check(prefix+' menu closes '+id,await p.locator('#menu-toggle').getAttribute('aria-expanded')==='false');
 }
 const details=p.locator('#experience details').nth(1);await details.locator('summary').click();check(prefix+' expands Seven Smarts',await details.getAttribute('open')!==null);await details.locator('summary').click();check(prefix+' collapses Seven Smarts',await details.getAttribute('open')===null);
 const projectSection=p.locator('#projects');const before=await projectSection.locator('a[href^="/projects/"]').count();check(prefix+' nine case links',before===9,before);
 for(const filter of ['web','integration','all']){
 const btn=projectSection.locator('button.filter-button').nth(['all','web','integration'].indexOf(filter));await btn.click();check(prefix+' filter '+filter,await btn.getAttribute('aria-pressed')==='true');
 if(filter==='integration')check(prefix+' integration scope',(await projectSection.innerText()).includes('ERPNext'));
 }
 check(prefix+' Mini ERP CTA',await projectSection.locator('a[href="https://mini-erp-invoicing.vercel.app"]').count()===1);
 check(prefix+' AMS Live hidden',await p.locator('a[href^="https://sharing-vision-frontend-silk.vercel.app"]').count()===0);
 await p.locator('#contact-submit-button').click();check(prefix+' required validation',(await p.locator('#contact-feedback').innerText()).includes(locale==='en'?'Please fill in all fields':'Mohon isi semua field'));
 check(prefix+' required fields',await p.locator('form input[required],form textarea[required]').count()===4);
 const overflow=await p.evaluate(()=>({document:document.documentElement.scrollWidth-innerWidth,body:document.body.scrollWidth-innerWidth}));check(prefix+' no horizontal overflow',overflow.document===0&&overflow.body===0,overflow);
 if(width===390||width===1233){await p.evaluate(()=>scrollTo(0,0));await p.screenshot({path:path.join(out,'home-'+width+'-'+locale+'.png'),fullPage:true});}
 if(width===390){await p.locator('#menu-toggle').click();await p.keyboard.press('Escape');check(prefix+' Escape menu',await p.locator('#menu-toggle').getAttribute('aria-expanded')==='false');}
 const toggle=p.getByRole('button',{name:locale==='en'?'Ganti ke Bahasa Indonesia':'Switch to English',exact:true});await toggle.click();await p.waitForFunction(l=>document.documentElement.lang!==l,locale);check(prefix+' toggle works',await p.locator('meta[name="description"]').count()===1);
 const switched=locale==='en'?'id':'en',hash=new URL(p.url()).hash;check(prefix+' toggle URL',new URL(p.url()).searchParams.get('lang')===switched);
 await p.reload({waitUntil:'load'});await p.waitForFunction(l=>document.documentElement.lang===l,switched);check(prefix+' locale survives reload',await p.locator('html').getAttribute('lang')===switched&&new URL(p.url()).hash===hash);
 await c.close();
 }
 const c=await b.newContext({viewport:{width:1233,height:1000}}),p=await c.newPage();
 await p.goto(base+'/projects',{waitUntil:'load'});const links=await p.locator('a[href^="/projects/"]').evaluateAll(as=>[...new Set(as.map(a=>a.getAttribute('href').split('?')[0]))]);check('nine stable case routes',links.length===9,links);
 for(const route of links)for(const locale of ['en','id']){
 const res=await p.goto(base+route+'?lang='+locale,{waitUntil:'load'}),text=await p.locator('body').innerText();
 const broken=await p.locator('img').evaluateAll(xs=>xs.filter(i=>!i.complete||i.naturalWidth===0).map(i=>i.currentSrc));results.pages.push({route,locale,status:res.status(),broken});check(route+' '+locale+' loads',res.status()===200&&broken.length===0);
 check(route+' '+locale+' metadata',await p.locator('meta[name="description"]').count()===1);
 if(route.includes('article-management')){check('AMS detail hidden '+locale,await p.locator('a[href^="https://sharing-vision-frontend-silk.vercel.app"]').count()===0);const image=await p.locator('img').evaluate(i=>({fit:getComputedStyle(i).objectFit,w:i.width,h:i.height,nw:i.naturalWidth,nh:i.naturalHeight}));check('AMS full image '+locale,image.fit==='contain'||Math.abs(image.w/image.h-image.nw/image.nh)<.02,image);if(locale==='en')await p.screenshot({path:path.join(out,'ams-detail.png'),fullPage:true});}
 }
 for(const name of ['favicon.ico','favicon-192.png','favicon-512.png','apple-touch-icon.png','og-image.png','zulfikar.webp','Zulfikar Airlangga Siswanto-resume.pdf']){
 const res=await c.request.get(base+'/'+encodeURIComponent(name)),body=await res.body();const local=fs.readFileSync(path.join('public',name));check('asset '+name,res.status()===200&&body.equals(local),{status:res.status(),bytes:body.length,sha256:crypto.createHash('sha256').update(body).digest('hex')});
 }
 const zip=await c.request.get(base+'/favicon-bolt-z.zip');check('zip not deployed',zip.status()===404);
 await c.close();
 // Real initial content without JS: no loading gate or animation hiding hero.
 const nojs=await b.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}}),q=await nojs.newPage();await q.goto(base,{waitUntil:'load'});check('server-rendered hero without JS',await q.locator('h1').isVisible()&&(await q.locator('h1').innerText()).includes('Zulfikar'));await nojs.close();
 check('no browser exceptions',results.errors.length===0,results.errors);
 }finally{await b.close();results.finished=new Date().toISOString();fs.writeFileSync(path.join(out,process.env.QA_BASE?'domain-verification.json':'verification.json'),JSON.stringify(results,null,2));}
 const fail=results.checks.filter(c=>!c.pass);console.log(JSON.stringify({total:results.checks.length,passed:results.checks.length-fail.length,fail,pages:results.pages.length},null,2));if(fail.length)process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1});
