import {assessmentUrl,validateAssessment} from './enquiry.mjs';
import {recordEvent} from './analytics';
export function wireMaintenance(){
 const menu=document.querySelector<HTMLDialogElement>('#mobile-navigation');
 const trigger=document.querySelector<HTMLButtonElement>('[data-menu-open]');
 const close=()=>menu?.close();
 trigger?.addEventListener('click',()=>{menu?.showModal();trigger.setAttribute('aria-expanded','true');document.body.classList.add('menu-open');});
 menu?.addEventListener('close',()=>{trigger?.setAttribute('aria-expanded','false');document.body.classList.remove('menu-open');trigger?.focus();});
 menu?.querySelector('[data-menu-close]')?.addEventListener('click',close);
 menu?.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
 menu?.addEventListener('click',e=>{if(e.target===menu){const r=menu.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close();}});
 document.querySelectorAll<HTMLAnchorElement>('a').forEach(a=>a.addEventListener('click',()=>{
  const category=a.href.includes('maintenance-agreement')?'maintenance':'general';
  if(a.hostname==='wa.me')recordEvent('whatsapp_click',category);
  else if(a.protocol==='tel:')recordEvent('telephone_click');
  else if(a.protocol==='mailto:')recordEvent('email_click');
  else if(a.hash==='#assessment')recordEvent(category==='maintenance'?'maintenance_quote_click':'cta_click',category);
 }));
 if(location.pathname.startsWith('/services/'))recordEvent('service_page_view','service');
 const form=document.querySelector<HTMLFormElement>('[data-assessment-form]');if(!form)return;
 form.noValidate=true;const prepare=form.querySelector<HTMLButtonElement>('[data-prepare]');if(prepare)prepare.disabled=false;
 const summary=form.querySelector<HTMLElement>('[data-error-summary]')!;
 const status=form.querySelector<HTMLElement>('[data-form-status]')!;
 const needs=form.elements.namedItem('needs') as HTMLTextAreaElement;
 const params=new URLSearchParams(location.search);
 if(params.get('request')==='maintenance-agreement')needs.value='I would like a maintenance quote for our organisation.';
 else if(params.has('service'))needs.value=`I would like an assessment for ${params.get('service')?.replaceAll('-',' ')}.`;
 let started=false;form.addEventListener('input',()=>{if(!started){recordEvent('form_start','assessment');started=true;}status.textContent='';});
 form.addEventListener('submit',e=>{
  e.preventDefault();const input=Object.fromEntries(new FormData(form).entries());const {errors}=validateAssessment(input);
  summary.replaceChildren();
  form.querySelectorAll<HTMLElement>('[data-error-for]').forEach(el=>{const key=el.dataset.errorFor!;const error=errors[key as keyof typeof errors];el.textContent=error||'';const field=form.elements.namedItem(key) as HTMLElement|null;if(error){field?.setAttribute('aria-invalid','true');const details=field?.closest('details');if(details)details.open=true;const a=document.createElement('a');a.href=`#assessment-${key}`;a.textContent=error;summary.append(a);}else field?.removeAttribute('aria-invalid');});
  const count=Object.keys(errors).length;summary.hidden=!count;
  if(count){recordEvent('form_validation_error','assessment');summary.focus();return;}
  status.textContent='Opening WhatsApp to review your message. Nothing has been sent by this website.';
  recordEvent('whatsapp_handoff','assessment');window.location.assign(assessmentUrl(input));
 });
}
