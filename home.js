(function(){
var H={hi:{my:'मेरा कोना',sub:'अपनी कक्षा चुनिए — रोज़ का सवाल, टेस्ट और आपकी प्रगति यहीं मिलेगी।',cls:'कक्षा',dq:'आज का सवाल',streak:'दिन लगातार',day:'दिन',last:'पिछले टेस्ट',tests:'इस कक्षा के टेस्ट',ok:'सही! 🎉',bad:'ग़लत। सही उत्तर ऊपर हरे में है।',ex:'व्याख्या: ',pick:'ऊपर से कक्षा चुनिए।',none:'अभी कोई टेस्ट नहीं।',more:'और टेस्ट देखें',keep:'आज का सवाल हल कीजिए और स्ट्रीक बनाइए!',notice:'सूचना पट्ट'},
en:{my:'My Corner',sub:'Pick your class — daily question, tests and your progress live here.',cls:'Class',dq:'Question of the day',streak:'day streak',day:'day',last:'Recent tests',tests:'Tests for this class',ok:'Correct! 🎉',bad:'Wrong. The right answer is in green.',ex:'Explanation: ',pick:'Pick a class above.',none:'No tests yet.',more:'See more tests',keep:'Solve today\'s question and build a streak!',notice:'Notice Board'}};
function lg(){try{return localStorage.getItem('nstc_lang')==='en'?'en':'hi'}catch(e){return'hi'}}
function g(k){try{return localStorage.getItem(k)}catch(e){return null}}
function sv(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function ist(off){var d=new Date(Date.now()+19800000-(off||0)*86400000);return d.toISOString().slice(0,10)}
function days(){try{return JSON.parse(g('nstc_days')||'[]')}catch(e){return[]}}
function streak(){var a=days(),n=0,o=0;if(a.indexOf(ist(0))<0)o=1;while(a.indexOf(ist(o+n))>=0)n++;return n}
function mark(){var a=days(),t=ist(0);if(a.indexOf(t)<0){a.push(t);sv('nstc_days',JSON.stringify(a.slice(-400)))}}
var st=document.createElement('style');
st.textContent='#myCorner{padding:34px 0 6px}#myCorner .mc{background:#fff;border:1px solid #e6edf5;border-radius:18px;box-shadow:0 10px 30px #102b500f;padding:22px}#myCorner h2{margin:0 0 4px;color:#0b2948;font-size:clamp(24px,4vw,32px)}#myCorner .sb{color:#63748a;margin:0 0 14px;font-size:14px}.mc-chips{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px}.mc-chips button{border:2px solid #0b2948;background:#fff;color:#0b2948;border-radius:999px;padding:9px 16px;font-weight:800;font-size:15px;cursor:pointer}.mc-chips button.on{background:#0b2948;color:#fff}.mc-grid{display:grid;grid-template-columns:1fr;gap:14px}@media(min-width:760px){.mc-grid{grid-template-columns:1.3fr 1fr}}.mc-box{background:#f4f7fb;border-radius:14px;padding:16px}.mc-box h3{margin:0 0 8px;color:#0b2948;font-size:17px}.mc-q{font-weight:700;margin:6px 0 10px}.mc-o{display:block;width:100%;text-align:left;border:2px solid #d5dfeb;background:#fff;border-radius:10px;padding:11px 13px;margin:6px 0;font-size:15px;cursor:pointer;color:#17283d}.mc-o.ok{border-color:#12634b;background:#e3f5ee}.mc-o.bad{border-color:#c0392b;background:#fdecea}.mc-ex{margin-top:8px;font-size:14px;color:#594313;background:#fff8e5;border-left:4px solid #f5bd3d;border-radius:8px;padding:9px 12px}.mc-fire{font-size:34px;font-weight:800;color:#c2570c}.mc-list a{display:block;padding:9px 0;border-bottom:1px solid #e1e8f0;color:#0b2948;font-weight:700;text-decoration:none;font-size:14px}.mc-hist{font-size:14px;color:#17283d;margin:4px 0}';
st.textContent+='html[data-theme="dark"] #myCorner .mc{background:#14233a;border-color:#243a57}html[data-theme="dark"] #myCorner h2,html[data-theme="dark"] .mc-box h3,html[data-theme="dark"] .mc-list a{color:#dbe9f8}html[data-theme="dark"] .mc-box{background:#0f1c2f}html[data-theme="dark"] .mc-o{background:#14233a;color:#e6eef7;border-color:#2c4565}html[data-theme="dark"] .mc-chips button{background:#14233a;color:#dbe9f8;border-color:#dbe9f8}html[data-theme="dark"] .mc-chips button.on{background:#f5bd3d;color:#0b2948;border-color:#f5bd3d}html[data-theme="dark"] .mc-hist{color:#e6eef7}html[data-theme="dark"] .mc-q{color:#e6eef7}';
document.head.appendChild(st);
var sec=document.createElement('section');sec.id='myCorner';
var ref=document.getElementById('notice');if(!ref)return;
ref.parentNode.insertBefore(sec,ref);
var IDX=null,cache={},cls=g('nstc_cls')||'';
function idx(){return IDX?Promise.resolve(IDX):fetch('tests/index.json').then(function(r){return r.json()}).then(function(j){IDX=j;return j})}
function draw(){
 var t=H[lg()],chips='';
 for(var c=6;c<=12;c++)chips+='<button data-c="'+c+'" class="'+(String(c)===cls?'on':'')+'">'+t.cls+' '+c+'</button>';
 var hist=[];try{hist=JSON.parse(g('nstc_hist')||'[]')}catch(e){}
 var hh=hist.slice(-3).reverse().map(function(h){return '<div class="mc-hist">• '+esc(h.t)+' — <b>'+h.s+'/'+h.n+'</b></div>'}).join('')||'<div class="mc-hist">—</div>';
 var sk=streak();
 sec.innerHTML='<div class="container"><div class="mc"><h2>'+t.my+'</h2><p class="sb">'+t.sub+'</p><div class="mc-chips">'+chips+'</div><div class="mc-grid"><div class="mc-box" id="mcDq"><h3>❓ '+t.dq+'</h3><div id="mcDqBody">'+(cls?'…':t.pick)+'</div></div><div><div class="mc-box" style="margin-bottom:14px"><div class="mc-fire">🔥 '+sk+'</div><div>'+t.streak+(sk?'':' — '+t.keep)+'</div><h3 style="margin-top:12px">'+t.last+'</h3>'+hh+'</div><div class="mc-box"><h3>📝 '+t.tests+'</h3><div class="mc-list" id="mcTests">'+(cls?'…':t.pick)+'</div></div></div></div></div></div>';
 sec.querySelector('.mc-chips').onclick=function(e){var c=e.target.getAttribute&&e.target.getAttribute('data-c');if(!c)return;cls=c;sv('nstc_cls',c);draw()};
 if(cls)fill(t);
}
function fill(t){
 idx().then(function(list){
  var mine=list.filter(function(x){return String(x['class'])===cls});
  var lang=lg();
  document.getElementById('mcTests').innerHTML=mine.length?mine.slice(0,6).map(function(x){return '<a href="test.html#'+esc(x.id)+'">'+esc(lang==='en'?x.title_en:x.title_hi)+'</a>'}).join('')+'<a href="test.html">'+t.more+' →</a>':t.none;
  return Promise.all(mine.map(function(x){return cache[x.id]?cache[x.id]:fetch('tests/'+x.id+'.json').then(function(r){return r.json()}).then(function(j){cache[x.id]=j;return j})}));
 }).then(function(ts){
  var pool=[];ts.forEach(function(tt){tt.questions.forEach(function(q){pool.push(q)})});
  var box=document.getElementById('mcDqBody');if(!box)return;
  if(!pool.length){box.textContent=t.none;return}
  var day=Math.floor((Date.now()+19800000)/86400000);
  var q=pool[(day*7+parseInt(cls,10))%pool.length];
  box.innerHTML='<div class="mc-q">'+esc(q.q)+'</div>'+q.o.map(function(o,k){return '<button class="mc-o" data-k="'+k+'">'+esc(o)+'</button>'}).join('')+'<div id="mcFb"></div>';
  var done=false;
  box.onclick=function(e){var k=e.target.getAttribute&&e.target.getAttribute('data-k');if(k===null||done)return;done=true;k=+k;
   var bs=box.querySelectorAll('.mc-o');bs[q.a].classList.add('ok');if(k!==q.a)bs[k].classList.add('bad');
   document.getElementById('mcFb').innerHTML='<div class="mc-ex"><b>'+(k===q.a?t.ok:t.bad)+'</b> '+t.ex+esc(q.e)+'</div>';
   mark();var f=sec.querySelector('.mc-fire');if(f){f.textContent='🔥 '+streak();f.nextElementSibling.textContent=t.streak}};
 }).catch(function(){var b=document.getElementById('mcDqBody');if(b)b.textContent='—'});
}
draw();
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#langBtn,.lang-btn,[data-lang-toggle]');if(b)setTimeout(draw,50)});
// सूचना पट्ट: शिक्षक पैनल की सूचनाएँ (सर्वर अपडेट हो तो)
fetch('https://nstc-admin.classesnstc.workers.dev',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'pubnotices'})}).then(function(r){return r.json()}).then(function(j){
 if(!j||!j.ok||!j.items||!j.items.length)return;
 var list=document.querySelector('#notice .notice-list');if(!list)return;
 var M=['जन','फ़र','मार्च','अप्रै','मई','जून','जुल','अग','सित','अक्टू','नव','दिस'];
 list.innerHTML=j.items.map(function(x){var p=String(x.date||'').split('-'),d=p.length===3?p[2]+'<br>'+M[parseInt(p[1],10)-1]:'';
  return '<div class="notice-item"><div class="notice-date">'+d+'</div><div><b>'+esc(x.title)+'</b><span class="t" style="white-space:pre-line">'+esc(x.text)+'</span></div></div>'}).join('');
}).catch(function(){});
})();
