
window.onTurnstileSuccess = token => {
 const input=document.querySelector('#turnstile-token');
 if(input) input.value=token;
};
window.onTurnstileExpired = () => {
 const input=document.querySelector('#turnstile-token');
 if(input) input.value='';
};
(() => {
 const menu=document.querySelector('.menu-btn'), links=document.querySelector('.links');
 if(menu&&links) menu.addEventListener('click',()=>{links.classList.toggle('open');menu.setAttribute('aria-expanded',links.classList.contains('open')?'true':'false')});
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.08});
 document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
 const lang=document.querySelector('#language');
 if(lang) lang.addEventListener('change',()=>{const parts=location.pathname.split('/').filter(Boolean);parts[0]=lang.value;location.href='/'+parts.join('/')+'/'});
 const market=document.querySelector('#market-grid');
 if(market){fetch('/api/market').then(r=>r.ok?r.json():Promise.reject()).then(data=>{
   const map={bitcoin:'BTC',ethereum:'ETH',binancecoin:'BNB',solana:'SOL',ripple:'XRP'};
   Object.entries(map).forEach(([id,sym])=>{const el=document.querySelector('[data-coin="'+id+'"]');if(!el)return;const q=data[id];if(q&&Number.isFinite(q.usd)){el.querySelector('strong').textContent=new Intl.NumberFormat(undefined,{style:'currency',currency:'USD',maximumFractionDigits:q.usd<1?5:2}).format(q.usd);el.querySelector('small').textContent='USD · '+(q.change24h>=0?'+':'')+Number(q.change24h||0).toFixed(2)+'% / 24h'}});
   document.querySelector('#market-updated').textContent=data.updatedAt?'Updated '+new Date(data.updatedAt).toLocaleTimeString():'';
 }).catch(()=>{document.querySelectorAll('[data-coin] strong').forEach(x=>x.textContent='—');const n=document.querySelector('#market-updated');if(n)n.textContent='Live data temporarily unavailable';});}
 const form=document.querySelector('#contact-form');
 if(form) form.addEventListener('submit',async e=>{e.preventDefault();const btn=form.querySelector('button[type=submit]'),status=document.querySelector('#form-status');btn.disabled=true;btn.textContent=form.dataset.sending;status.textContent='';
   try{const payload=Object.fromEntries(new FormData(form).entries());const r=await fetch('/api/contact',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(payload)});const d=await r.json();if(!r.ok)throw new Error(d.error||'send_failed');status.textContent=form.dataset.success;form.reset();}
   catch(err){status.textContent=form.dataset.error;}finally{btn.disabled=false;btn.textContent=form.dataset.send;}
 });
})();
