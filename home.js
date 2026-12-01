(function(){
var H={hi:{my:'मेरा कोना',sub:'अपनी कक्षा चुनिए — रोज़ का सवाल, टेस्ट और आपकी प्रगति यहीं मिलेगी।',cls:'कक्षा',dq:'आज का सवाल',streak:'दिन लगातार',day:'दिन',last:'पिछले टेस्ट',tests:'इस कक्षा के टेस्ट',ok:'सही! 🎉',bad:'ग़लत। सही उत्तर ऊपर हरे में है।',ex:'व्याख्या: ',pick:'ऊपर से कक्षा चुनिए।',none:'अभी कोई टेस्ट नहीं।',more:'और टेस्ट देखें',keep:'आज का सवाल हल कीजिए और स्ट्रीक बनाइए!',notice:'सूचना पट्ट',done:'टेस्ट दिए',best:'सबसे अच्छा स्कोर',keep2:'शाबाश! रोज़ आते रहिए 💪'},
en:{my:'My Corner',sub:'Pick your class — daily question, tests and your progress live here.',cls:'Class',dq:'Question of the day',streak:'day streak',day:'day',last:'Recent tests',tests:'Tests for this class',ok:'Correct! 🎉',bad:'Wrong. The right answer is in green.',ex:'Explanation: ',pick:'Pick a class above.',none:'No tests yet.',more:'See more tests',keep:'Solve today\'s question and build a streak!',notice:'Notice Board',done:'Tests taken',best:'Best score',keep2:'Great! Keep coming daily 💪'}};
function lg(){try{return localStorage.getItem('nstc_lang')==='en'?'en':'hi'}catch(e){return'hi'}}
function g(k){try{return localStorage.getItem(k)}catch(e){return null}}
function sv(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function ist(off){var d=new Date(Date.now()+19800000-(off||0)*86400000);return d.toISOString().slice(0,10)}
function days(){try{return JSON.parse(g('nstc_days')||'[]')}catch(e){return[]}}
function streak(){var a=days(),n=0,o=0;if(a.indexOf(ist(0))<0)o=1;while(a.indexOf(ist(o+n))>=0)n++;return n}
function mark(){var a=days(),t=ist(0);if(a.indexOf(t)<0){a.push(t);sv('nstc_days',JSON.stringify(a.slice(-400)))}}
var st=document.createElement('style');
st.textContent='#myCorner{padding:30px 0 8px}#myCorner .mc{border-radius:22px;overflow:hidden;background:#fff;border:1px solid #e3ebf4;box-shadow:0 14px 40px #102b5016}#myCorner .mh{background:linear-gradient(135deg,#0b2948 0%,#12634b 100%);color:#fff;padding:22px 22px 18px;position:relative}#myCorner .mh:after{content:"";position:absolute;right:-40px;top:-40px;width:150px;height:150px;border-radius:50%;background:#f5bd3d33}#myCorner h2{margin:0 0 4px;font-size:clamp(24px,4vw,32px);color:#fff;position:relative}#myCorner .sb{margin:0;color:#dbe7f5;font-size:14px;position:relative}.mc-body{padding:18px 18px 22px}.mc-lab{font-size:13px;font-weight:800;color:#63748a;margin:0 0 8px;letter-spacing:.3px}.mc-chips{display:flex;gap:8px;overflow-x:auto;padding-bottom:6px;margin-bottom:12px;scrollbar-width:none}.mc-chips::-webkit-scrollbar{display:none}.mc-chips button{flex:none;border:0;background:#eef3f9;color:#0b2948;border-radius:999px;padding:10px 18px;font-weight:800;font-size:15px;cursor:pointer;transition:.15s}.mc-chips button.on{background:#0b2948;color:#fff;box-shadow:0 6px 14px #0b294840;transform:translateY(-1px)}.mc-grid{display:grid;grid-template-columns:1fr;gap:16px}@media(min-width:800px){.mc-grid{grid-template-columns:1.35fr 1fr}}.mc-box{background:#f6f9fd;border:1px solid #e6edf5;border-radius:16px;padding:16px}.mc-box h3{margin:0 0 10px;color:#0b2948;font-size:17px}.mc-dq{border-top:5px solid #f5bd3d;background:#fff;box-shadow:0 8px 22px #102b500d}.mc-q{font-weight:700;font-size:17px;line-height:1.5;margin:4px 0 12px;color:#17283d}.mc-o{display:flex;gap:10px;align-items:center;width:100%;text-align:left;border:2px solid #dbe5f0;background:#fff;border-radius:12px;padding:12px 13px;margin:8px 0;font-size:15px;cursor:pointer;color:#17283d;transition:.15s}.mc-o:hover{border-color:#0b2948}.mc-o i{flex:none;width:28px;height:28px;border-radius:50%;background:#eef3f9;color:#0b2948;display:inline-flex;align-items:center;justify-content:center;font-style:normal;font-weight:800;font-size:13px}.mc-o.ok{border-color:#12634b;background:#e3f5ee}.mc-o.ok i{background:#12634b;color:#fff}.mc-o.bad{border-color:#c0392b;background:#fdecea}.mc-o.bad i{background:#c0392b;color:#fff}.mc-ex{margin-top:10px;font-size:14px;color:#594313;background:#fff8e5;border-left:4px solid #f5bd3d;border-radius:10px;padding:10px 13px;animation:mcin .3s}@keyframes mcin{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}.mc-streak{display:flex;align-items:center;gap:14px}.mc-fire{font-size:40px;font-weight:800;color:#c2570c;line-height:1}.mc-streak small{display:block;color:#63748a;font-size:13px}.mc-week{display:flex;gap:6px;margin-top:12px}.mc-week span{flex:1;text-align:center;font-size:11px;color:#63748a}.mc-week b{display:block;height:26px;border-radius:8px;background:#e3eaf3;margin-bottom:3px}.mc-week b.on{background:linear-gradient(135deg,#f5bd3d,#e8892b)}.mc-stats{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}.mc-stats div{background:#fff;border:1px solid #e6edf5;border-radius:12px;padding:10px;text-align:center}.mc-stats b{display:block;font-size:22px;color:#12634b}.mc-stats small{color:#63748a;font-size:12px}.mc-list a{display:flex;justify-content:space-between;gap:8px;padding:11px 0;border-bottom:1px solid #e1e8f0;color:#0b2948;font-weight:700;text-decoration:none;font-size:14px}.mc-list a:last-child{border:0;color:#12634b}.mc-hist{display:flex;justify-content:space-between;gap:8px;font-size:14px;color:#17283d;padding:5px 0;border-bottom:1px dashed #dde6f0}.mc-hist b{color:#12634b;white-space:nowrap}';
st.textContent+='html[data-theme="dark"] #myCorner .mc{background:#14233a;border-color:#243a57}html[data-theme="dark"] .mc-box,html[data-theme="dark"] .mc-stats div{background:#0f1c2f;border-color:#243a57}html[data-theme="dark"] .mc-dq{background:#14233a}html[data-theme="dark"] .mc-box h3,html[data-theme="dark"] .mc-list a{color:#dbe9f8}html[data-theme="dark"] .mc-q,html[data-theme="dark"] .mc-hist{color:#e6eef7}html[data-theme="dark"] .mc-o{background:#14233a;color:#e6eef7;border-color:#2c4565}html[data-theme="dark"] .mc-o i,html[data-theme="dark"] .mc-chips button{background:#1d3150;color:#dbe9f8}html[data-theme="dark"] .mc-chips button.on{background:#f5bd3d;color:#0b2948}html[data-theme="dark"] .mc-week b{background:#243a57}html[data-theme="dark"] .mc-lab{color:#a3b6ca}';
document.head.appendChild(st);
var sec=document.createElement('section');sec.id='myCorner';
var ref=document.getElementById('notice');if(!ref)return;
ref.parentNode.insertBefore(sec,ref);
var IDX=null,cache={},cls=g('nstc_cls')||'';
function idx(){return IDX?Promise.resolve(IDX):fetch('tests/index.json').then(function(r){return r.json()}).then(function(j){IDX=j;return j})}
function wk(){var a=days(),o=[],n=['र','सो','मं','बु','गु','शु','श'];for(var i=6;i>=0;i--){var d=new Date(Date.now()+19800000-i*86400000);o.push('<span><b class="'+(a.indexOf(d.toISOString().slice(0,10))>=0?'on':'')+'"></b>'+(lg()==='en'?['S','M','T','W','T','F','S'][d.getUTCDay()]:n[d.getUTCDay()])+'</span>')}return o.join('')}
function draw(){
 var t=H[lg()],chips='';
 for(var c=6;c<=12;c++)chips+='<button data-c="'+c+'" class="'+(String(c)===cls?'on':'')+'">'+t.cls+' '+c+'</button>';
 var hist=[];try{hist=JSON.parse(g('nstc_hist')||'[]')}catch(e){}
 var hh=hist.slice(-3).reverse().map(function(h){return '<div class="mc-hist"><span>'+esc(h.t)+'</span><b>'+h.s+'/'+h.n+'</b></div>'}).join('')||'<div class="mc-hist"><span>—</span></div>';
 var best=hist.length?Math.round(Math.max.apply(null,hist.map(function(h){return h.s/h.n}))*100):0;
 var sk=streak();
 sec.innerHTML='<div class="container"><div class="mc"><div class="mh"><h2>'+t.my+'</h2><p class="sb">'+t.sub+'</p></div><div class="mc-body"><p class="mc-lab">'+t.cls.toUpperCase()+'</p><div class="mc-chips">'+chips+'</div><div class="mc-grid"><div class="mc-box mc-dq"><h3>❓ '+t.dq+'</h3><div id="mcDqBody">'+(cls?'…':t.pick)+'</div></div><div><div class="mc-box" style="margin-bottom:16px"><div class="mc-streak"><div class="mc-fire">🔥 '+sk+'</div><div><b>'+t.streak+'</b><small>'+(sk?t.keep2:t.keep)+'</small></div></div><div class="mc-week">'+wk()+'</div><div class="mc-stats"><div><b>'+hist.length+'</b><small>'+t.done+'</small></div><div><b>'+best+'%</b><small>'+t.best+'</small></div></div><h3 style="margin:14px 0 6px">'+t.last+'</h3>'+hh+'</div><div class="mc-box"><h3>📝 '+t.tests+'</h3><div class="mc-list" id="mcTests">'+(cls?'…':t.pick)+'</div></div></div></div></div></div></div>';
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
  box.innerHTML='<div class="mc-q">'+esc(q.q)+'</div>'+q.o.map(function(o,k){return '<button class="mc-o" data-k="'+k+'"><i>'+'ABCD'.charAt(k)+'</i><span>'+esc(o)+'</span></button>'}).join('')+'<div id="mcFb"></div>';
  var done=false;
  box.onclick=function(e){var bt=e.target.closest&&e.target.closest('.mc-o');if(!bt||done)return;done=true;var k=+bt.getAttribute('data-k');
   var bs=box.querySelectorAll('.mc-o');bs[q.a].classList.add('ok');if(k!==q.a)bs[k].classList.add('bad');
   document.getElementById('mcFb').innerHTML='<div class="mc-ex"><b>'+(k===q.a?t.ok:t.bad)+'</b> '+t.ex+esc(q.e)+'</div>';
   mark();var f=sec.querySelector('.mc-fire');if(f){f.textContent='🔥 '+streak();var w=sec.querySelector('.mc-week');if(w)w.innerHTML=wk()}};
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
