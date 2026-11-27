const {chromium}=require('/home/zulfikar/.npm/_npx/e41f203b7505f1fb/node_modules/playwright');
const fs=require('fs'),path=require('path'),assert=require('node:assert/strict'),crypto=require('crypto');
const base=process.env.QA_BASE||'http://127.0.0.1:3100',out=path.resolve('qa/portfolio-fixes');fs.mkdirSync(out,{recursive:true});
const result={base,started:new Date().toISOString(),checks:[],routes:[],errors:[]};
function check(name,value,evidence){result.checks.push({name,pass:!!value,evidence});}
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{
 for(const width of [1920,1233,390])for(const locale of ['en','id']){
 const context=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce'});
 await context.addInitScript(l=>{localStorage.setItem('locale',l)},locale);
 const page=await context.newPage();page.on('pageerror',e=>result.errors.push(e.message));
 await page.goto(base,{waitUntil:'networkidle',timeout:120000});await page.waitForFunction(l=>document.documentElement.lang===l,locale);
 const label=`${width}-${locale}`;
 const exp=await page.locator('#experience').innerText();
 const firstRole=await page.locator('#experience article').first().innerText();
 check(label+' current Wistara',firstRole.includes('PT Wistara Jaya Ananta')&&/Sep 2026/.test(firstRole)&&/Present|Sekarang/.test(firstRole),firstRole);
 check(label+' honest Wistara',!(/Python|JavaScript|MySQL/.test(firstRole)),firstRole);
 check(label+' ERPNext skills',(await page.locator('#skills').innerText()).includes('ERPNext'));
 const edu=await page.locator('#education').innerText();check(label+' education',/Universitas Bina Nusantara/.test(edu)&&/Bachelor of Computer Science/.test(edu)&&/2019/.test(edu)&&/2025/.test(edu)&&/3.01/.test(edu)&&!/Ilmu Komputer/.test(edu),edu);
 check(label+' phone text',(await page.locator('#contact').innerText()).includes('+62 813-8093-0824'));
 const hero=await page.locator('#home').innerText();check(label+' location',hero.includes('Jakarta Timur, Jakarta, Indonesia'));
 check(label+' availability',hero.includes(locale==='en'?'Available from 7 December 2026':'Tersedia mulai 7 Desember 2026'));
 check(label+' meta locale',(await page.locator('meta[name="description"]').getAttribute('content')).startsWith(locale==='en'?'Portfolio of':'Portofolio '));
 check(label+' unchanged title',await page.title()==='Zulfikar Airlangga Siswanto — Full Stack Developer Portfolio');
 check(label+' no obsolete stats',!(/4 Projects|4 Years of Studies|2 Years Experience/.test(await page.locator('body').innerText())));
 for(const id of ['projects','experience','skills','about','contact']){
 if(width===390){await page.getByRole('button',{name:locale==='en'?'Open menu':'Buka menu',exact:true}).click();}
 await page.locator((width===390?'#mobile-navigation':'header nav:not(#mobile-navigation)')+` a[href="#${id}"]`).click();
 await page.waitForTimeout(1800);
 const geom=await page.evaluate(id=>{const h=document.querySelector('header').getBoundingClientRect(),s=document.getElementById(id),head=s.querySelector('h2'),r=head.getBoundingClientRect();return {sectionTop:s.getBoundingClientRect().top,headingTop:r.top,headerBottom:h.bottom,headingBottom:r.bottom,viewport:innerHeight,overflow:document.documentElement.scrollWidth-innerWidth};},id);
 check(label+' anchor '+id,geom.headingTop>=geom.headerBottom&&geom.headingBottom<=geom.viewport,geom);
 if(width===390)check(label+' menu closed '+id,await page.locator('[aria-controls="mobile-navigation"]').getAttribute('aria-expanded')==='false');
 }
 const overflow=await page.evaluate(()=>({html:document.documentElement.scrollWidth-innerWidth,body:document.body.scrollWidth-innerWidth,offenders:[...document.querySelectorAll('h1,h2,h3,input,textarea,article')].filter(e=>{const r=e.getBoundingClientRect();return r.left<-.5||r.right>innerWidth+.5}).map(e=>e.textContent.slice(0,100))}));check(label+' no horizontal overflow',overflow.html<=0&&overflow.body<=0&&overflow.offenders.length===0,overflow);
 await page.locator('#contact-submit-button').click();check(label+' empty form validation',(await page.locator('form [role="alert"]').innerText()).includes(locale==='en'?'Please fill in all fields':'Mohon isi semua field'));
 if(width===390){
 await page.getByRole('button',{name:locale==='en'?'Open menu':'Buka menu',exact:true}).click();await page.keyboard.press('Escape');check(label+' menu Escape',await page.locator('[aria-controls="mobile-navigation"]').getAttribute('aria-expanded')==='false');
 await page.evaluate(()=>window.scrollTo(0,0));await page.screenshot({path:path.join(out,'mobile-'+locale+'.png'),fullPage:true});
 await page.getByRole('button',{name:locale==='en'?'Use light theme':'Gunakan tema terang',exact:true}).click();check(label+' light theme',await page.locator('html').getAttribute('data-theme')==='light');
 await page.locator('#education').screenshot({path:path.join(out,'education-light-'+locale+'.png')});
 }
 await context.close();
 }
 const context=await browser.newContext({viewport:{width:1233,height:900}}),page=await context.newPage();
 await page.goto(base+'/projects',{waitUntil:'networkidle'});
 const links=await page.locator('a[href^="/projects/"]').evaluateAll(as=>[...new Set(as.map(a=>a.getAttribute('href').split('?')[0]))]);check('exactly nine case studies',links.length===9,links);
 for(const route of links)for(const locale of ['en','id']){
 const r=await page.goto(base+route+'?lang='+locale,{waitUntil:'networkidle'});
 const record={route,locale,status:r.status(),h1:await page.locator('h1').innerText(),brokenImages:await page.locator('img').evaluateAll(imgs=>imgs.filter(i=>!i.complete||i.naturalWidth===0).map(i=>i.src)),live:await page.locator('a[href^="https://"]').evaluateAll(as=>as.map(a=>({text:a.textContent,href:a.href})))};
 result.routes.push(record);check(route+' '+locale+' loads',record.status===200&&record.brokenImages.length===0,record);
 if(route.includes('article-management')){
 check('AMS hidden '+locale,!record.live.some(a=>new URL(a.href).hostname==='sharing-vision-frontend-silk.vercel.app'));
 const img=page.locator('img').first();const info=await img.evaluate(i=>({fit:getComputedStyle(i).objectFit,w:i.width,h:i.height,nw:i.naturalWidth,nh:i.naturalHeight}));check('AMS full screenshot '+locale,info.fit==='contain'||Math.abs(info.w/info.h-info.nw/info.nh)<.02,info);
 if(locale==='en')await page.screenshot({path:path.join(out,'ams-case-study.png'),fullPage:true});
 }
 if(route.includes('mini-erp'))check('ERP truthful label '+locale,record.live.some(a=>a.href.includes('mini-erp-invoicing.vercel.app')&&/demo account|akun demo/.test(a.text)));
 // Every local navigation target on each case study must resolve.
 for(const href of await page.locator('a[href^="/"]').evaluateAll(as=>[...new Set(as.map(a=>a.getAttribute('href')))])){
 const r=await context.request.get(base+href);check(route+' internal '+href,r.status()===200,r.status());
 }
 }
 const cv=await context.request.get(base+'/Zulfikar%20Airlangga%20Siswanto-resume.pdf');const body=await cv.body(),digest=crypto.createHash('sha256').update(body).digest('hex');check('CV unchanged download',cv.status()===200&&cv.headers()['content-type'].includes('pdf')&&digest==='d70841436c74ced3f9fb3fe9d2ccd19318c8a9e57caca4ef31d11d430b37fa3a',{status:cv.status(),sha256:digest});
 await context.close();check('no browser exceptions',result.errors.length===0,result.errors);
 }finally{await browser.close();result.finished=new Date().toISOString();fs.writeFileSync(path.join(out,'verification.json'),JSON.stringify(result,null,2));}
 const failures=result.checks.filter(c=>!c.pass);console.log(JSON.stringify({checks:result.checks.length,passed:result.checks.length-failures.length,failed:failures,routes:result.routes.length},null,2));if(failures.length)process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1});
