import {business} from './config.mjs';
export const fleetOptions=['1–5 devices','6–20 devices','21–50 devices','51–100 devices','More than 100 devices','Not sure yet'];
export const equipmentOptions=['Laptops','Desktop computers','Mixed laptop and desktop fleet','Motherboards / component repair','Other office IT equipment'];
export function validateAssessment(input){
 const d=Object.fromEntries(['company','person','contact','phone','email','equipment','fleet','location','needs'].map(k=>[k,String(input[k]||'').trim()]));
 if(d.contact){d.phone=d.contact.includes('@')?'':d.contact;d.email=d.contact.includes('@')?d.contact:'';}
 const errors={};
 for(const [key,label,max] of [['person','full name',100],['needs','what needs attention',2000]]){
  if(!d[key])errors[key]=`Enter ${label}.`;else if(d[key].length>max)errors[key]=`Use ${max} characters or fewer.`;
 }
 for(const [key,max] of [['company',150],['location',150]])if(d[key].length>max)errors[key]=`Use ${max} characters or fewer.`;
 if(!d.phone&&!d.email)errors.contact='Enter a phone number or email address.';
 const digits=d.phone.replace(/\D/g,'');
 if(d.phone&&(!/^\+?[\d\s()\-]{7,24}$/.test(d.phone)||digits.length<7||digits.length>15))errors.contact='Enter a valid phone number, for example +254 700 123 456, or an email address.';
 if(d.email&&(d.email.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)))errors.contact='Enter a valid email address, for example name@company.co.ke.';
 if(d.equipment&&!equipmentOptions.includes(d.equipment))errors.equipment='Choose an equipment type from the list.';
 if(d.fleet&&!fleetOptions.includes(d.fleet))errors.fleet='Choose a device range from the list.';
 return {data:d,errors};
}
export function assessmentMessage(input){
 const {data:d,errors}=validateAssessment(input);if(Object.keys(errors).length)throw new Error('Please check the highlighted fields.');
 return [`Hello ${business.name}, I would like an equipment assessment.`,`Name: ${d.person}`,d.phone&&`Phone: ${d.phone}`,d.email&&`Email: ${d.email}`,`What needs attention:\n${d.needs}`,d.company&&`Company / institution: ${d.company}`,d.equipment&&`Equipment: ${d.equipment}`,d.fleet&&`Approximate fleet: ${d.fleet}`,d.location&&`Location: ${d.location}`].filter(Boolean).join('\n\n');
}
export function assessmentUrl(input){return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(assessmentMessage(input))}`;}
