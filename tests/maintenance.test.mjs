import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync,existsSync,statSync} from 'node:fs';
import {validateAssessment,assessmentUrl,assessmentMessage} from '../src/maintenance/enquiry.mjs';
import {pages,pageGraph} from '../src/maintenance/seo.mjs';
import {services,industries,caseStudies,approvedCases,faqs,verifiedProof,approvedProof} from '../src/maintenance/content.mjs';
const valid={company:'Nairobi School',person:'Amina',phone:'+254 700 123 456',email:'',equipment:'Laptops',fleet:'21–50 devices',location:'Nairobi',needs:'Repeated startup faults in our computer lab.'};
const load=path=>readFileSync(`dist${path}index.html`,'utf8');
const esc=s=>s.replace(/&/g,'&amp;').replace(/'/g,'&#x27;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
test('assessment requires a company, contact, location, equipment, fleet and meaningful needs',()=>{
 const {errors}=validateAssessment({});for(const key of ['company','person','phone','equipment','fleet','location','needs'])assert.ok(errors[key],key);
 assert.ok(validateAssessment({...valid,needs:'  '}).errors.needs);
 assert.ok(validateAssessment({...valid,company:'x'.repeat(151)}).errors.company);
 assert.ok(validateAssessment({...valid,needs:'x'.repeat(2001)}).errors.needs);
});
test('either phone or email is sufficient, while provided contact details must be valid',()=>{
 assert.deepEqual(validateAssessment(valid).errors,{});
 assert.deepEqual(validateAssessment({...valid,phone:'',email:'ict@example.org'}).errors,{});
 assert.ok(validateAssessment({...valid,phone:'',email:''}).errors.phone);
 assert.ok(validateAssessment({...valid,email:'not-an-email'}).errors.email);
 assert.ok(validateAssessment({...valid,phone:'123'}).errors.phone);
 assert.ok(validateAssessment({...valid,phone:'-------'}).errors.phone);
 assert.ok(validateAssessment({...valid,fleet:'999999 guaranteed',equipment:'unsupported'}).errors.fleet);
});
test('WhatsApp messages encode complete Unicode content and use only the verified recipient',()=>{
 const data={...valid,company:'School & Training + Ltd',needs:'Faults: power & fan\nPlease assess <script> text. Café ✓'};
 const url=new URL(assessmentUrl(data));assert.equal(url.hostname,'wa.me');assert.equal(url.pathname,'/254114488930');assert.equal(url.searchParams.get('text'),assessmentMessage(data));
 for(const value of Object.values(data).filter(Boolean))assert.ok(url.searchParams.get('text').includes(value),value);
 assert.throws(()=>assessmentUrl({...valid,company:''}));
});
test('unapproved or unverified case studies cannot pass the publication gate',()=>{
 assert.equal(approvedCases().length,0);
 for(const flags of [{approved:true},{approved:true,evidenceVerified:true},{approved:true,evidenceVerified:true,clientPermission:true}]){
  caseStudies.push({...Object.fromEntries(['slug','title','sector','problem','findings','solution','repairCost','replacementCost','costBasis','outcome','evidenceNote'].map(k=>[k,'Test fixture, not published'])),...flags});assert.equal(approvedCases().length,flags.clientPermission?1:0);caseStudies.pop();
 }
 verifiedProof.qualifications.push({title:'Test fixture',approved:false,evidenceVerified:false});assert.equal(approvedProof().qualifications.length,0);verifiedProof.qualifications.pop();
});
test('all new pages are prerendered with one heading and equipment-only positioning',()=>{
 assert.equal(Object.keys(pages).length,15);
 for(const path of Object.keys(pages)){
  const html=load(path);assert.equal((html.match(/<h1[ >]/g)||[]).length,1,path);assert.match(html,/data-fanisi-styles/);assert.match(html,/id="mobile-navigation"/);
  assert.doesNotMatch(html,/Fanisi Digital|Acura IT|Manhattan|20,000\+|Coffee-Break Speed/,path);
  assert.doesNotMatch(html,/website development|WhatsApp automation|CRM solutions|Coach Lincolyn|growth consultation|business-planning|data-demo|ClearOps/i,path);
  assert.doesNotMatch(html,/aggregateRating|ISO certified|24\/7|years of experience|guaranteed response/i,path);
 }
 const home=load('/');assert.match(home,/Keep Your Business IT <span>Running\./);assert.match(home,/Request an Equipment Assessment/);
 for(const s of services)assert.ok(load('/services/').includes(esc(s.fullName)),s.name);
 for(const i of industries)assert.ok(load('/industries/').includes(`id="${i.slug}"`));
});
test('all internal links resolve to existing new pages and section anchors',()=>{
 for(const path of Object.keys(pages))for(const [,href]of load(path).matchAll(/<a\b[^>]*href="([^"]*)"/g)){
  if(!href.startsWith('/')&&!href.startsWith('#'))continue;
  const [target,fragment]=href.split('#');const route=(target||path).split('?')[0];assert.ok(pages[route],`${path}: ${href}`);
  if(fragment)assert.ok(load(route).includes(`id="${fragment}"`),`${path}: ${href}`);
 }
});
test('form is honest about delivery and protects the no-script path',()=>{
 const html=load('/contact/');for(const field of ['company','person','phone','email','equipment','fleet','location','needs'])assert.ok(html.includes(`name="${field}"`),field);
 assert.match(html,/<button[^>]*data-prepare[^>]*disabled/);assert.match(html,/<noscript>/);assert.match(html,/This website has not sent your details/);assert.match(html,/data-whatsapp-ready/);
 const client=readFileSync('src/maintenance/client.ts','utf8');assert.match(client,/preview.textContent=/);assert.doesNotMatch(client,/localStorage|sessionStorage|fetch\(|innerHTML|window.open/);
});
test('metadata, FAQ markup and sitemap reflect the new services without fabricated proof',()=>{
 const titles=new Set();for(const [path,page]of Object.entries(pages)){
  const html=load(path);titles.add(page.title);assert.ok(html.includes(`<title>${esc(page.title)}</title>`));assert.ok(html.includes(`rel="canonical" href="https://fanisidigital.co.ke${path}"`));
  const graph=pageGraph(path)['@graph'];const org=graph.find(x=>x['@type']==='Organization');assert.equal(org.name,'Fanisi IT');assert.equal(org.telephone,'+254114488930');assert.ok(!org.aggregateRating&&!org.award&&!org.foundingDate);
  if(path==='/'||path==='/services/')assert.equal(graph.filter(x=>x['@type']==='Service').length,6);
  if(path==='/services/'||path==='/about/')for(const faq of faqs){assert.ok(html.includes(esc(faq.question)));assert.ok(html.includes(esc(faq.answer)));}
 }
 assert.equal(titles.size,15);assert.match(load('/case-studies/'),/noindex, nofollow/);assert.doesNotMatch(load('/'),/class="case-grid"|Lincolyn|testimonial|certification/i);
 const sitemap=readFileSync('dist/sitemap.xml','utf8');assert.equal((sitemap.match(/<loc>/g)||[]).length,14);assert.doesNotMatch(sitemap,/case-studies|solutions|our-work/);
 assert.doesNotMatch(readFileSync('dist/llms.txt','utf8'),/website development|WhatsApp automation|CRM solutions/i);
});
test('Nairobi pages answer distinct needs and their FAQ schema matches visible content',()=>{
 for(const [path,page]of Object.entries(pages)){
  const html=load(path);const body=html.replace(/<script[^>]*>[\s\S]*?<\/script>/g,'');
  const graph=JSON.parse(html.match(/type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/)[1])['@graph'];
  for(const item of graph.find(x=>x['@type']==='FAQPage')?.mainEntity||[]){assert.ok(body.includes(esc(item.name)),path+item.name);assert.ok(body.includes(esc(item.acceptedAnswer.text)),path+item.name);}
  const org=graph.find(x=>x['@type']==='Organization');assert.equal(org.areaServed.name,'Nairobi');assert.ok(!org.geo&&!org.address.streetAddress&&!org.openingHours&&!org.review&&!org.priceRange);
  if(path.includes('nairobi')){assert.match(page.title,/Nairobi/);assert.ok(body.includes('Nairobi'));assert.ok(body.includes('Request an Equipment Assessment'));}
 }
 assert.match(load('/services/laptop-desktop-repair-nairobi/'),/How much does laptop repair cost in Nairobi/);
 assert.match(load('/services/computer-upgrades-nairobi/'),/SSD or RAM upgrade/);
 assert.match(load('/industries/school-computer-lab-maintenance-nairobi/'),/term dates/);
 assert.match(load('/guides/computer-maintenance-nairobi/'),/Repair, upgrade or replace/);
});
test('assets load locally, legacy content is absent from deployment, and JS stays small',()=>{
 for(const path of Object.keys(pages))for(const [,src]of load(path).matchAll(/(?:src|href)="(\/(?:assets|fonts)\/[^"]+)"/g))assert.ok(existsSync('dist'+src),src);
 const assets=readdirSync('dist/assets');assert.ok(!assets.some(n=>/business-planning|coach-lincolyn|clearops/.test(n)));
 const bytes=assets.filter(n=>n.endsWith('.js')).reduce((n,file)=>n+statSync('dist/assets/'+file).size,0);assert.ok(bytes<12000,`${bytes} JS bytes`);
 for(const old of ['/solutions/','/our-work/','/guides/'])assert.match(load(old),/http-equiv="refresh"/);
});
