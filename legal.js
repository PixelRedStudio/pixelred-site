(()=>{"use strict";
// Legal pages hold the 11 languages in one file: show the chosen one. Without JavaScript they all stay visible.
const root=document.documentElement,select=document.querySelector('#language'),flag=document.querySelector('#language-flag'),sections=[...document.querySelectorAll('.legal-section')];
const find=id=>sections.find(s=>s.id===id);
function show(lang){
 for(const s of sections)s.classList.toggle('on',s.id===lang);
 root.lang=lang;select.value=lang;flag.src=flag.src.replace(/\w+\.svg$/,lang+'.svg');
 const d=find(lang).dataset;document.querySelector('.skip-link').textContent=d.skip;
 for(const [page,text] of [['privacy-studio',d.privacy],['mentions-legales',d.legal]]){const a=document.querySelector('body>footer a[href*="'+page+'"]');a.textContent=text;a.href=a.href.replace(/#.*$/,'')+'#'+lang}
 document.title=find(lang).querySelector('h1').textContent+' | PixelRed Studio';
}
let saved;try{saved=localStorage.getItem('pixelred-language')}catch{}
const wanted=()=>[location.hash.slice(1),new URLSearchParams(location.search).get('lang'),saved].find(find)||'fr';
show(wanted());
addEventListener('hashchange',()=>{if(find(location.hash.slice(1))){show(wanted());scrollTo(0,0)}});
select.addEventListener('change',()=>{try{localStorage.setItem('pixelred-language',select.value)}catch{}history.replaceState(null,'','#'+select.value);show(select.value)});
})();
