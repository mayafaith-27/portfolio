(function(){
const CASES=[['daviswithmaya.html','DavisWithMaya','5.4M profile views in one month'],['daily.html','Daily UC Davis','1.2M views in the first 30 days'],['story-and-spoon.html','Story & Spoon','A restaurant studio, first client signed']];
const SKIP=/^(cover|hero|credits|stats|next)$/i;
const here=location.pathname.split('/').pop()||'index.html';
const idx=CASES.findIndex(c=>c[0]===here); if(idx<0) return;
const nxt=CASES[(idx+1)%CASES.length], prv=CASES[(idx+CASES.length-1)%CASES.length];
let once=false;
function init(){
  if(document.getElementById('cn-bar')) return true;
  const wrap=[...document.querySelectorAll('div')].find(d=>d.style.position==='fixed'&&d.querySelector('nav'));
  const secs=[...document.querySelectorAll('section[data-screen-label]')].filter(s=>!SKIP.test(s.dataset.screenLabel));
  if(!wrap||secs.length<2) return false;
  const st=document.createElement('style');
  st.textContent=`#cn-bar{display:flex;gap:4px;overflow-x:auto;scrollbar-width:none;padding:8px clamp(16px,3vw,40px);background:oklch(0.97 0.01 60 / 0.92);backdrop-filter:blur(14px);border-bottom:1px solid oklch(0.88 0.01 55);font:600 12.5px 'Public Sans',sans-serif;position:relative}
#cn-bar::-webkit-scrollbar{display:none}
#cn-bar a{flex:0 0 auto;padding:6px 11px;border-radius:100px;color:oklch(0.45 0.02 50);text-decoration:none;white-space:nowrap;transition:background .2s,color .2s}
#cn-bar a:hover{color:oklch(0.2 0.015 50)}
#cn-bar a[aria-current]:not(#x){background:oklch(0.2 0.015 50);color:oklch(0.97 0.01 60)}
#cn-bar .n{font-family:'Bricolage Grotesque',sans-serif;opacity:.6;margin-right:6px}
#cn-bar .nx{margin-left:auto;color:oklch(0.5 0.13 45)}
#cn-prog{position:absolute;left:0;bottom:-1px;height:2px;width:100%;background:oklch(0.56 0.13 45);transform-origin:0 50%;transform:scaleX(0)}
section[data-screen-label]{scroll-margin-top:130px}
#cn-next{display:block;max-width:1200px;margin:clamp(48px,6vw,96px) auto;padding:0 clamp(20px,4vw,40px);text-decoration:none;color:oklch(0.2 0.015 50)}
#cn-next>div{border-top:1px solid oklch(0.85 0.01 55);padding-top:28px;display:flex;justify-content:space-between;align-items:flex-end;gap:24px;flex-wrap:wrap}
#cn-next .k{font:700 11.5px 'Public Sans',sans-serif;letter-spacing:1.8px;color:oklch(0.5 0.02 50)}
#cn-next .t{font:800 clamp(40px,6vw,84px)/0.95 'Bricolage Grotesque',sans-serif;letter-spacing:-0.04em;margin-top:12px;transition:color .25s}
#cn-next .s{font:500 16px 'Public Sans',sans-serif;color:oklch(0.45 0.02 50);margin-top:10px}
#cn-next .a{width:64px;height:64px;border-radius:50%;border:1.5px solid oklch(0.82 0.01 55);display:flex;align-items:center;justify-content:center;font-size:22px;transition:transform .25s,background .25s,color .25s}
#cn-next:hover .t{color:oklch(0.5 0.13 45)}#cn-next:hover .a{transform:translateX(6px);background:oklch(0.2 0.015 50);color:#fff}
@media (max-width:760px){section[data-screen-label]{scroll-margin-top:110px}}`;
  if(!once) document.head.appendChild(st);
  [...wrap.children].forEach(c=>{ if(c.tagName!=='NAV'&&c.id!=='cn-bar') c.style.setProperty('display','none','important'); });
  const bar=document.createElement('div'); bar.id='cn-bar';
  const back=document.createElement('a'); back.href='index.html#work'; back.textContent='← All work'; back.style.cssText='color:oklch(0.2 0.015 50);margin-right:6px;padding-left:0'; bar.appendChild(back);
  const links=secs.map((s,i)=>{ if(!s.id) s.id='ch-'+s.dataset.screenLabel.toLowerCase().replace(/[^a-z0-9]+/g,'-');
    const a=document.createElement('a'); a.href='#'+s.id; a.innerHTML=`<span class="n">${String(i+1).padStart(2,'0')}</span>${s.dataset.screenLabel}`;
    a.onclick=e=>{e.preventDefault(); window.scrollTo({top:s.getBoundingClientRect().top+scrollY-120,behavior:'smooth'});};
    bar.appendChild(a); return a; });
  const nx=document.createElement('a'); nx.className='nx'; nx.href=nxt[0]; nx.textContent='Next: '+nxt[1]+' →'; bar.appendChild(nx);
  const prog=document.createElement('div'); prog.id='cn-prog'; bar.appendChild(prog);
  wrap.appendChild(bar);
  let cur=-1;
  const upd=()=>{ const max=document.documentElement.scrollHeight-innerHeight; prog.style.transform=`scaleX(${max>0?Math.min(1,scrollY/max):0})`;
    let k=-1; secs.forEach((s,i)=>{ if(s.getBoundingClientRect().top<innerHeight*0.4) k=i; });
    if(k!==cur){ links.forEach((a,i)=>i===k?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')); cur=k;
      if(k>=0){ const a=links[k]; bar.scrollTo({left:a.offsetLeft-bar.clientWidth/2+a.offsetWidth/2,behavior:'smooth'}); } } };
  window.__cnUpd=upd; if(!once){ addEventListener('scroll',()=>window.__cnUpd&&window.__cnUpd(),{passive:true}); addEventListener('resize',()=>window.__cnUpd&&window.__cnUpd()); } upd();
  const hasNext=document.querySelector('section[data-screen-label="Next"]');
  if(!hasNext&&!document.getElementById('cn-next')){ const foot=document.querySelector('footer'); const c=document.createElement('a'); c.id='cn-next'; c.href=nxt[0];
    c.innerHTML=`<div><div><div class="k">NEXT CASE STUDY</div><div class="t">${nxt[1].replace('&','&amp;')}</div><div class="s">${nxt[2]}</div></div><div class="a">→</div></div>`;
    foot?foot.parentNode.insertBefore(c,foot):document.body.appendChild(c); }
  if(!once) addEventListener('keydown',e=>{ if(e.target.closest('input,textarea,[contenteditable]')||e.metaKey||e.ctrlKey||e.altKey) return;
    if(e.key==='ArrowRight') location.href=nxt[0]; if(e.key==='ArrowLeft') location.href=prv[0]; });
  once=true; return true;
}
let t; const kick=()=>{ clearTimeout(t); t=setTimeout(init,80); };
new MutationObserver(kick).observe(document.documentElement,{childList:true,subtree:true});
kick();
})();
