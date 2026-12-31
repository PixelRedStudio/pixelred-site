(()=>{"use strict";
 const root=document.documentElement;
 const theme=document.querySelector('[data-theme-toggle]');
 const lang=root.lang,menu=document.querySelector('[data-menu]'),nav=document.querySelector('.navlinks');
 const tr=(fr,en)=>lang==='fr'?fr:en;
 function persistTheme(){
   try{localStorage.setItem('prs-theme',root.dataset.theme)}catch{}
   if(location.protocol!=='file:')return;
   const current=new URL(location.href);current.searchParams.set('theme',root.dataset.theme);
   try{history.replaceState(null,'',current.href)}catch{}
   for(const a of document.querySelectorAll('a[href]')){
     if(a.hasAttribute('download')||a.getAttribute('href').startsWith('#'))continue;
     const dest=new URL(a.href,location.href);
     if(dest.protocol==='file:'&&/\.html$/i.test(dest.pathname)){
       dest.searchParams.set('theme',root.dataset.theme);a.href=dest.href;
     }
   }
 }
 function updateTheme(){
   const light=root.dataset.theme==='light';
   if(theme){
     theme.setAttribute('aria-label',light?tr('Activer le mode sombre','Enable dark mode'):tr('Activer le mode clair','Enable light mode'));
     theme.setAttribute('aria-pressed',String(light));
     theme.innerHTML=light?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.4 15.4A9 9 0 0 1 8.6 3.6a9 9 0 1 0 11.8 11.8z"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg>';
   }
 }
 updateTheme();persistTheme();
 // The existing shop, news and game pages read this key.
 try{localStorage.setItem('pixelred-language',lang)}catch{}
 theme?.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='light'?'dark':'light';persistTheme();updateTheme()});
 function closeMenu(focus=false){nav?.classList.remove('open');menu?.setAttribute('aria-expanded','false');menu?.setAttribute('aria-label',tr('Ouvrir le menu','Open menu'));if(focus)menu?.focus()}
 menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?tr('Fermer le menu','Close menu'):tr('Ouvrir le menu','Open menu'));if(open)nav.querySelector('a')?.focus()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav?.classList.contains('open'))closeMenu(true)});
 document.addEventListener('click',e=>{if(nav?.classList.contains('open')&&!nav.contains(e.target)&&!menu.contains(e.target))closeMenu()});
 window.matchMedia('(min-width: 1101px)').addEventListener('change',()=>closeMenu());
 const buttons=[...document.querySelectorAll('[data-filter]')],search=document.querySelector('[data-search]'),cards=[...document.querySelectorAll('[data-product]')],count=document.querySelector('[data-result-count]'),resultLabel=document.querySelector('[data-result-label]'),reset=document.querySelector('[data-reset]'),empty=document.querySelector('[data-empty]');
 let filter='all';
 const normalize=s=>s.toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 function apply(){
   let n=0;const q=normalize(search?.value.trim()||'');
   for(const card of cards){const ok=(filter==='all'||card.dataset.tags.split(' ').includes(filter))&&normalize(card.textContent).includes(q);card.hidden=!ok;if(ok)n++}
   if(empty)empty.hidden=n!==0;if(count)count.textContent=String(n);if(resultLabel)resultLabel.textContent=n===1?tr('projet affiché','project displayed'):tr('projets affichés','projects displayed');
   if(reset)reset.hidden=filter==='all'&&!q;
 }
 function selectFilter(value){filter=value;buttons.forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.filter===value)));apply()}
 buttons.forEach(b=>b.addEventListener('click',()=>selectFilter(b.dataset.filter)));
 search?.addEventListener('input',apply);
 reset?.addEventListener('click',()=>{if(search)search.value='';selectFilter('all');search?.focus()});
 if(buttons.length)apply();
})();
