// Générateur d'annonce de lot : tout se passe dans le navigateur, seul l'usage du bouton Copier est compté, jamais le texte.
(()=>{'use strict';
 const root=document.querySelector('[data-tool]'),t=JSON.parse(root.dataset.tool),form=root.querySelector('form'),f=form.elements;
 const out={rt:document.getElementById('rt'),rd:document.getElementById('rd')},status=root.querySelector('[data-status]');
 const page=document.documentElement.lang,codes={fr:'FR',en:'EN',ja:'JP',de:'DE',es:'ES',it:'IT',pt:'PT',ko:'KR',zh:'CN'};
 const names=new Intl.DisplayNames([page],{type:'language'}),name=l=>{const n=names.of(l);return n[0].toLocaleUpperCase(page)+n.slice(1)};
 for(const l of Object.keys(codes))f.lang.add(new Option(name(l),l,false,l===(codes[page]?page:'en')));
 f.lang.add(new Option(t.any,''));
 function compose(){
  const n=Math.max(2,Math.min(9999,parseInt(f.n.value,10)||2)),sets=f.sets.value.trim()||t.mixed,lang=f.lang.value,cards=f.cards.value.split('\n').map(x=>x.trim()).filter(Boolean),price=f.price.value.trim(),head=t.tt.replace('{n}',n);
  out.rt.textContent=[head+(lang?' '+codes[lang]:''),sets,f.state.value,cards[0]].filter(Boolean).join(' – ');
  const blocks=[head,[t.ol+f.lang.selectedOptions[0].text,t.os+sets,t.oe+f.state.value].join('\n')];
  if(cards.length)blocks.push(t.oc+'\n'+cards.map(c=>'- '+c).join('\n'));
  if(price)blocks.push(t.op+price);
  blocks.push([f.sleeve.checked&&t.osl,f.ship.checked&&t.osh,t.oph].filter(Boolean).join('\n'));
  out.rd.textContent=blocks.join('\n\n');
 }
 form.addEventListener('input',compose);form.addEventListener('change',compose);compose();
 for(const b of root.querySelectorAll('[data-copy]'))b.addEventListener('click',async()=>{
  const node=out[b.dataset.copy];
  try{await navigator.clipboard.writeText(node.textContent)}catch{const r=document.createRange();r.selectNodeContents(node);const s=getSelection();s.removeAllRanges();s.addRange(r);if(!document.execCommand('copy'))return}
  b.textContent=t.ok;status.textContent=t.ok;setTimeout(()=>{b.textContent=t.copy;status.textContent=''},1800);
  window.goatcounter?.count?.({path:'outil-annonce-copie',title:'Annonce copiée',event:true});
 });
})();
