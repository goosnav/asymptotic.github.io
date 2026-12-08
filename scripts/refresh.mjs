import {readFile,writeFile} from 'node:fs/promises';
import {createHmac,createHash} from 'node:crypto';
import {catalog,topics,query,leads,matches} from '../docs/core.js';
const env=process.env,day=new Date().toISOString().slice(0,10),year=Number(day.slice(0,4));
const read=async p=>JSON.parse(await readFile(p,'utf8'));
const save=(p,data)=>writeFile(p,JSON.stringify(data,null,2)+'\n');
const rows=[];
if(!env.SERPER_KEY)throw Error('Add the SERPER_KEY Actions secret first.');
for(const topic of Object.keys(topics)){
 const res=await fetch('https://google.serper.dev/search',{method:'POST',headers:{'X-API-KEY':env.SERPER_KEY,'Content-Type':'application/json'},body:JSON.stringify({q:query(topic,year),gl:'us',hl:'en',num:10})});
 if(!res.ok)throw Error('Search failed for '+topic+' ('+res.status+'). Previous index preserved.');
 const data=await res.json();if(!Array.isArray(data.organic))throw Error('Unexpected search response');rows.push(...leads(topic,data.organic,year));
}
await save('docs/index-data.json',{updated:day,rows});
if(env.DIGEST_TO){
 for(const k of ['DIGEST_FROM','RESEND_KEY','DIGEST_SALT'])if(!env[k])throw Error('Missing '+k);
 const skills=(env.DIGEST_TOPICS||'').split(',').map(x=>x.trim()).filter(Boolean),grade=env.DIGEST_GRADE||'';
 if(skills.some(x=>!Object.hasOwn(topics,x))||(grade&&!/^(?:[1-9]|1[012])$/.test(grade)))throw Error('Invalid digest profile');
 const history=await read('scripts/seen.json'),key=url=>createHmac('sha256',env.DIGEST_SALT).update(env.DIGEST_TO+'|'+url).digest('hex');
 const fresh=matches([...new Map([...rows,...catalog].map(x=>[x.url,x])).values()],skills,grade).filter(r=>!history.includes(key(r.url)));
 if(fresh.length){
 const ids=fresh.map(r=>key(r.url));const res=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+env.RESEND_KEY,'Content-Type':'application/json','Idempotency-Key':'fieldwork-'+createHash('sha256').update(ids.join('|')).digest('hex')},body:JSON.stringify({from:env.DIGEST_FROM,to:[env.DIGEST_TO],subject:'Fieldwork · '+fresh.length+' new student opportunities',text:fresh.map(r=>r.title+' — '+r.topic+'\n'+r.action+': '+r.url).join('\n\n')+'\n\nConfirm dates and eligibility with each organizer. Reply to the sender to stop this pilot digest.'})});
 if(!res.ok)throw Error('Email service returned '+res.status);await save('scripts/seen.json',[...history,...ids]);}
}
