(()=>{"use strict";
const root=document.documentElement, query=new URLSearchParams(location.search);
const labels={fr:["Mode sombre","Mode clair"],en:["Dark mode","Light mode"],de:["Dunkler Modus","Heller Modus"],es:["Modo oscuro","Modo claro"],it:["Tema scuro","Tema chiaro"],pt:["Modo escuro","Modo claro"],pl:["Tryb ciemny","Tryb jasny"],ru:["Тёмная тема","Светлая тема"],ja:["ダークモード","ライトモード"],ko:["다크 모드","라이트 모드"],zh:["深色模式","浅色模式"]};
root.dataset.js='true';
let saved;try{saved=localStorage.getItem('prs-theme')}catch{}
let initial=query.get('theme')||saved;
root.dataset.prsTheme=['light','dark'].includes(initial)?initial:'dark';
function sync(){
 const b=document.querySelector('[data-prs-shop-theme]');if(!b)return;
 const light=root.dataset.prsTheme==='light', label=(labels[root.lang]||labels.en)[light?0:1];
 b.innerHTML=light?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.4 15.4A9 9 0 0 1 8.6 3.6a9 9 0 1 0 11.8 11.8z"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg>';b.title=label;b.setAttribute('aria-label',label);
 document.querySelector('meta[name=theme-color]')?.setAttribute('content',light?'#f4f2ee':'#111213');
}
document.addEventListener('DOMContentLoaded',()=>{
 sync();new MutationObserver(sync).observe(root,{attributes:true,attributeFilter:['lang']});
 document.querySelector('[data-prs-shop-theme]')?.addEventListener('click',()=>{
  root.dataset.prsTheme=root.dataset.prsTheme==='light'?'dark':'light';
  try{localStorage.setItem('prs-theme',root.dataset.prsTheme)}catch{}sync();
 });
});
})();