// Run the actual inline game rules with node --test tests/rules.cjs.
'use strict';
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const test=require('node:test');
const html=fs.readFileSync(path.resolve(__dirname,'..','index.html'),'utf8');
const lib=html.match(/<script id="chess-lib">([\s\S]*?)<\/script>/)?.[1]||'';
const core=html.match(/<script id="rules">([\s\S]*?)<\/script>/)[1];
const R=Function(lib+'\n'+core+'\nreturn Rules;')();

function forbidden(s,i,action){
  const copy=structuredClone(s);
  assert.equal(R.act(s,i,action),false);
  assert.deepEqual(s,copy);
}
test('Unbekannte Anforderung lässt den Spielstand unverändert',()=>{
  forbidden(R.init(2),0,{type:'unknown'});
});

const fleet=[[0,1,2,3,4],[10,11,12,13],[25,26,27],[40,50,60],[58,59]];
test('Flottengröße, Rand und Überdeckung',()=>{
  assert(R.valid(fleet));
  assert.equal(R.line(9,false,2),null);assert.equal(R.line(91,true,2),null);
  const wrong=structuredClone(fleet);wrong[4]=[0,10];
  assert.equal(R.valid(wrong),false);
  forbidden(R.init(),0,{type:'place',fleet:wrong});
  for(let n=0;n<100;n++)assert(R.valid(R.randomFleet()));
});
test('Treffer wechseln das Zugrecht. Doppelschüsse bleiben wirkungslos.',()=>{
  const s=R.init();assert(R.act(s,0,{type:'place',fleet}));
  forbidden(s,0,{type:'shot',at:10});
  assert(R.act(s,1,{type:'place',fleet}));forbidden(s,1,{type:'shot',at:0});
  assert(R.act(s,0,{type:'shot',at:58}));assert.equal(s.turn,1);
  assert(R.act(s,1,{type:'shot',at:93}));
  forbidden(s,0,{type:'shot',at:58});forbidden(s,0,{type:'shot',at:100});
  assert(R.act(s,0,{type:'shot',at:59}));
  assert.deepEqual(s.sunk[0],[4]);assert(s.last.sunk);
  assert.equal('fleet' in R.project(s,1),false);
});
test('Verdeckte Felder, Antworten und alle 17 Treffer',async()=>{
  const s=R.init(),own=[await R.seal(fleet),await R.seal(fleet)];
  for(const i of [0,1]){
    assert(R.act(s,i,{type:'lock',hashes:own[i].hashes}));
    assert.equal(R.project(s,i).own,null);
    assert.equal('fleet' in R.project(s,i),false);
    assert.equal('nonces' in R.project(s,i),false);
  }
  for(const at of fleet.flat()){
    assert(R.act(s,0,{type:'shot',at}));
    forbidden(s,0,{type:'shot',at:98});
    const answer=R.answer(own[1],at);
    forbidden(s,0,answer);
    assert.equal(await R.proof(at,answer.ship,answer.nonce),s.locks[1][at]);
    assert(R.act(s,1,answer));
    if(!s.end){
      const water=99-s.receipts.length/2|0;
      assert(R.act(s,1,{type:'shot',at:water}));
      assert(R.act(s,0,R.answer(own[0],water)));
    }
  }
  assert.equal(s.end.winner,0);
  assert.equal(s.receipts.length,33);
  assert.equal(R.hitCount(s.shots[0]),17);
});
