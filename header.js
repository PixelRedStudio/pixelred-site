(()=>{"use strict";
// Shared site header: the same menu, languages and labels on every page. bandeau.py reads the labels below.
const labels=/*labels*/{
"fr":{"produits":"Catalogue","gaming":"Gaming","software":"Logiciels","ai":"IA","lab":"Lab","actualites":"Actualités","boutique":"Boutique","beta":"Bêta-tests","studio":"Le studio","nav":"Navigation principale","home":"Accueil","language":"Langue","open":"Ouvrir le menu","close":"Fermer le menu","dark":"Activer le mode sombre","light":"Activer le mode clair"},
"en":{"produits":"Catalogue","gaming":"Gaming","software":"Software","ai":"AI","lab":"Lab","actualites":"News","boutique":"Store","beta":"Beta testing","studio":"Studio","nav":"Main navigation","home":"Home","language":"Language","open":"Open menu","close":"Close menu","dark":"Enable dark mode","light":"Enable light mode"},
"de":{"produits":"Katalog","gaming":"Gaming","software":"Software","ai":"KI","lab":"Lab","actualites":"News","boutique":"Shop","beta":"Betatests","studio":"Studio","nav":"Hauptnavigation","home":"Startseite","language":"Sprache","open":"Menü öffnen","close":"Menü schließen","dark":"Dunkler Modus","light":"Heller Modus"},
"es":{"produits":"Catálogo","gaming":"Juegos","software":"Software","ai":"IA","lab":"Lab","actualites":"Noticias","boutique":"Tienda","beta":"Pruebas beta","studio":"El estudio","nav":"Navegación principal","home":"Inicio","language":"Idioma","open":"Abrir el menú","close":"Cerrar el menú","dark":"Modo oscuro","light":"Modo claro"},
"it":{"produits":"Catalogo","gaming":"Giochi","software":"Software","ai":"IA","lab":"Lab","actualites":"Notizie","boutique":"Negozio","beta":"Test beta","studio":"Lo studio","nav":"Navigazione principale","home":"Home","language":"Lingua","open":"Apri il menu","close":"Chiudi il menu","dark":"Tema scuro","light":"Tema chiaro"},
"pt":{"produits":"Catálogo","gaming":"Jogos","software":"Software","ai":"IA","lab":"Lab","actualites":"Notícias","boutique":"Loja","beta":"Testes beta","studio":"O estúdio","nav":"Navegação principal","home":"Início","language":"Idioma","open":"Abrir o menu","close":"Fechar o menu","dark":"Modo escuro","light":"Modo claro"},
"pl":{"produits":"Katalog","gaming":"Gry","software":"Programy","ai":"AI","lab":"Lab","actualites":"Aktualności","boutique":"Sklep","beta":"Beta","studio":"Studio","nav":"Nawigacja główna","home":"Strona główna","language":"Język","open":"Otwórz menu","close":"Zamknij menu","dark":"Tryb ciemny","light":"Tryb jasny"},
"ru":{"produits":"Каталог","gaming":"Игры","software":"Программы","ai":"ИИ","lab":"Lab","actualites":"Новости","boutique":"Магазин","beta":"Бета","studio":"Студия","nav":"Главное меню","home":"Главная","language":"Язык","open":"Открыть меню","close":"Закрыть меню","dark":"Тёмная тема","light":"Светлая тема"},
"ja":{"produits":"カタログ","gaming":"ゲーム","software":"ソフト","ai":"AI","lab":"Lab","actualites":"ニュース","boutique":"ストア","beta":"ベータ","studio":"スタジオ","nav":"メインナビゲーション","home":"ホーム","language":"言語","open":"メニューを開く","close":"メニューを閉じる","dark":"ダークモード","light":"ライトモード"},
"ko":{"produits":"카탈로그","gaming":"게임","software":"소프트웨어","ai":"AI","lab":"Lab","actualites":"소식","boutique":"스토어","beta":"베타","studio":"스튜디오","nav":"주 메뉴","home":"홈","language":"언어","open":"메뉴 열기","close":"메뉴 닫기","dark":"다크 모드","light":"라이트 모드"},
"zh":{"produits":"产品","gaming":"游戏","software":"软件","ai":"AI","lab":"Lab","actualites":"新闻","boutique":"商店","beta":"测试","studio":"工作室","nav":"主导航","home":"首页","language":"语言","open":"打开菜单","close":"关闭菜单","dark":"深色模式","light":"浅色模式"}
}/*end*/;
const root=document.documentElement,base=new URL('.',document.currentScript.src).href;
const header=document.querySelector('.topbar'),nav=header.querySelector('.navlinks'),menu=header.querySelector('[data-menu]'),select=header.querySelector('#language');
const t=()=>labels[root.lang]||labels.en;
// French is at the root, every other language in its own folder.
function target(key,lang){
 if(key==='boutique'||key==='actualites')return key+'/?lang='+lang;
 if(lang==='fr')return key?key+'/':'?lang=fr';
 return lang+'/'+(key?key+'/':'');
}
function setMenu(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?t().close:t().open)}
function render(){
 const lang=labels[root.lang]?root.lang:'en';
 for(const a of nav.querySelectorAll('[data-nav]')){a.textContent=labels[lang][a.dataset.nav];a.href=base+target(a.dataset.nav,lang)}
 const brand=header.querySelector('.brand');brand.href=base+target('',lang);brand.setAttribute('aria-label','PixelRed Studio – '+labels[lang].home);
 nav.setAttribute('aria-label',labels[lang].nav);select.setAttribute('aria-label',labels[lang].language);setMenu(nav.classList.contains('open'));
}
// The footer comes after this script: give its links the language of the page.
function footer(){
 const lang=labels[root.lang]?root.lang:'en';
 for(const a of document.querySelectorAll('body>footer a')){
  if(/\/(privacy-studio|mentions-legales)\.html$/.test(a.pathname))a.hash=lang;
  else if(a.href===base||a.dataset.home){a.dataset.home='1';a.href=base+target('',lang)}
 }
}
addEventListener('DOMContentLoaded',()=>{footer();new MutationObserver(footer).observe(root,{attributes:true,attributeFilter:['lang']})});
if(select.hasAttribute('data-page-languages')){
 // One address per language: the menu opens the matching page.
 const current=select.value=root.lang;
 select.addEventListener('change',()=>location.assign(select.selectedOptions[0].dataset.href));
 addEventListener('pageshow',()=>{select.value=current});
}else{render();new MutationObserver(render).observe(root,{attributes:true,attributeFilter:['lang']})}
menu.addEventListener('click',()=>{setMenu(!nav.classList.contains('open'));if(nav.classList.contains('open'))nav.querySelector('a').focus()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){setMenu(false);menu.focus()}});
document.addEventListener('click',e=>{if(nav.classList.contains('open')&&!nav.contains(e.target)&&!menu.contains(e.target))setMenu(false)});
matchMedia('(min-width: 1181px)').addEventListener('change',()=>setMenu(false));
})();
