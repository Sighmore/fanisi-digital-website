import {assessmentUrl,assessmentMessage,validateAssessment} from './enquiry.mjs';
export function wireMaintenance(){
 const menu=document.querySelector<HTMLDialogElement>('#mobile-navigation');
 const trigger=document.querySelector<HTMLButtonElement>('[data-menu-open]');
 const close=()=>menu?.close();
 trigger?.addEventListener('click',()=>{menu?.showModal();trigger.setAttribute('aria-expanded','true');document.body.classList.add('menu-open');});
 menu?.addEventListener('close',()=>{trigger?.setAttribute('aria-expanded','false');document.body.classList.remove('menu-open');trigger?.focus();});
 menu?.querySelector('[data-menu-close]')?.addEventListener('click',close);
 menu?.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
 menu?.addEventListener('click',e=>{if(e.target===menu){const r=menu.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close();}});
 const form=document.querySelector<HTMLFormElement>('[data-assessment-form]');if(!form)return;
 form.noValidate=true;const prepare=form.querySelector<HTMLButtonElement>('[data-prepare]');if(prepare)prepare.disabled=false;
 const summary=form.querySelector<HTMLElement>('[data-error-summary]')!;
 const prepared=form.querySelector<HTMLElement>('[data-prepared]')!;
 const preview=form.querySelector<HTMLElement>('[data-message-preview]')!;
 const link=form.querySelector<HTMLAnchorElement>('[data-whatsapp-ready]')!;
 const status=form.querySelector<HTMLElement>('[data-form-status]')!;
 const needs=form.elements.namedItem('needs') as HTMLTextAreaElement;
 if(new URLSearchParams(location.search).get('request')==='maintenance-agreement')needs.value='I would like to discuss a corporate maintenance agreement for our equipment.';
 const invalidate=()=>{prepared.hidden=true;link.removeAttribute('href');status.textContent='';};
 form.addEventListener('input',invalidate);form.addEventListener('change',invalidate);
 form.addEventListener('submit',e=>{
  e.preventDefault();invalidate();const input=Object.fromEntries(new FormData(form).entries());const {errors}=validateAssessment(input);
  form.querySelectorAll<HTMLElement>('[data-error-for]').forEach(el=>{const key=el.dataset.errorFor!;const error=errors[key as keyof typeof errors];el.textContent=error||'';const field=form.elements.namedItem(key) as HTMLElement|null;if(error)field?.setAttribute('aria-invalid','true');else field?.removeAttribute('aria-invalid');});
  const count=Object.keys(errors).length;summary.hidden=!count;
  if(count){summary.textContent=`Please check ${count===1?'the highlighted field':`the ${count} highlighted fields`} before preparing your enquiry.`;summary.focus();return;}
  preview.textContent=assessmentMessage(input);link.href=assessmentUrl(input);prepared.hidden=false;
  status.textContent='Message prepared. Nothing has been sent. Review your details below.';
  prepared.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'nearest'});
 });
}
