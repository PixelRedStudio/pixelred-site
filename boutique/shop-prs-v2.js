(()=>{"use strict";
const root=document.documentElement, query=new URLSearchParams(location.search);
const labels={fr:["Mode sombre","Mode clair"],en:["Dark mode","Light mode"],de:["Dunkler Modus","Heller Modus"],es:["Modo oscuro","Modo claro"],it:["Tema scuro","Tema chiaro"],pt:["Modo escuro","Modo claro"],pl:["Tryb ciemny","Tryb jasny"],ru:["Тёмная тема","Светлая тема"],ja:["ダークモード","ライトモード"],ko:["다크 모드","라이트 모드"],zh:["深色模式","浅色模式"]};
let saved;try{saved=localStorage.getItem('prs-theme')}catch{}
let initial=query.get('theme')||saved;
root.dataset.prsTheme=['light','dark'].includes(initial)?initial:'dark';
function sync(){
 const b=document.querySelector('[data-prs-shop-theme]');if(!b)return;
 const light=root.dataset.prsTheme==='light', label=(labels[root.lang]||labels.en)[light?0:1];
 b.textContent=light?'☾':'☀';b.title=label;b.setAttribute('aria-label',label);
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