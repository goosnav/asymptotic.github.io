import test from 'node:test';
import assert from 'node:assert/strict';
import {catalog,matches,query,leads} from '../docs/core.js';
test('strength and grade combine; all grades and all strengths are optional',()=>{
 assert.equal(matches(catalog,[],0).length,8);
 assert.equal(matches(catalog,['Science'],8).length,0);
 assert.equal(matches(catalog,['Science'],12).length,2);
 assert.ok(matches(catalog,['Chess'],3).every(x=>x.topic==='Chess'));
});
test('query and result eligibility use organizer hosts and dates',()=>{
 assert.match(query('Chess',2026),/site:uschess.org.*2027/);
 const link='https://new.uschess.org/register';const hit={title:'Register for chess 2027',link};
 assert.equal(leads('Chess',[hit,{...hit,link:link+'?utm_source=test'},{...hit,link:'https://uschess.org.example.com/register'},{...hit,title:'Registration closed'},{...hit,title:'Register for chess 2023'}],2026).length,1);
});
