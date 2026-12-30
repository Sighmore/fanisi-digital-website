import {business} from './content.mjs';
export const fleetOptions=['1–5 devices','6–20 devices','21–50 devices','51–100 devices','More than 100 devices','Not sure yet'];
export const equipmentOptions=['Laptops','Desktop computers','Mixed laptop and desktop fleet','Motherboards / component repair','Other office IT equipment'];
export function validateAssessment(input){
 const d=Object.fromEntries(['company','person','phone','email','equipment','fleet','location','needs'].map(k=>[k,String(input[k]||'').trim()]));
 const errors={};
 for(const [key,label,max] of [['company','Company or institution',150],['person','Contact person',100],['location','Location',150],['needs','Maintenance needs',2000]]){
  if(!d[key])errors[key]=`Enter ${label.toLowerCase()}.`;else if(d[key].length>max)errors[key]=`Use ${max} characters or fewer.`;
 }
 if(!d.phone&&!d.email)errors.phone='Enter a phone number or email address so we can reply.';
 const digits=d.phone.replace(/\D/g,'');
 if(d.phone&&(!/^\+?[\d\s()\-]{7,24}$/.test(d.phone)||digits.length<7||digits.length>15))errors.phone='Enter a valid phone number, including your country code if applicable.';
 if(d.email&&(d.email.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)))errors.email='Enter a valid email address.';
 if(!equipmentOptions.includes(d.equipment))errors.equipment='Choose an equipment type.';
 if(!fleetOptions.includes(d.fleet))errors.fleet='Choose an approximate fleet size.';
 return {data:d,errors};
}
export function assessmentMessage(input){
 const {data:d,errors}=validateAssessment(input);if(Object.keys(errors).length)throw new Error('Please check the highlighted fields.');
 return ['Hello Fanisi IT, I would like an equipment assessment.',`Company / institution: ${d.company}`,`Contact person: ${d.person}`,d.phone&&`Phone: ${d.phone}`,d.email&&`Email: ${d.email}`,`Equipment: ${d.equipment}`,`Approximate fleet: ${d.fleet}`,`Location: ${d.location}`,`Maintenance needs:\n${d.needs}`].filter(Boolean).join('\n\n');
}
export function assessmentUrl(input){return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(assessmentMessage(input))}`;}
