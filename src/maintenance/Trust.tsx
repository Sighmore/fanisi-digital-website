import {approvedProof} from './content.mjs';
type Person={name:string;role:string;src?:string;alt?:string;qualifications?:string;expertise?:string};
type Testimonial={name:string;organisation:string;position?:string;quote:string;source:string;src?:string};
export function Credibility(){
 const proof=approvedProof() as Record<string,unknown[]>;
 const team=(proof.teamProfiles||[]).filter((p:any)=>p.name&&p.role&&p.clientPermission===true) as Person[];
 const quotes=(proof.testimonials||[]).filter((p:any)=>p.name&&p.organisation&&p.quote&&p.source&&p.clientPermission===true) as Testimonial[];
 if(!team.length&&!quotes.length)return null;
 return <>{team.length>0&&<section className="section"><div className="wrap"><h2>Meet the people looking after your equipment.</h2><div className="team-list">{team.map(p=><article key={p.name}>{p.src&&<img src={p.src} alt={p.alt||p.name} width="320" height="320" loading="lazy"/>}<h3>{p.name}</h3><p>{p.role}</p>{p.qualifications&&<p>{p.qualifications}</p>}{p.expertise&&<p>{p.expertise}</p>}</article>)}</div></div></section>}{quotes.length>0&&<section className="section"><div className="wrap"><h2>From our customers.</h2><div className="testimonial-list">{quotes.map(q=><figure key={q.name}>{q.src&&<img src={q.src} alt="" width="64" height="64" loading="lazy"/>}<blockquote>{q.quote}</blockquote><figcaption><strong>{q.name}</strong> · {q.position?q.position+', ':''}{q.organisation} · <a href={q.source} target="_blank" rel="noopener noreferrer">Verified source</a></figcaption></figure>)}</div></div></section>}</>;
}
