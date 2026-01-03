
(function(){
  const btn=document.getElementById('menuBtn');
  const menu=document.getElementById('mobileMenu');
  if(btn && menu){
    btn.addEventListener('click',()=>menu.classList.toggle('hidden'));
    menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu.classList.add('hidden')));
  }
})();

(function(){
  const y=document.getElementById('year');
  if(y) y.textContent=new Date().getFullYear();
})();

(function(){
  const els=[...document.querySelectorAll('.reveal')];
  if(!els.length) return;
  const io=new IntersectionObserver((entries)=>{
    entries.forEach((e)=>{
      if(!e.isIntersecting) return;
      const siblings=[...e.target.parentElement.querySelectorAll('.reveal')];
      const idx=siblings.indexOf(e.target);
      e.target.style.transitionDelay=`${Math.max(0,idx)*120}ms`;
      e.target.classList.add('show');
      io.unobserve(e.target);
    });
  },{threshold:.12});
  els.forEach(el=>io.observe(el));
})();

(function(){
  const els=[...document.querySelectorAll('[data-count]')];
  if(!els.length) return;
  const animate=(el,to)=>{
    const dur=1200, start=performance.now(), from=0;
    const step=(now)=>{
      const p=Math.min((now-start)/dur,1);
      const eased=1-Math.pow(1-p,3);
      el.textContent=Math.floor(from+(to-from)*eased).toLocaleString('en-US');
      if(p<1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io=new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(!e.isIntersecting) return;
      const el=e.target;
      if(el.dataset.done) return;
      el.dataset.done="1";
      animate(el, parseInt(el.dataset.count||"0",10));
    });
  },{threshold:.35});
  els.forEach(el=>io.observe(el));
})();

(function(){
  const slides=[...document.querySelectorAll('[data-hero-slide]')];
  if(!slides.length) return;
  let i=0;
  setInterval(()=>{
    slides.forEach((s,idx)=>s.style.opacity=(idx===i)?"1":"0");
    i=(i+1)%slides.length;
  },5200);
})();

(function(){
  const dict=window.AIW_I18N||{};
  const html=document.documentElement;
  const toggle=document.getElementById('langToggle');
  const toggleM=document.getElementById('langToggleMobile');

  const apply=(lang)=>{
    const pack=dict[lang]||{};
    html.lang=lang;
    html.dir=(lang==="ar")?"rtl":"ltr";
    document.querySelectorAll('[data-i18n]').forEach(el=>{
      const key=el.getAttribute('data-i18n');
      if(pack[key]!=null) el.textContent=pack[key];
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(el=>{
      const key=el.getAttribute('data-i18n-ph');
      if(pack[key]!=null) el.setAttribute('placeholder',pack[key]);
    });
    if(toggle) toggle.textContent=(lang==="ar")?"EN":"AR";
    if(toggleM) toggleM.textContent=(lang==="ar")?"EN":"AR";
    localStorage.setItem('aiw_lang',lang);
  };

  const current=localStorage.getItem('aiw_lang')||'ar';
  apply(current);

  const flip=()=>apply((html.lang==="ar")?"en":"ar");
  if(toggle) toggle.addEventListener('click',flip);
  if(toggleM) toggleM.addEventListener('click',flip);
})();
