export type MaintenanceCaseStudy = {
 slug:string; title:string; sector:string;
 approved:boolean; evidenceVerified:boolean; clientPermission:boolean;
 problem:string; findings:string; solution:string;
 repairCost:string; replacementCost:string; costBasis:string;
 outcome:string; evidenceNote:string;
 equipment?:string; photo?:string; photoAlt?:string; turnaround?:string;
};
