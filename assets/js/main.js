(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}function all(s){return [].slice.call(document.querySelectorAll(s));}
function n(x){return x.toLocaleString('en-US');}var A=0;
function rt(){var w=+$('rt-w').value,b=+$('rt-b').value,t=$('rt-t').checked;$('rt-wv').textContent=n(w)+' mm';$('rt-bv').textContent=n(b)+' g';
 var we=t?w:Math.min(w,4000),lvl=we<5000?0:we<10000?1:we<20000?2:3,need=[[1,0],[2,1],[1,2],[3,2]][A],bl=b<8000?0:b<15000?1:b<20000?2:3;
 var R=['Light showers only','Showers and short spells of rain','Steady rain for hours','Heavy, wind-driven rain all day'][lvl],SW=['Gets clammy quickly when you work','Fine at a gentle pace','Copes well with steady effort','Breathes well even when working hard'][bl];
 $('rt-r').textContent=R;$('rt-s').textContent=SW;var ok=lvl>=need[0]&&bl>=need[1],close=lvl>=need[0]-1&&bl>=need[1]-1;$('rt-n').textContent=ok?'Good match':close?'Nearly there':'Under-spec';
 $('rt-x').textContent=!t?'Without taped seams, rain can wick through the stitching, so treat this as showerproof whatever the rating.':!ok&&lvl<need[0]?'For this activity look for a higher hydrostatic head, ideally '+n([5000,15000,10000,20000][A])+' mm or more.':!ok?'You will likely overheat: look for higher breathability, pit zips or a softshell for drier days.':'Keep it performing by washing and refreshing the water repellency regularly.';
 $('rt-m1').style.width=Math.round(we/30000*100)+'%';$('rt-m2').style.width=Math.round(b/30000*100)+'%';
 var d='';for(var k=0;k<6+lvl*6;k++)d+='<i style="left:'+(k*37%100)+'%;animation-duration:'+(.9-lvl*.12)+'s;animation-delay:'+((k*13%10)/10)+'s"></i>';$('rt-drops').innerHTML=d;}
if($('rt-w')){$('rt-w').addEventListener('input',rt);$('rt-b').addEventListener('input',rt);$('rt-t').addEventListener('change',rt);all('#rt-a button').forEach(function(b){b.addEventListener('click',function(){A=+b.dataset.a;all('#rt-a button').forEach(function(x){x.classList.toggle('on',x===b);});rt();});});rt();}
var Rn=1,Wd=1,E=1;function ly(){var t=+$('ly-t').value;$('ly-tv').textContent=(t<0?'−':'')+Math.abs(t)+'°C';var feel=t-Wd*3+E*4-Rn*2,L=[];
 L.push(['Base layer',feel<5?'Long-sleeve merino or synthetic':'Short-sleeve wicking tee','next to skin','#3A4E57']);
 if(feel<0)L.push(['Mid layer','Insulated jacket or thick fleece','warmth','#2C7A7B']);else if(feel<12)L.push(['Mid layer','Light fleece or grid fleece','warmth','#2C7A7B']);
 var shell=Rn===2?'Hardshell, hood up, vents ready':Rn===1?(E===2?'Softshell, with a light hardshell packed':'Lightweight hardshell'):(Wd>=1?'Windshell or softshell':'No shell needed, pack one anyway');L.push(['Outer layer',shell,'weather','#FF5A1F']);
 if(t<3)L.push(['Extras','Hat, gloves and a buff','warmth','#7FC4D6']);
 $('ly-s').innerHTML=L.map(function(l,k){return '<div style="background:'+l[3]+';animation-delay:'+(k*.08)+'s"><small>layer '+(k+1)+' // '+l[2]+'</small><b>'+l[0]+'</b><span>'+l[1]+'</span></div>';}).join('');
 $('ly-x').textContent=E===2?'Start a little cool: you will warm up within ten minutes of climbing.':Rn===2&&t>12?'Warm rain is the hardest test for breathability. Open pit zips and the front zip a little.':'Stop and adjust layers before you get too hot or too cold.';}
function seg(id,fn){all('#'+id+' button').forEach(function(b){b.addEventListener('click',function(){fn(b);all('#'+id+' button').forEach(function(x){x.classList.toggle('on',x===b);});ly();});});}
if($('ly-t')){$('ly-t').addEventListener('input',ly);seg('ly-r',function(b){Rn=+b.dataset.r;});seg('ly-w',function(b){Wd=+b.dataset.w;});seg('ly-e',function(b){E=+b.dataset.e;});ly();}
})();
