// Playwright. A fresh, offline context for each display. No external game services.
'use strict';
const fs=require('node:fs'),path=require('node:path');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const pw=require('playwright');
const kind='sea',slug='nebelmeer';
const engine=process.argv[2]||'chromium';
const file=path.resolve(__dirname,'..','index.html');
const url=pathToFileURL(file).href;
const sha256=require('node:crypto').createHash('sha256').update(fs.readFileSync(file)).digest('hex');
async function profile(browser,width,height,withoutGPU){
  const mobile=width<=420;
  const ctx=await browser.newContext({offline:true,viewport:{width,height},isMobile:mobile,hasTouch:mobile,
    reducedMotion:withoutGPU?'reduce':'no-preference',acceptDownloads:true});
  const p=await ctx.newPage(),errors=[],network=[],workers=[];
  p.setDefaultTimeout(7500);
  p.on('pageerror',e=>errors.push(e.message));
  p.on('worker',()=>workers.push('worker'));
  p.on('request',req=>{if(/^https?:/.test(req.url()))network.push('request')});
  p.on('websocket',()=>network.push('socket'));
  if(withoutGPU)await p.addInitScript(()=>{
    const actual=HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext=function(name,...args){
      return name==='webgl2'?null:actual.call(this,name,...args);
    };
  });
  const control=s=>p.locator(s).first();
  const press=async s=>mobile?control(s).tap():control(s).click();
  const action=(key,within='')=>press(within+' [data-do="'+key+'"]');
  const cell=i=>'#fields [data-cell="'+i+'"]';
  const square=i=>press(cell(i));
  const esc=()=>p.keyboard.press('Escape');
  const has=async (sel,re)=>p.waitForFunction(([s,r])=>new RegExp(r).test(document.querySelector(s)?.textContent||''),[sel,re]);
  const shows=sel=>p.waitForSelector(sel);
  const title=re=>has('#turnbar h2',re);
  const closed=()=>p.waitForSelector('#sheet[open]',{state:'hidden'});
  const leave=async()=>{
    await press('#leave');
    if(await control('#sheet[open]').isVisible())await action('confirm');
    await shows('#homeView');
  };
  const play=async mode=>{
    await press('#'+mode);
    if(kind==='orbit'){
      await p.check('input[name=count][value="'+(mode==='bot'?2:4)+'"]');
      await press('#localSetup [type=submit]');
    }
    await shows('#match');
    assert.equal(await p.locator('#fields [tabindex="0"]').count(),1);
  };
  const fit=async()=>{
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Seite breiter als Bildschirm');
    const missing=await p.evaluate(()=>Array.from(document.querySelectorAll('button,a')).filter(el=>{
      const r=el.getBoundingClientRect();return r.width&&r.height&&!el.textContent.trim()&&!el.getAttribute('aria-label');
    }).map(el=>el.outerHTML.slice(0,100)));
    assert.deepEqual(missing,[]);
  };
  try{
    await p.goto(url);await p.evaluate(()=>document.fonts.ready);await fit();
    const repo='https://github.com/GodModeAI2025/'+slug;
    assert.equal(await control('a.github').getAttribute('href'),repo);
    assert.equal(await control('a.github').getAttribute('target'),'_blank');
    await action('rules');await has('#sheetTitle','Spielregeln');
    assert.ok((await p.locator('#inside h3').count())>=5);
    await esc();await closed();
    await press('#sound');await shows('#sound[aria-pressed=true]');
    await press('#sound');await shows('#sound[aria-pressed=false]');
    await action('check');await has('#testRelay','Bereit|Fehlt');
    if(withoutGPU)await has('#testSurface','Ersatzansicht');
    await action('check','#inside');await has('#testRelay','Bereit|Fehlt');
    await action('mcp','#inside');await has('#inside','get_game_status');
    await press('#inside summary');await shows('#inside details[open]');await action('close','#sheet');
    await press('#host');
    await p.check('input[value=relay]');await has('#entryHint','n0');
    await p.check('input[value=direct]');await has('#entryHint','PeerJS');
    await press('#turnOptions summary');
    await p.fill('input[name=turn]','invalid');
    await press('#entry button[type=submit]');await has('#entryError','TURN');await esc();
    await press('#join');await p.fill('#inviteInput','INVALID');
    await press('#entry button[type=submit]');await has('#entryError','vollständigen');await esc();
    await play('shared');await fit();
    if(withoutGPU)assert.equal(await p.locator('#surface').isVisible(),false);
    const first=control('#fields [tabindex="0"]');
    await first.focus();const start=await first.getAttribute('data-cell');
    await p.keyboard.press('ArrowRight');
    assert.notEqual(await p.evaluate(()=>document.activeElement.dataset.cell),start);
    await p.keyboard.press('ArrowLeft');
    assert.equal(await p.evaluate(()=>document.activeElement.dataset.cell),start);
    await control(cell(9)).focus();await p.keyboard.press('ArrowRight');
    assert.equal(await p.evaluate(()=>document.activeElement.dataset.cell),'9');
    await first.focus();await p.keyboard.press('Tab');
    assert.equal(await p.evaluate(()=>document.activeElement.hasAttribute('data-cell')),false);
    await action('restart');await esc();await shows('#match');
    await action('restart');await action('confirm');await shows('#match');
    await press('#leave');await action('close','#inside');await shows('#match');
    assert.equal(await p.locator('.vessel').count(),5);
    if(!mobile){
      const a=await control('[data-cell][aria-label*="Träger"]').boundingBox(),d=await control(cell(99)).boundingBox();
      await p.mouse.move(a.x+a.width/2,a.y+a.height/2);await p.mouse.down();
      await p.mouse.move(a.x+a.width/2+8,a.y+a.height/2);await shows('.ghost[data-fits=true]');
      await p.mouse.move(d.x+d.width/2,d.y+d.height/2);await shows('.ghost[data-fits=false]');
      await p.mouse.up();assert.equal(await p.locator('.ghost').count(),0);
    }
    await press('[data-do=selectship][data-key="4"]');await shows('[data-ship="4"].chosen');
    await action('rotate');await action('random');await shows('[data-ship="0"].chosen');
    const fleets=[];
    for(const seat of [0,1]){
      fleets.push(await p.locator('[data-cell]').evaluateAll(list=>list.filter(el=>!el.getAttribute('aria-label').includes('Wasser')).map(x=>Number(x.dataset.cell))));
      assert.equal(fleets[seat].length,17);
      await action('ready');await shows('#pass');
      assert.equal(await p.locator('.vessel,.mini,.square').count(),0);
      await action('uncover');
    }
    await shows('.maps');assert.equal(await p.locator('.vessel').count(),0);
    await square(fleets[1][0]);await action('uncover');
    await action('own','#boardLabel');await shows('.vessel');
    assert.equal(await p.locator('.hit').count(),1);
    await press('.mini');
    await square(fleets[0][0]);await action('uncover');
    await shows('.hit');await square(fleets[1][0]);await has('#toast','schon beschossen');
    await action('history');await has('.full-log','Treffer');await esc();
    await action('resign');await action('confirm');await has('#inside','Aufgabe');
    await action('close','#sheet');await action('result');await action('again','#inside');
    await shows('.vessel');await has('.round','2');
    await fit();await leave();
    await play('bot');
    await action('ready');await shows('.maps');
    await square(0);await shows('.ledger li:nth-child(2)');await title('Du bist am Zug');
    await fit();await leave();
    if(!workers.length)throw Error('Kein Computerzug im Worker beobachtet');
    assert.deepEqual(errors,[]);assert.deepEqual(network,[]);
    console.log(JSON.stringify({slug,engine,version:browser.version(),sha256,width,height,withoutGPU,workers:workers.length,network,errors}));
  }finally{await ctx.close()}
}
(async()=>{
  assert.ok(['chromium','webkit'].includes(engine));
  const options=engine==='chromium'&&process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{};
  const browser=await pw[engine].launch(options);
  try{
    for(const args of [[1360,840,false],[390,844,false],[320,676,true]])await profile(browser,...args);
  }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
