// Datos provisionales. Usar indicativo y número sin espacios.
const whatsapp = "";
const categorias = [
  ["Iniciación","6 a 9 años","80.000"],
  ["Infantil","10 a 13 años","90.000"],
  ["Juvenil","14 a 17 años","100.000"]
];
const $ = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];

// Letras de exhibición trazadas según la guía de marca. Cada glifo mide 60 × 100.
const glyphs = {
 Z:"M2 0H58V15L23 84H41V70H58V100H1V85L36 16H19V29H2Z",
 J:"M10 0H60V16H54V88L42 100H12L1 89V60H19V83H35V16H10Z",
 P:"M0 0H47L58 11V55L47 66H25V84H32V100H0V84H6V16H0ZM25 16V49H39V16Z",
 Q:"M2 11L13 0H47L58 11V86L50 94L61 102L49 114L33 100H13L2 89ZM21 17V83H39V17Z",
 V:"M0 0H28V16H22L32 74L41 16H35V0H63V16H59L42 100H20L4 16H0Z",
 F:"M0 0H58V30H41V16H25V42H49V59H25V84H32V100H0V84H6V16H0Z",
 ".":"M1 80H21V100H1Z",
 A:"M1 100V84H6L19 16H12V0H43L57 84H62V100H34V84H39L37 72H24L22 84H27V100ZM26 56H35L30 22Z",
 B:"M0 0H47L58 11V41L50 49L59 58V89L48 100H0V84H6V16H0ZM25 16V41H39V16ZM25 57V84H40V57Z",
 C:"M58 37H39V17H21V83H39V63H58V89L47 100H13L2 89V11L13 0H47L58 11Z",
 D:"M0 0H47L59 12V88L47 100H0V84H6V16H0ZM25 16V84H40V16Z",
 E:"M0 0H58V30H41V16H25V41H48V57H25V84H41V70H58V100H0V84H6V16H0Z",
 G:"M58 32H39V17H21V83H39V61H30V45H58V100H45L43 94L36 100H13L2 89V11L13 0H47L58 11Z",
 H:"M0 0H27V16H22V41H38V16H33V0H60V16H56V84H60V100H33V84H38V57H22V84H27V100H0V84H4V16H0Z",
 I:"M0 0H33V16H26V84H33V100H0V84H7V16H0Z",
 K:"M0 0H27V16H22V41L38 16H33V0H61V16H57L39 45L57 84H62V100H33V84H38L26 60L22 66V84H27V100H0V84H4V16H0Z",
 L:"M0 0H32V16H25V84H40V65H58V100H0V84H6V16H0Z",
 M:"M0 0H26L38 48L50 0H76V16H71V84H76V100H49V84H54V38L42 82H33L22 38V84H27V100H0V84H5V16H0Z",
 N:"M0 0H23L42 55V16H36V0H63V16H58V100H41L21 44V84H27V100H0V84H5V16H0Z",
 O:"M2 11L13 0H47L58 11V89L47 100H13L2 89ZM21 17V83H39V17Z",
 R:"M0 0H47L58 11V51L48 61L57 84H62V100H40L27 62H24V84H29V100H0V84H5V16H0ZM24 16V45H39V16Z",
 S:"M58 32H39V16H21V38L48 44L58 54V89L47 100H13L2 89V68H21V84H39V61L12 55L2 45V11L13 0H47L58 11Z",
 T:"M0 0H60V33H45V16H39V84H46V100H14V84H21V16H15V33H0Z",
 U:"M0 0H27V16H23V83H37V16H33V0H60V16H56V89L45 100H15L4 89V16H0Z"
};
for(const el of all('.type')){
  const label=el.textContent;
  let x=0, paths='';
  for(const ch of label){
    if(ch===' '){x+=24;continue}
    const base=ch.normalize('NFD')[0];
    paths+='<path transform="translate('+x+' 0)" d="'+glyphs[base]+(ch!==base?' M20 -6L31 -22H52L34 -6Z':'')+'"/>';
    x+=({"." :22,M:76,I:33,N:63}[base]||60)+5;
  }
  el.innerHTML='<span class="sr-only">'+label+'</span><svg aria-hidden="true" viewBox="0 0 '+(x-5)+' 100" preserveAspectRatio="none" fill="currentColor" fill-rule="evenodd">'+paths+'</svg>';
}
const menu=$('#menu');
function setMenu(open){
  menu.setAttribute('aria-expanded',open);
  menu.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú');
  $('#links').classList.toggle('open',open);
}
menu.onclick=()=>{
  const open=menu.getAttribute('aria-expanded')!=='true';
  setMenu(open);
  if(open) $('#links a').focus({preventScroll:true});
};
document.addEventListener('focusin',e=>{
  if(!e.target.closest('#links,#menu')) setMenu(false);
});
matchMedia('(max-width:960px)').addEventListener('change',()=>setMenu(false));
document.addEventListener('click',e=>{if(!menu.contains(e.target)) setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape' && menu.getAttribute('aria-expanded')==='true'){setMenu(false);menu.focus()}});
const dialog=$('dialog');
all('[data-image],[data-video]').forEach(b=>b.onclick=()=>{
  const item=b.hasAttribute('data-image')?b.querySelector('img').cloneNode():document.createElement('video');
  $('dialog div').replaceChildren(item);
  dialog.setAttribute('aria-label',item.alt || 'Video de entrenamiento');
  dialog.showModal();
  if(item.tagName==='VIDEO'){
    item.src='assets/club.mp4';item.controls=true;item.playsInline=true;item.play().catch(()=>{});
  }
});
dialog.onclick=e=>{if(e.target===dialog||e.target.closest('button'))dialog.close()};
dialog.onclose=()=>{
  if(dialog.open)return;
  $('dialog video')?.pause();
  $('dialog div').replaceChildren();
};
const select=$('#group'), message=$('#message');
let draft='';
function updateMessage(){
  if(message.value.trim() && message.value!==draft) return;
  draft=message.value='Hola, Dragones DC. Quiero asistir a una práctica'+(select.selectedIndex?' en la categoría '+select.value:'')+'. ¿Me confirman los horarios, la mensualidad y los cupos disponibles?';
}
categorias.forEach(([name,age,price],i)=>{
  select.add(new Option(name,name));
  const link=document.createElement('a');
  link.href='#contacto';
  link.innerHTML='<strong>'+name+'</strong><span>'+age+'</span><span>$'+price+' / mes</span><i data-lucide="arrow-up-right"></i>';
  link.onclick=()=>{select.selectedIndex=i+1;updateMessage()};
  $('#groups').append(link);
});
select.onchange=updateMessage;
updateMessage();
if(whatsapp)$('#hint').textContent='WhatsApp +'+whatsapp;
$('form').onsubmit=e=>{
  e.preventDefault();
  window.open('https://wa.me/'+whatsapp+'?text='+encodeURIComponent(message.value),'_blank','noopener');
};
lucide.createIcons({attrs:{'aria-hidden':'true'}});
for(const template of all('template')){
  const icon=template.content.querySelector('i');
  const source=document.querySelector('svg[data-lucide="'+icon.dataset.lucide+'"]');
  if(source)icon.replaceWith(source.cloneNode(true));
}
all('[data-info]').forEach(trigger=>trigger.onclick=()=>{
  const article=document.getElementById(trigger.dataset.info).content.cloneNode(true);
  dialog.setAttribute('aria-label',article.querySelector('h2').textContent);
  $('dialog div').replaceChildren(article);
  if(trigger.closest('nav') && menu.offsetWidth)menu.focus({preventScroll:true});
  dialog.showModal();
  $('dialog a').onclick=()=>dialog.close();
});

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ignoreMobileResize:true});
const root=document.documentElement;
gsap.matchMedia().add('(prefers-reduced-motion: no-preference)',()=>{
  const finish=()=>root.classList.remove('opening');
  if(root.classList.contains('opening')){
    const ink=all('.signature path');
    ink.forEach(path=>{
      const length=path.getTotalLength();
      gsap.set(path,{strokeDasharray:length,strokeDashoffset:length});
    });
    gsap.set('.signature',{opacity:1});
    gsap.timeline({defaults:{ease:'power3.out'},onInterrupt:finish})
      .fromTo('.intro > *, .player img',{opacity:0,y:40},{opacity:1,y:0,duration:.64,stagger:.06},0)
      .to(ink,{strokeDashoffset:0,duration:.68,stagger:.35,ease:'power1.inOut'},.48)
      .call(finish)
      .set('.intro > *, .player img, .signature',{clearProps:'opacity,transform'});
  }
  gsap.to('.player',{
    yPercent:()=>matchMedia('(max-width:640px)').matches?-4:-9,ease:'none',
    scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',invalidateOnRefresh:true,scrub:true}
  });
  for(const section of all('main > section:not(.hero)')){
    const parts=section.querySelectorAll('.reveal');
    const items=parts.length ? parts : section.children;
    if(section.matches(':target') || section.getBoundingClientRect().bottom<0)continue;
    ScrollTrigger.batch(Array.from(items),{
      start:'top bottom+=50',once:true,interval:.055,
      onEnter:batch=>gsap.fromTo(batch,{opacity:0,y:50},{
        opacity:1,y:0,duration:.62,stagger:.085,ease:'power3.out',clearProps:'opacity,transform'
      })
    });
    gsap.set(items,{opacity:0,y:50});
  }
  for(const el of all('[data-count]')){
    const value={n:0},total=Number(el.dataset.count);
    const render=()=>el.textContent=Math.round(value.n).toLocaleString('es-CO');
    render();
    gsap.to(value,{n:total,duration:1.3,ease:'power2.out',onUpdate:render,
      scrollTrigger:{trigger:el,start:'top 95%',once:true}});
  }
  return ()=>{
    finish();
    all('[data-count]').forEach(el=>el.textContent=Number(el.dataset.count).toLocaleString('es-CO'));
  };
});

