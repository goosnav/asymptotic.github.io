export const topics = {
  Mathematics: ['math olympiad', 'maa.org', 'usamts.org','mathcounts.org'],
  Chess: ['scholastic chess tournament', 'uschess.org','chess.us'],
  Science: ['student science fair or research symposium', 'societyforscience.org','jshs.org'],
  Computing: ['student programming competition', 'acsl.org','congressionalappchallenge.us'],
  Robotics: ['student robotics competition or convention', 'firstinspires.org','robotevents.com']
};
const entries=[
 ['American Mathematics Competitions','Mathematics','Olympiad pathway','MAA','amcreg/','maa.org','Find a host for the AMC series. Your competition manager handles student enrollment.',1,12,'Find a host'],
 ['National Scholastic Championships','Chess','Tournament','US Chess','national-events-calendar','new.uschess.org','Choose a national event, then follow its entry instructions and section rules.',1,12,'Find a tournament'],
 ['ISEF-affiliated science fairs','Science','Science fair','Society for Science','isef/affiliated-fair-network/','www.societyforscience.org','Find your regional qualifying fair and contact its organizer about entering a project.',9,12,'Find a fair'],
 ['USA Mathematical Talent Search','Mathematics','Problem solving','USAMTS','register/','www.usamts.org','Work through proof-based problems independently and submit your written solutions.',6,12,'Register'],
 ['American Computer Science League','Computing','Programming contest','ACSL','','www.acsl.org','Explore divisions for different experience levels and join through a registered team.',3,12,'View team entry'],
 ['FIRST Robotics Competition','Robotics','Team competition','FIRST','s/article/How-can-I-start-a-new-team?language=en_US','help.firstinspires.org','Build a competition robot with a high school team. Start with the organizer’s team guide.',9,12,'View team guide'],
 ['Congressional App Challenge','Computing','App competition','Congressional App Challenge','students/student-registration/','www.congressionalappchallenge.us','Enter a student-built app in a participating U.S. congressional district.',6,12,'View registration'],
 ['Regeneron Science Talent Search','Science','Research competition','Society for Science','regeneron-sts/application-requirements/','www.societyforscience.org','Plan a senior-year research submission. The organizer lists the next application cycle.',12,12,'View application']
];
export const catalog=entries.map(([title,topic,type,org,path,host,description,min,max,action])=>({title,topic,type,org,url:'https://'+host+'/'+path,description,min,max,action}));
export function matches(rows,skills,grade){return rows.filter(r=>(!skills.length||skills.includes(r.topic))&&(!grade||!r.min||(r.min<=+grade&&r.max>=+grade))).sort((a,b)=>(a.min?0:1)-(b.min?0:1));}
export function query(topic,year){const [term,...hosts]=topics[topic]; return '('+hosts.map(h=>'site:'+h).join(' OR ')+') '+term+' (register OR application OR enter) ('+year+' OR '+(year+1)+')';}
export function leads(topic,organic,year){const seen=new Set();return (organic||[]).flatMap(r=>{
 let u;try{u=new URL(r.link)}catch{return []}const t=r.title||'',s=r.snippet||'',v=t+' '+s+' '+u.pathname;
 if(u.protocol!=='https:'||u.username||u.password||!topics[topic].slice(1).some(h=>u.hostname===h||u.hostname.endsWith('.'+h))||!/(regist|apply|application|enter now|entry form|sign.up)/i.test(v)||/(registration (is )?closed|applications? (are |is )?closed|deadline (has )?passed|recap|results archive)/i.test(v)||/\.pdf$/i.test(u.pathname))return [];
 const years=(t.match(/\b20\d\d\b/g)||[]).map(Number);if(years.length&&Math.max(...years)<year)return [];
 u.hash=''; for(const k of [...u.searchParams.keys()])if(k.startsWith('utm_'))u.searchParams.delete(k);
 if(seen.has(u.href))return [];seen.add(u.href);return [{title:t.slice(0,160),description:s.slice(0,250),url:u.href,topic,type:'Web match',org:u.hostname,action:'Check entry details'}];
 });}
