(function(){
if(document.getElementById('nstcSide'))return;
var L=[['🏠','होम','index.html'],['📝','ऑनलाइन टेस्ट','test.html'],['📚','अध्ययन सामग्री','study-material.html'],['📖','किताबें','books.html'],['ℹ️','हमारे बारे में','about.html'],['❓','सवाल-जवाब','faq.html'],['📞','संपर्क करें','contact.html'],['🔒','गोपनीयता नीति','privacy.html'],['📄','नियम और शर्तें','terms.html'],['⚠️','अस्वीकरण','disclaimer.html'],['👨‍🏫','शिक्षक लॉगिन','sir-panel.html']];
if(!document.querySelector('link[rel=manifest]')){var mf=document.createElement('link');mf.rel='manifest';mf.href='site.webmanifest';document.head.appendChild(mf)}
try{if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js')}catch(e){}
var cur=(location.pathname.split('/').pop()||'index.html');
var st=document.createElement('style');
st.textContent='#nstcBtn{position:fixed;left:12px;bottom:112px;z-index:9998;width:50px;height:50px;border-radius:50%;border:0;background:#0b2948;color:#fff;font-size:24px;box-shadow:0 4px 14px rgba(0,0,0,.35);cursor:pointer}#nstcBg{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:9999;display:none}#nstcBg.o{display:block}#nstcSide{position:fixed;top:0;bottom:0;left:0;width:270px;max-width:82vw;background:#0b2948;color:#fff;z-index:10000;transform:translateX(-105%);transition:transform .25s;overflow-y:auto;font-family:system-ui,"Noto Sans Devanagari",sans-serif}#nstcSide.o{transform:none}#nstcSide h3{margin:0;padding:18px 16px;font-size:15px;color:#f5bd3d;border-bottom:1px solid #ffffff22}#nstcSide a{display:flex;gap:12px;align-items:center;padding:14px 18px;color:#fff;text-decoration:none;font-size:16px;border-left:4px solid transparent}#nstcSide a.on{background:#ffffff1a;border-left-color:#f5bd3d}#nstcSide a:active{background:#ffffff26}';
document.head.appendChild(st);
var b=document.createElement('button');b.id='nstcBtn';b.type='button';b.setAttribute('aria-label','मेन्यू');b.textContent='☰';
var bg=document.createElement('div');bg.id='nstcBg';
var s=document.createElement('div');s.id='nstcSide';
s.innerHTML='<h3>NO.1 SCIENCE TEACHING CENTRE</h3>'+L.map(function(x){return '<a href="'+x[2]+'"'+(x[2]===cur?' class="on"':'')+'><span>'+x[0]+'</span>'+x[1]+'</a>';}).join('');
function t(o){s.classList.toggle('o',o);bg.classList.toggle('o',o);}
b.onclick=function(){t(true)};bg.onclick=function(){t(false)};
document.body.appendChild(bg);document.body.appendChild(s);document.body.appendChild(b);
})();
