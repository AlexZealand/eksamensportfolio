document.documentElement.classList.add('js');

const toggle=document.querySelector('.menu-toggle');
const menu=document.querySelector('.mobile-menu');

if(toggle&&menu){
  const links=[...menu.querySelectorAll('a')];
  const setOpen=open=>{
    toggle.setAttribute('aria-expanded',String(open));
    toggle.setAttribute('aria-label',open?'Luk menu':'Åbn menu');
    menu.classList.toggle('open',open);
    menu.setAttribute('aria-hidden',String(!open));
    links.forEach(link=>link.tabIndex=open?0:-1);
    if(!open)toggle.focus();
  };
  setOpen(false);
  toggle.addEventListener('click',()=>setOpen(toggle.getAttribute('aria-expanded')!=='true'));
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true')setOpen(false);
  });
  links.forEach(link=>link.addEventListener('click',()=>setOpen(false)));
}

const revealTargets=document.querySelectorAll('main > section:not(.hero):not(.case-hero):not(.page-section), main > footer, .project-card');
revealTargets.forEach(element=>element.classList.add('scroll-reveal'));

if('IntersectionObserver' in window){
  const revealObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(!entry.isIntersecting)return;
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    });
  },{threshold:0.12});
  revealTargets.forEach(element=>revealObserver.observe(element));
}else{
  revealTargets.forEach(element=>element.classList.add('is-visible'));
}

if(document.body.classList.contains('home')){
  const backToTop=document.createElement('button');
  backToTop.className='back-to-top';
  backToTop.type='button';
  backToTop.setAttribute('aria-label','Til toppen');
  backToTop.innerHTML='&uarr;';
  document.body.append(backToTop);

  const intro=document.querySelector('.hero');
  const updateBackToTop=()=>backToTop.classList.toggle('is-visible',window.scrollY>=(intro?.offsetHeight||0));
  window.addEventListener('scroll',updateBackToTop,{passive:true});
  backToTop.addEventListener('click',()=>{
    window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
    updateBackToTop();
  });
  updateBackToTop();
}
