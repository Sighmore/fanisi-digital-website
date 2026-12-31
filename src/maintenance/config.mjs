export const business = {
 name:'Fanisi IT', descriptor:'Business IT Maintenance & Repairs',
 phone:'+254114488930',displayPhone:'+254 114 488 930',whatsapp:'254114488930',
 get email(){return this.domainEmailVerified&&this.domainEmail?this.domainEmail:'fanisidigital@gmail.com';},location:'Nairobi, Kenya',
 domainEmail:null,domainEmailVerified:false,
};
// Populate only with owner-approved operational details. Null means not advertised.
export const operations={assessmentFee:null,diagnosticFee:null,openingHours:null,responseTime:null,turnaround:null,streetAddress:null,serviceAreas:null,onSiteTerms:null,collectionTerms:null,warrantyTerms:null,dataHandlingPolicy:null};
export const repairPhoto={src:'/assets/optimized/technician-repair-960.webp',srcSet:'/assets/optimized/technician-repair-640.webp 640w, /assets/optimized/technician-repair-960.webp 960w, /assets/optimized/technician-repair-1440.webp 1440w',alt:'Illustrative stock photograph of a technician repairing a laptop; not Fanisi’s workshop.',credit:'IT services EU / Pexels',creditUrl:'https://www.pexels.com/photo/a-man-fixing-a-laptop-7639370/',isCompanyEvidence:false};
export function contactEmail(){return business.domainEmailVerified&&business.domainEmail?business.domainEmail:business.email;}
export function whatsappUrl(intent='general'){
 const messages={general:'I would like assistance with my computer equipment.',repair:'I would like assistance diagnosing a faulty computer.',maintenance:'I would like to enquire about a maintenance agreement for our organisation.',assessment:'I would like an equipment assessment.'};
 return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(`Hello ${business.name}, ${messages[intent]||messages.general}`)}`;
}
