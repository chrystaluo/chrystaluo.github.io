(() => {
  'use strict';
  const $ = sel => document.querySelector(sel);
  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if(tag==='img'){node.loading='lazy';node.decoding='async'}
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  };
  function icon(id) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    const use = document.createElementNS(ns, 'use');
    svg.setAttribute('aria-hidden','true');
    svg.append(use);
    use.setAttribute('href','#'+id);
    return svg;
  }
  const { PROFILE, PROJECTS, ADDITIONS } = window;
  const num = n => String(n).padStart(2,'0');
  const projects = PROJECTS.filter(p=>p.published!==false).map((p,i)=>({
    ...p, number:num(i+1), media:[...(ADDITIONS?.[p.id] || []), ...(p.media || [])]
  }));
  $('#bio').textContent = PROFILE.intro;
  PROFILE.about.forEach(p=>$('#aboutText').append(el('p','',p)));
  document.querySelectorAll('[data-link]').forEach(a=>a.href=PROFILE[a.dataset.link]);
  const email=$('#copyEmail');
  const address=email?.dataset.email.trim();
  if(address)$('#contactNote').textContent='';
  if(address){
    email.disabled=false;
    email.onclick=async()=>{
      try{
        await navigator.clipboard.writeText(address);
        $('#contactNote').textContent='Email copied.';
      }catch{
        $('#contactNote').textContent=address;
      }
    };
  }
  const field = $('#field'), dialog = $('#case');
  const categories = [...new Set(projects.map(p=>p.category))].sort((a,b)=>a.localeCompare(b,'en'));
  const search=$('#query');
  categories.forEach(value=>field.add(new Option(value,value)));
  // Only explicitly approved stills can appear outside the details view.
  const getCover = p => p.media.find(m=>m.type==='image' && m.cover);
  const featured = projects.find(p=>p.media.some(m=>m.type==='image' && m.feature));
  if(featured) {
    const item=featured.media.find(m=>m.type==='image' && m.feature);
    const btn=$('#feature'), img=el('img');
    img.src=item.src;
    img.alt=item.caption||featured.title;
    const text=el('span','card-title',featured.title);
    text.append(icon('ext'));
    btn.append(img,text);
    btn.hidden=false;
    btn.onclick=()=>{lastCard=btn;show(featured,projects)};
  }
  let gallery = false;
  let order = projects;
  let lastCard;
  function projectLink(p) {
    const button=el('button','related',p.title);
    button.setAttribute('aria-haspopup','dialog');
    button.append(icon('ext'));
    button.onclick=()=>{lastCard=button;show(p,projects)};
    return button;
  }
  function appendLinks(host,links,cls='') {
    for(const [name,url] of links||[]){
      const link=el('a',cls,name);
      link.href=url.trim();
      if(!/^https?:\/\//i.test(url.trim())||!link.hostname||!name.trim())continue;
      link.target='_blank';
      link.rel='noopener noreferrer';
      link.append(icon('ext'));
      host.append(link);
    }
  }
  const history=$('#history'), menu=$('.disciplines');
  const roles=PROFILE.experience.map((job,index)=>{
    const row=el('div','job');
    row.dataset.jobIndex=index;row.id='role-'+index;
    const related=el('div','relatedWork');
    for(const id of job.projects) {
      const project=projects.find(item=>item.id===id);
      if(project) related.append(projectLink(project));
    }
    appendLinks(related,job.links,'related');
    row.append(el('span','jobDates',job.dates),el('h4','',job.role),el('p','org',job.org));
    row.insertAdjacentHTML('beforeend',roleFacts(job));
    if(job.work?.trim()) row.append(el('p','duties',job.work));
    if(related.children.length) row.append(related);
    row.insertAdjacentHTML('beforeend',otherRoles(PROFILE,job));
    return {row,group:job.group};
  });
  const groups=PROFILE.groups.filter(name=>roles.some(role=>role.group===name)).map(name=>{
    const section=el('section','roleGroup');
    section.append(el('h3','',name));
    const {main,more:older}=experienceSections(PROFILE,name);
    const rowFor=job=>roles[PROFILE.experience.indexOf(job)].row;
    if(older.length&&main.length)section.append(el('p','selectedRoles','Selected experience'));
    main.forEach(job=>section.append(rowFor(job)));
    if(older.length){
      const details=el('details');
      details.append(el('summary','', 'Other experience ('+older.length+')'));
      older.forEach(job=>details.append(rowFor(job)));
      section.append(details);
    }
    history.append(section);
    return {section,name};
  });
  const current=el('div','srOnly');
  current.setAttribute('role','status');
  menu.after(current);
  function selectRoles(selected) {
    for(const btn of menu.children)btn.setAttribute('aria-pressed',String(selected===btn));
    const group=selected.dataset.group;
    groups.forEach(g=>g.section.hidden=!!group&&group!==g.name);
    current.textContent=(group||'All experience')+' · '+roles.filter(r=>!group||group===r.group).length+' roles';
  }
  for(const group of ['',...groups.map(g=>g.name)]) {
    const button=el('button','disciplineFilter',group||'All experience');
    button.append(el('span','total',num(roles.filter(r=>!group||r.group===group).length)));
    button.dataset.group=group;
    button.setAttribute('aria-controls','history');
    button.onclick=()=>{
      selectRoles(button);
      if($('#experience').getBoundingClientRect().top<0)$('#experience').scrollIntoView({behavior:'instant'});
    };
    menu.append(button);
  }
  selectRoles(menu.firstElementChild);
  function cover(item,title) {
    const frame = el('span','image');
    const still=el('img');
    still.alt=item.caption||title;
    still.onerror=()=>{frame.hidden=true};
    still.src=item.src;
    frame.append(still);
    return frame;
  }
  function workButton(project, hasCover) {
    const btn = el('button',hasCover?'card':'row');
    btn.setAttribute('aria-haspopup','dialog');
    btn.dataset.id=project.id;
    const heading = el('span',hasCover?'card-title':'title',project.title);
    if(['spin','agentteam','freshdirect','mortgage'].includes(project.id) &&
       !project.link&&!project.links?.length&&!project.media.length){
      heading.append(el('span','noteBadge',project.id==='spin'?'Academic Research':'Project notes'));
    }
    if (hasCover) {
      heading.append(icon('ext'));
      btn.append(cover(getCover(project),project.title),heading,el('span','tags',[project.category,project.year].filter(Boolean).join('  /  ')));
    } else {
      btn.append(el('span','ordinal',project.number));
      if(getCover(project)){
        const thumb=el('img','thumb');
        thumb.alt=getCover(project).caption||project.title;
        thumb.src=getCover(project).src;
        btn.append(thumb);
      }
      if(project.brief)heading.append(el('span','brief',project.brief));
      const tech=el('span','stack');
      (project.keywords || '').split(', ').filter(Boolean).forEach(t=>tech.append(el('span','keyword',t)));
      if(project.recognition)heading.append(el('span','won',project.recognition+' · '+(project.awardLabel||'Winner')));
      btn.append(heading,tech,el('span','field',project.category),el('span','year',project.year),icon('ext'));
    }
    btn.onclick = ()=>{lastCard=btn; show(project)};
    return btn;
  }
  let expanded=false;
  const expand=$('#expand'), previewSize=6;
  // Match short skills on their own so AR doesn't match "research" or "market".
  function matchesProject(p,q) {
    if(!q)return true;
    const text=[p.title,p.brief,p.recognition,p.event,p.role,p.tools,p.keywords,p.searchTags,
      p.credit,p.year,p.summary,p.notes.flat().join(' ')].join(' ').toLowerCase();
    if(['ai','ar','xr','vr','3d'].includes(q))return text.split(/[^a-z0-9]+/).includes(q);
    return p.category.toLowerCase().includes(q)||text.includes(q);
  }
  function render() {
    const q=search.value.trim().toLowerCase();
    const filtered=projects.filter(p=>(field.value==='*'||p.category===field.value)&&matchesProject(p,q));
    $('#no-results').hidden=!!filtered.length;

    $('.view').hidden = !filtered.some(getCover);
    const covers = filtered.filter(p=>gallery&&getCover(p));
    const rows = filtered.filter(p=>!gallery||!getCover(p));
    const compact=!q&&field.value==='*'&&!gallery&&rows.length>previewSize;
    expand.hidden=!compact;
    expand.setAttribute('aria-expanded',String(expanded));
    expand.replaceChildren(expanded?'Show less':'View all '+projects.length+' projects',icon('down'));
    order=[...covers,...rows];
    $('#count').textContent=filtered.length+(filtered.length===1?' project':' projects');
    $('.covers').replaceChildren(...covers.map(p=>workButton(p,true)));
    $('.rows').replaceChildren(...rows.map((p,i)=>{const btn=workButton(p,false);btn.hidden=compact&&!expanded&&i>=previewSize;return btn}));
    $('#gallery').setAttribute('aria-pressed',String(gallery));
    $('#index').setAttribute('aria-pressed',String(!gallery));
  }
  function figure(item) {
    const box = el('figure');
    const media = el(item.type==='video'?'video':'img');
    if(item.type==='video') {
      if(item.poster) media.poster=item.poster;
      media.playsInline=true;
      media.preload='none';
      media.controls=true;
      media.setAttribute('aria-label',item.caption||'Project video');
      media.onplay = ()=>dialog.querySelectorAll('video').forEach(v=>{if(v!==media)v.pause()});
    } else {
      media.alt=item.caption||'Project image';
      media.loading='lazy';
    }
    media.onerror=()=>{box.replaceChildren(el('p','','Media unavailable.'))};
    media.src=item.src;
    box.append(media);
    if(item.caption) box.append(el('figcaption','',item.caption));
    return box;
  }
  function cleanup() {
    dialog.querySelectorAll('video').forEach(v=>{v.pause(); v.onerror=null; v.removeAttribute('src');v.load()});
    $('#reel').replaceChildren();
  }
  function show(p, sequence = order, restoring=false) {
    if(!restoring && window===window.top){
      const url='#case-'+p.id, h=window.history;
      if(dialog.open)h.replaceState(h.state,'',url);
      else h.pushState({studyFromPage:true},'',url);
    }
    openStudy(p);
    cleanup();
    $('#projectTitle').textContent=p.title;
    $('#caseNo').textContent=[p.number,p.category,p.year].filter(Boolean).join(' / ');
    $('#abstract').textContent=p.summary;
    $('.spec').innerHTML=caseFacts(PROFILE,p);
    $('#reel').replaceChildren(...p.media.map(figure));
    $('#notes').replaceChildren(...p.notes.map(([key,text])=>{
      const note=el('div','note');
      note.append(el('h3','',key),el('p','',text));
      return note;
    }));
    const links=$('#projectLinks');
    links.replaceChildren();
    appendLinks(links,p.links);
    links.hidden=!links.children.length;
    const related=$('#relatedCases');
    const siblings=(p.related||[]).map(id=>projects.find(other=>other.id===id)).filter(Boolean);
    related.hidden=siblings.length===0;
    related.replaceChildren(el('span','label','Related work'));
    for(const sibling of siblings){
      const button=el('button','related',sibling.title);
      button.append(icon('arr'));
      // Stay in the same dialog so Escape returns to the original trigger.
      button.onclick=()=>show(sibling,projects);
      related.append(button);
    }
    const results=$('#results');
    results.replaceChildren();
    results.hidden=p.id!=='pouring'||typeof window.renderTrials!=='function';
    if (!results.hidden) window.renderTrials(results);
    const repo=$('#repo');
    repo.hidden=!p.link;
    if(p.link) {
      repo.href=p.link;
      repo.replaceChildren(p.linkText || 'View project',icon('ext'));
    } else repo.removeAttribute('href');
    const next=$('#next');
    next.hidden=sequence.length<=1;
    next.replaceChildren('Next project',icon('arr'));
    next.onclick=()=>show(sequence[(sequence.indexOf(p)+1)%sequence.length], sequence);
    document.dispatchEvent(new Event('portfolio:pause'));
    if(!dialog.open) dialog.showModal();
    dialog.scrollTop=0;
    $('#close').focus({preventScroll:true});
  }
  document.addEventListener('portfolio:detail',e=>{
    const p=projects.find(project=>project.id===e.detail.key);
    if(p){lastCard=e.detail.trigger;show(p,projects)}
  });
  expand.onclick=()=>{
    expanded=!expanded;
    render();
    const target=expanded?$('.rows').children[previewSize]:$('#work-title');
    target.focus({preventScroll:true});
    target.scrollIntoView({block:'start'});
  };
  field.onchange=render;
  search.oninput=render;
  $('#reset').onclick=()=>{field.value='*';search.value='';render();search.focus()};
  document.addEventListener('keydown',event=>{
    if(event.key==='/'&&!document.querySelector('dialog[open]') && !event.altKey && !event.ctrlKey && !event.metaKey && document.activeElement!==search) {
      event.preventDefault();
      search.focus();
    }
  });
  $('#gallery').onclick=()=>{gallery=true;render()};
  $('#index').onclick=()=>{gallery=false;render()};
  for(const button of document.querySelectorAll('[data-story]')){
    const project=projects.find(p=>p.id===button.dataset.story);
    if(!project){button.hidden=true;continue}
    button.onclick=()=>{lastCard=button;show(project,projects)};
  }
  render();
  // Case links use fragments so shared URLs also work on static hosting and file://.
  const nav=$('#navigation'), toggle=$('#openMenu'), compact=matchMedia('(max-width: 800px)');
  function menuState(open=false){
    toggle.hidden=!compact.matches;
    nav.hidden=compact.matches&&!open;
    toggle.setAttribute('aria-expanded',String(open));
    toggle.textContent=open?'Close':'Menu';
  }
  menuState();
  toggle.onclick=()=>menuState(nav.hidden);
  compact.addEventListener('change',()=>menuState());
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&compact.matches&&!nav.hidden){menuState();toggle.focus()}
  });
  document.addEventListener('focusin',e=>{
    if(!e.target.closest('header')&&!nav.hidden&&compact.matches)menuState();
  });
  document.addEventListener('click',e=>{
    if(!e.target.closest('header')&&compact.matches)menuState();
  });
  nav.addEventListener('click',e=>{
    const a=e.target.closest('a');
    if(!a)return;
    menuState();
    const section=$(a.hash);
    section.tabIndex=-1;
    section.focus({preventScroll:true});
  });

  const chapters=[...document.querySelectorAll('#stories .chapter')];
  const selector=$('#chapterSelect');
  $('.chapterBar').hidden=false;
  chapters.forEach(el=>selector.add(new Option(el.dataset.chapter,el.id)));
  const extras=chapters.slice(5);
  const more=el('button','storyMore');
  more.type='button';
  more.setAttribute('aria-controls',extras.map(c=>c.id).join(' '));
  extras[0]?.before(more);
  function expandStories(open){
    extras.forEach(c=>c.hidden=!open);
    more.setAttribute('aria-expanded',String(open));
    more.textContent=open?'Show fewer stories':'View more stories ('+extras.length+')';
    if(!open && selector.selectedIndex>=5)selector.selectedIndex=0;
    window.dispatchEvent(new Event('resize'));
  }
  more.onclick=()=>expandStories(more.getAttribute('aria-expanded')!=='true');
  expandStories(false);
  function choose(id){
    const chapter=chapters.find(c=>c.id===id);
    if(!chapter)return;
    if(chapter.hidden)expandStories(true);
    selector.value=id;
    return chapter;
  }
  const toChapter=id=>{
    const chapter=choose(id);
    if(window===window.top)window.history.pushState(null,'','#'+id);
    focusSection(chapter);
  };
  selector.onchange=()=>toChapter(selector.value);
  const nextChapter=d=>toChapter(chapters[(selector.selectedIndex+d+chapters.length)%chapters.length].id);
  $('#priorStory').onclick=()=>nextChapter(-1);
  $('#followingStory').onclick=()=>nextChapter(1);
  const bank=$('#jointBank'),adjust=$('#jointToggle');
  function joints(open){
    adjust.hidden=!compact.matches;
    adjust.setAttribute('aria-expanded',String(open));
    adjust.textContent=open?'Hide joint controls ↑':'Adjust six joints ↓';
    bank.hidden=!open;
  }
  joints(!compact.matches);
  compact.addEventListener('change',()=>joints(!compact.matches));
  adjust.onclick=()=>joints(bank.hidden);

  const mainTitle=document.title;
  const baseDescription=$('meta[name="description"]').content;
  function openStudy(p){
    const links=$('#studyLinks');
    links.replaceChildren();
    const full=document.querySelector('[data-full="'+p.id+'"]');
    if(full&&full.getAttribute('href').startsWith('projects/')){
      const link=el('a','study','Full case study ↗');
      link.href=full.href;
      links.append(link);
    }
    const chapter=document.getElementById('story-'+p.id);
    if(chapter){
      const a=el('a','study',p.id==='pouring'?'Compare pivots ↗':'Read story ↗');
      a.href='#'+chapter.id;
      a.onclick=e=>{
        e.preventDefault();
        dismiss(false);
        choose(chapter.id);
        if(window===window.top)window.history.replaceState(null,'',a.hash);
        focusSection(chapter);
      };
      links.append(a);
    }
    const poster=window.hasFilm?.(p.id);
    if(poster){
      const watch=el('button','study',p.id==='pouring'?'Watch simulations ↗':'Watch video ↗');
      watch.onclick=()=>document.dispatchEvent(new CustomEvent('portfolio:film',{detail:{id:p.id,trigger:watch}}));
      links.append(watch);
    }
    document.title=p.title+' — Chrysta Luo';
    $('meta[name="description"]').content=p.brief;
  }
  function focusSection(node){
    node.tabIndex=-1;
    node.focus({preventScroll:true});
    node.scrollIntoView({behavior:'instant'});
  }
  function dismiss(restore=true){
    if(!dialog.open)return;
    dialog.close();
    cleanup();
    document.title=mainTitle;
    $('meta[name="description"]').content=baseDescription;
    if(restore&&lastCard?.isConnected)lastCard.focus({preventScroll:true});
  }
  function leave(){
    if(window!==window.top){dismiss();return}
    if(window.history.state?.studyFromPage){window.history.back();return}
    window.history.replaceState(null,'','#work');
    dismiss(false);
    focusSection($('#work'));
  }
  $('#close').onclick=leave;
  dialog.oncancel=e=>{e.preventDefault();leave()};
  dialog.onclick=e=>{if(e.target===dialog)leave()};
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href^="#case-"]');
    if(!a||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    const p=projects.find(x=>x.id===a.hash.slice(6));
    if(!p)return;
    e.preventDefault();lastCard=a;show(p,projects);
  });
  function route(){
    const key=location.hash.slice(1);
    const target=key.startsWith('case-')&&projects.find(p=>p.id===key.slice(5));
    if(target){show(target,projects,true);return}
    const returning=dialog.open;
    dismiss();
    if(returning)return;
    if(key==='arm-studio'){
      if(!$('#tryArm').hidden)$('#tryArm').click();
      if(!$('#armStudio').hidden)joints(true);
      $('.hero').scrollIntoView({behavior:'instant'});
    }else if(key.startsWith('story-')){
      choose(key)?.scrollIntoView({behavior:'instant'});
    }else if(key.startsWith('role-')){
      selectRoles(menu.firstElementChild);
      const row=document.getElementById(key);
      const d=row?.closest('details');
      if(d)d.open=true;
      if(row)focusSection(row);
    }
  }
  window.addEventListener('hashchange',route);
  // All deferred scripts (including the film library) are ready at this point.
  document.addEventListener('DOMContentLoaded',route,{once:true});
})();

// Leave vertical swipes to the browser until the visitor opts into orbit.
(()=>{
  const viewport=document.getElementById('armViewport');
  const compact=matchMedia('(max-width:768px), (any-pointer:coarse)');
  const toggle=document.createElement('button');
  toggle.type='button';
  toggle.className='orbitLock';
  toggle.setAttribute('aria-controls','arm');
  viewport.append(toggle);
  function orbit(active){
    toggle.hidden=!compact.matches;
    viewport.classList.toggle('orbitLocked',compact.matches&&!active);
    viewport.classList.toggle('orbitActive',active);
    toggle.textContent=active?'Exit orbit':'Tap to interact';
  }
  toggle.onclick=()=>orbit(!viewport.classList.contains('orbitActive'));
  compact.addEventListener('change',()=>orbit(false));
  document.addEventListener('pointerdown',e=>{
    if(!viewport.contains(e.target)&&viewport.classList.contains('orbitActive'))orbit(false);
  },true);
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&viewport.classList.contains('orbitActive'))orbit(false);
  });
  orbit(false);
})();
