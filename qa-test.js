const fs=require('fs');const {JSDOM}=require('../sundown/node_modules/jsdom');
const html=fs.readFileSync(__dirname+'/index.html','utf8');let pass=0,fail=0;
const ok=(c,m)=>{c?pass++:(fail++,console.log('FAIL',m))};
const errors=[];
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://abhiramunni.github.io/mosaickit/',pretendToBeVisual:true,
  beforeParse(w){w.addEventListener('error',e=>errors.push(e.message));w.HTMLElement.prototype.scrollIntoView=function(){}}});
const d=dom.window.document,$=id=>d.getElementById(id);
const fire=el=>el.dispatchEvent(new dom.window.Event('input',{bubbles:true}));
// default 60x40 tile2 gap3mm: cols ceil(60.3/2.3)=27 rows ceil(40.3/2.3)=18 laid486 buy ceil(534.6)=535
ok($('rBuy').textContent==='535','buy '+$('rBuy').textContent);
ok($('capGrid').textContent==='27 × 18','grid '+$('capGrid').textContent);
ok($('statTiles').textContent==='535','statTiles');
ok($('rSheets').textContent==='4','sheets 169/sheet -> '+$('rSheets').textContent);
ok($('rGrout').textContent==='0.37 kg','grout '+$('rGrout').textContent);
ok($('rAdh').textContent.includes('0.72 kg'),'adh '+$('rAdh').textContent);
// cost: tiles 535*6=3210, mat (0.375+0.72)*135=147.8 total 3358? wait matPrice blended 135
ok($('rCost').textContent==='₹3,358','cost '+$('rCost').textContent);
ok($('statArea').textContent==='0.24 m²','area');
ok(d.querySelectorAll('#colourRows tr').length===4,'colour rows');
// split 40/25/20/15 of 535: 214,134,107,80 =535
ok($('colourRows').textContent.includes('214 tiles'),'terra 214 '+$('colourRows').textContent);
ok($('colourRows').textContent.includes('80 tiles'),'espresso 80');
ok(d.querySelectorAll('#wallGrid i').length===27*18,'wall cells '+d.querySelectorAll('#wallGrid i').length);
ok(d.querySelectorAll('#presetChips .chip').length===6,'presets');
ok(d.querySelectorAll('#paletteGrid .pal').length===4,'palettes');
ok(d.querySelectorAll('#groutRow .groutbtn').length===4,'grouts');
ok(d.querySelectorAll('#guideGrid .card').length===6,'guides');
ok(d.querySelectorAll('#checkList .check').length===8,'steps');
ok(d.querySelectorAll('#projectList .proj').length===2,'sample projects');
// coaster preset: 10x10 tile1 gap2mm pitch1.2 cols ceil(10.2/1.2)=9 laid81 buy ceil(89.1)=90
d.querySelector('[data-preset="coaster"]').click();
ok($('rBuy').textContent==='90','coaster buy '+$('rBuy').textContent);
ok($('capGrid').textContent==='9 × 9','coaster grid');
// back to board, diagonal +15%: ceil(486*1.15*1.1)=ceil(614.79)=615
d.querySelector('[data-preset="board"]').click();
$('inPattern').value='diagonal';fire($('inPattern'));
ok($('rBuy').textContent==='615','diagonal buy '+$('rBuy').textContent);
$('inPattern').value='brick';fire($('inPattern'));
// ceil(486*1.05*1.1)=ceil(561.33)=562
ok($('rBuy').textContent==='562','brick buy '+$('rBuy').textContent);
$('inPattern').value='grid';fire($('inPattern'));
// waste 0 -> 486
$('inWaste').value='0';fire($('inWaste'));
ok($('rBuy').textContent==='486','waste0 '+$('rBuy').textContent);
$('inWaste').value='10';fire($('inWaste'));
// palette switch changes split label
d.querySelector('[data-pal="bronze"]').click();
ok($('capPalette').textContent.includes('Bronze'),'palette label');
ok($('colourRows').textContent.includes('Ivory'),'bronze colours');
// grout switch
d.querySelector('[data-grout="cocoa"]').click();
ok($('groutAdvice').textContent.includes('Cocoa'),'grout advice');
// save project
$('saveBtn').click();
ok(d.querySelectorAll('#projectList .proj').length===3,'saved project');
// load first project (saved)
d.querySelector('[data-load="0"]').click();
ok($('inW').value==='60','load w');
// delete it
d.querySelector('[data-del="0"]').click();
ok(d.querySelectorAll('#projectList .proj').length===2,'deleted');
// remove samples
$('removeSamples').click();
ok(d.querySelectorAll('#projectList .proj').length===0,'samples removed');
ok($('projectList').textContent.includes('shelf is empty'),'empty state');
// checklist
const cb=d.querySelector('[data-step="0"]');cb.checked=true;cb.dispatchEvent(new dom.window.Event('change',{bubbles:true}));
ok($('stepCount').textContent==='1 of 8 done','step count '+$('stepCount').textContent);
// quiz: answer Q1 correctly (index2)
ok($('quizPanel').textContent.includes('Question 1'),'quiz q1');
d.querySelector('[data-opt="2"]').click();
ok($('quizWhy').textContent.includes('Correct'),'quiz correct');
ok($('quizWhy').textContent.includes('535'),'quiz why');
$('quizNext').click();
ok($('quizPanel').textContent.includes('Question 2'),'quiz q2');
// wrong answer
d.querySelector('[data-opt="0"]').click();
ok($('quizWhy').textContent.includes('Not quite'),'quiz wrong');
// localStorage persisted
const saved=JSON.parse(dom.window.localStorage.getItem('mosaickit_v1'));
ok(saved.palette==='bronze','persist palette');
ok(saved.grout==='cocoa','persist grout');
ok(saved.checks['0']===true,'persist check');
// erase two-tap
$('eraseBtn').click();ok($('eraseBtn').textContent.includes('again'),'erase armed');
$('eraseBtn').click();
ok(d.querySelectorAll('#projectList .proj').length===0,'erased projects');
ok($('stepCount').textContent==='0 of 8 done','erased steps');
// static checks
ok(!/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(html.replace(/₹/g,'')),'no pictographic emoji');
ok(html.includes('mosaickit-hero.webp')&&html.includes('mosaickit-flatlay.webp'),'images referenced');
ok(html.includes('onerror'),'image fallbacks');
ok(errors.length===0,'uncaught errors: '+errors.join(';'));
console.log(pass+'/'+(pass+fail)+' assertions passed');
process.exit(fail?1:0);
