
window.onTurnstileSuccess = token => {
 const input=document.querySelector('#turnstile-token');
 if(input) input.value=token;
};
window.onTurnstileExpired = () => {
 const input=document.querySelector('#turnstile-token');
 if(input) input.value='';
};
(() => {
 document.documentElement.classList.add('js');
 if(!document.querySelector('link[rel="icon"]')){
  const icon=document.createElement('link');
  icon.rel='icon';
  icon.type='image/svg+xml';
  icon.href='/assets/favicon.svg';
  document.head.append(icon);
 }
 const menu=document.querySelector('.menu-btn'), links=document.querySelector('.links');
 if(menu&&links) {
   const closeMenu=()=>{links.classList.remove('open');menu.setAttribute('aria-expanded','false')};
   menu.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',open?'true':'false')});
   links.addEventListener('click',event=>{if(event.target.closest('a'))closeMenu()});
   document.addEventListener('keydown',event=>{if(event.key==='Escape'&&links.classList.contains('open')){closeMenu();menu.focus()}});
 }
 const heroArt=document.querySelector('.hero-art');
 if(heroArt&&window.matchMedia('(pointer:fine) and (prefers-reduced-motion: no-preference)').matches){
   heroArt.addEventListener('pointermove',event=>{
     const bounds=heroArt.getBoundingClientRect();
     const x=(event.clientX-bounds.left)/bounds.width-.5;
     const y=(event.clientY-bounds.top)/bounds.height-.5;
     heroArt.style.transform=`perspective(1200px) rotateX(${(-y*3).toFixed(2)}deg) rotateY(${(x*4).toFixed(2)}deg)`;
   });
   heroArt.addEventListener('pointerleave',()=>{heroArt.style.transform=''});
 }
 const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.08}):null;
 if(!io) document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'));
 else
 document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
 if(!document.querySelector('.skip-link')){
  const skip=document.createElement('a');
  skip.className='skip-link';
  skip.href='#main-content';
  skip.textContent=document.documentElement.lang==='fa'?'رفتن به محتوای اصلی':document.documentElement.lang==='ar'?'انتقل إلى المحتوى الرئيسي':document.documentElement.lang==='zh'?'跳到主要内容':document.documentElement.lang==='fr'?'Aller au contenu principal':document.documentElement.lang==='ru'?'Перейти к основному содержимому':'Skip to main content';
  document.body.prepend(skip);
 }
 const main=document.querySelector('main');
 if(main)main.id='main-content';
 if(location.pathname.match(/^\/(en|fa|ar|zh|fr|ru)\/?$/)){
  const locale=document.documentElement.lang||'en';
  const names={en:'HOJAT RADMEHR',fa:'حجت رادمهر',ar:'حجت رادمهر',zh:'霍贾特·拉德梅赫',fr:'HOJAT RADMEHR',ru:'Ходжат Радмехр'};
  const descriptions={
   en:'Independent technology, digital infrastructure and innovation professional.',
   fa:'متخصص مستقل فناوری، زیرساخت دیجیتال و نوآوری.',
   ar:'متخصص مستقل في التكنولوجيا والبنية الرقمية والابتكار.',
   zh:'独立技术、数字基础设施与创新专业人士。',
   fr:'Professionnel indépendant des technologies, de l’infrastructure numérique et de l’innovation.',
   ru:'Независимый специалист в области технологий, цифровой инфраструктуры и инноваций.'
  };
  const schema=document.createElement('script');
  schema.type='application/ld+json';
  schema.textContent=JSON.stringify({
   '@context':'https://schema.org',
   '@type':'Person',
   name:names[locale]||names.en,
   url:'https://hojatradmehr.ir/'+locale+'/',
   description:descriptions[locale]||descriptions.en,
   knowsAbout:['Linux server administration','Digital infrastructure','Artificial intelligence','Financial market analysis','Creative production']
  });
  document.head.append(schema);
 }
 const lang=document.querySelector('#language');
 if(lang) lang.addEventListener('change',()=>{const parts=location.pathname.split('/').filter(Boolean);parts[0]=lang.value;location.href='/'+parts.join('/')+'/'});
 const market=document.querySelector('#market-grid');
 if(market && !['127.0.0.1','localhost'].includes(location.hostname)){fetch('/api/market').then(r=>r.ok?r.json():Promise.reject()).then(data=>{
   const map={bitcoin:'BTC',ethereum:'ETH',binancecoin:'BNB',solana:'SOL',ripple:'XRP'};
   const locale=document.documentElement.lang||undefined;
   Object.entries(map).forEach(([id,sym])=>{const el=document.querySelector('[data-coin="'+id+'"]');if(!el)return;const q=data[id];if(q&&Number.isFinite(q.usd)){el.querySelector('strong').textContent=new Intl.NumberFormat(locale,{style:'currency',currency:'USD',maximumFractionDigits:q.usd<1?5:2}).format(q.usd);el.querySelector('small').textContent='USD · '+(q.change24h>=0?'+':'')+Number(q.change24h||0).toFixed(2)+'% / 24h'}});
   const updated=document.querySelector('#market-updated');
   if(updated) updated.textContent=data.updatedAt?(locale==='fa'?'به‌روزرسانی: ':'Updated ')+new Date(data.updatedAt).toLocaleTimeString(locale):'';
 }).catch(()=>{document.querySelectorAll('[data-coin] strong').forEach(x=>x.textContent='—');const n=document.querySelector('#market-updated');if(n)n.textContent=document.documentElement.lang==='fa'?'داده زنده موقتاً در دسترس نیست':'Live data temporarily unavailable';});}
 const form=document.querySelector('#contact-form');
 if(form) form.addEventListener('submit',async e=>{
   e.preventDefault();
   const btn=form.querySelector('button[type=submit]'),status=document.querySelector('#form-status');
   const turnstile=form.querySelector('[name="turnstileToken"]');
   const slot=form.querySelector('.cf-turnstile');
   if(slot && slot.dataset.sitekey==='YOUR_TURNSTILE_SITE_KEY'){
     status.textContent=document.documentElement.lang==='fa'?'ارسال ایمیل هنوز پیکربندی نشده است. لطفاً از واتساپ استفاده کنید.':document.documentElement.lang==='ar'?'لم يتم تهيئة إرسال البريد بعد. يرجى استخدام واتساب.':document.documentElement.lang==='zh'?'邮件发送尚未配置，请使用 WhatsApp。':document.documentElement.lang==='fr'?'La livraison des messages n’est pas encore configurée. Utilisez WhatsApp.':document.documentElement.lang==='ru'?'Доставка сообщений ещё не настроена. Используйте WhatsApp.':'Email delivery is not configured yet. Please use WhatsApp.';
     return;
   }
   if(turnstile && !turnstile.value){
     status.textContent=document.documentElement.lang==='fa'?'لطفاً تأیید امنیتی را تکمیل کنید.':'Please complete the security verification.';
     return;
   }
   btn.disabled=true;btn.textContent=form.dataset.sending;status.textContent='';
   try{const payload=Object.fromEntries(new FormData(form).entries());const r=await fetch('/api/contact',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(payload)});const d=await r.json();if(!r.ok)throw new Error(d.error||'send_failed');status.textContent=form.dataset.success;form.reset();}
   catch(err){status.textContent=form.dataset.error;}finally{btn.disabled=false;btn.textContent=form.dataset.send;}
 });
})();
