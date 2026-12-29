// Each dot corresponds to one of the 60 main simulation runs.
(() => {
  const dots=Array.from({length:60},()=>document.createElement('i'));
  const field=document.querySelector('.dots');
  field.append(...dots);
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  const header=document.querySelector('header');
  const sections=[...document.querySelectorAll('nav a')].map(link=>({link,section:document.querySelector(link.hash)}));
  const captions=[...document.querySelectorAll('.storyCopy,.passageText,.fungyText')];
  const cards=[...document.querySelectorAll('.artwork,.gameImage,.filmVisual')].map(node=>{
    const state={node,x:0,y:0,dir:node.closest('.puzzle,.even')?1:-1};
    node.addEventListener('pointermove',e=>{
      if(media.matches||e.pointerType==='touch')return;
      const r=node.getBoundingClientRect();
      state.x=(e.clientX-r.left)/r.width-.5;
      state.y=(e.clientY-r.top)/r.height-.5;
      schedule();
    });
    node.addEventListener('pointerleave',()=>{state.x=state.y=0;schedule()});
    return state;
  });
  let pending=false;
  let lit=false;
  dots.forEach((dot,i)=>dot.style.transitionDelay=(i*5)+'ms');
  function schedule(){
    if(!pending){pending=true;requestAnimationFrame(frame)}
  }
  function frame(){
    pending=false;
    const h=innerHeight,total=Math.max(1,document.documentElement.scrollHeight-h);
    const progress=Math.max(0,Math.min(1,scrollY/total));
    const motion=media.matches?0:1;
    const offset=el=>{
      const r=el.getBoundingClientRect();
      return Math.max(-1,Math.min(1,(r.top+r.height/2-h/2)*2/(h+r.height)))*motion;
    };
    const points=cards.map(c=>offset(c.node));
    const values=captions.map(offset);
    const light=media.matches||field.getBoundingClientRect().top<h;
    const active=sections.filter(({section})=>section.getBoundingClientRect().top<h*.37||progress>.997).pop();
    for(const item of sections){
      if(item===active)item.link.setAttribute('aria-current','location');
      else item.link.removeAttribute('aria-current');
    }
    header.style.setProperty('--progress',progress*motion);
    cards.forEach(({node,x,y,dir},i)=>{
      node.style.setProperty('--depth',points[i]*-38+'px');
      node.style.setProperty('--ry',(points[i]*dir*14+x*16*motion)+'deg');
      node.style.setProperty('--rx',(points[i]*7-y*13*motion)+'deg');
    });
    captions.forEach((c,i)=>c.style.setProperty('--shift',values[i]*22+'px'));
    if(!lit){field.style.setProperty('--light',light?1:.25);lit=light}
  }
  for(const key of ['scroll','resize','load'])window.addEventListener(key,schedule,{passive:true});
  media.addEventListener('change',schedule);
  schedule();
})();

