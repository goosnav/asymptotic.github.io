import {catalog,matches} from './core.js';
const $=s=>document.querySelector(s),inputs=[...document.querySelectorAll('#profile input')];
function load(k,initial){try{return JSON.parse(localStorage.getItem('fieldwork:'+k))??initial}catch{return initial}}
function store(k,v){try{localStorage.setItem('fieldwork:'+k,JSON.stringify(v))}catch{}}
const element=(tag,text)=>Object.assign(document.createElement(tag),{textContent:text});
let profile=load('profile',{skills:[],grade:''}),saved=load('saved',[]),rows=catalog,updated='';
for(let i=1;i<=12;i++)$('#grade').add(new Option('Grade '+i,i));
$('#grade').value=profile.grade;inputs.forEach(i=>i.checked=profile.skills.includes(i.value));
function render(){
 const items=$('#saved').checked?saved:matches(rows,profile.skills,profile.grade);
 $('#status').textContent=items.length+' '+(items.length===1?'entry':'entries')+'. '+(updated?'Web index updated '+updated+'. ':'Starter directory. ')+'Confirm deadlines and eligibility with the organizer.';
 $('#list').replaceChildren(...items.map(r=>{
  const li=element('li',''),article=element('article',''),a=element('a',r.action+' ↗'),b=element('button',''),on=saved.some(x=>x.url===r.url);
  a.href=r.url;a.target='_blank';a.rel='noopener noreferrer';b.textContent=on?'Bookmarked':'Bookmark';b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',b.textContent+' · '+r.title);
  b.onclick=()=>{saved=on?saved.filter(x=>x.url!==r.url):[...saved,r];store('saved',saved);render()};
  article.append(element('small',r.topic+' / '+r.type),element('h3',r.title),element('p',r.description),element('small',r.org+' · '+(r.min?'Grades '+r.min+'–'+r.max:'Check grade eligibility')),element('p',''));article.lastChild.append(a,'　',b);li.append(article);return li
 }));
 if(!items.length)$('#status').textContent=$('#saved').checked?'No bookmarks yet. Bookmark an entry to keep it here.':'No entries match this profile. Try another strength or grade.';
}
$('#profile').onsubmit=e=>{e.preventDefault();profile={skills:inputs.filter(i=>i.checked).map(i=>i.value),grade:$('#grade').value};store('profile',profile);$('#saved').checked=false;render()};$('#saved').onchange=render;render();
try{const r=await fetch('./index-data.json');if(r.ok){const data=await r.json();rows=[...new Map([...data.rows,...catalog].map(x=>[x.url,x])).values()];updated=data.updated;render()}}catch{/* The starter directory remains available. */}
