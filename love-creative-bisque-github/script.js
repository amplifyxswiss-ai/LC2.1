const burger=document.getElementById('burger'),menu=document.getElementById('menu');
burger.addEventListener('click',()=>{burger.classList.toggle('on');menu.classList.toggle('open')});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{burger.classList.remove('on');menu.classList.remove('open')}));
document.querySelectorAll('.faq-item').forEach(it=>{const q=it.querySelector('.faq-q'),a=it.querySelector('.faq-a');
  q.addEventListener('click',()=>{const o=it.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i=>{i.classList.remove('open');i.querySelector('.faq-a').style.maxHeight=null});
    if(!o){it.classList.add('open');a.style.maxHeight=a.scrollHeight+'px'}})});
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.1,rootMargin:'0px 0px -50px 0px'});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
const ck=document.getElementById('cookie');
function g(){try{return localStorage.getItem('love_ck')}catch(e){return null}}
function s(v){try{localStorage.setItem('love_ck',v)}catch(e){}}
if(!g())setTimeout(()=>ck.classList.add('show'),1200);
document.getElementById('ck-ok').onclick=()=>{s('ok');ck.classList.remove('show')};
document.getElementById('ck-no').onclick=()=>{s('no');ck.classList.remove('show')};
