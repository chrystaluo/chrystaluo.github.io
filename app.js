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
  const resume=$('[data-resume]');
  if(resume.dataset.ready==='true'){
    resume.href=resume.dataset.resume;
    resume.download='Chrysta-Luo-Resume.pdf';
    resume.removeAttribute('aria-disabled');
  }
  const email=$('#copyEmail');
  const address=email.dataset.email.trim();
  if(address||resume.href)$('#contactNote').textContent='';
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
    row.dataset.jobIndex=index;
    const related=el('div','relatedWork');
    for(const id of job.projects) {
      const project=projects.find(item=>item.id===id);
      if(project) related.append(projectLink(project));
    }
    appendLinks(related,job.links,'related');
    row.append(el('span','jobDates',job.dates),el('h4','',job.role),el('p','org',job.org));
    if(job.work?.trim()) row.append(el('p','duties',job.work));
    if(related.children.length) row.append(related);
    return {row,group:job.group,hasDuties:!!job.work?.trim()};
  });
  const groups=PROFILE.groups.filter(name=>roles.some(role=>role.group===name)).map(name=>{
    const section=el('section','roleGroup');
    section.append(el('h3','',name));
    const entries=roles.filter(role=>role.group===name);
    const main=entries.filter(role=>role.hasDuties).slice(0,2);
    main.forEach(role=>section.append(role.row));
    const older=entries.filter(role=>!main.includes(role));
    if(older.length){
      const details=el('details');
      details.append(el('summary','', 'More experience ('+older.length+')'));
      older.forEach(role=>details.append(role.row));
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
      heading.append(el('span','noteBadge','Project notes'));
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
  function show(p, sequence = order) {
    cleanup();
    $('#projectTitle').textContent=p.title;
    $('#caseNo').textContent=[p.number,p.category,p.year].filter(Boolean).join(' / ');
    $('#abstract').textContent=p.summary;
    $('.spec').replaceChildren(...[p.role,p.credit,p.tools].filter(Boolean).map(t=>el('span','',t)));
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
  $('#close').onclick=()=>dialog.close();
  dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
  dialog.onclose=()=>{cleanup();lastCard?.focus({preventScroll:true})};
  for(const button of document.querySelectorAll('[data-story]')){
    const project=projects.find(p=>p.id===button.dataset.story);
    if(!project){button.hidden=true;continue}
    button.onclick=()=>{lastCard=button;show(project,projects)};
  }
  render();
})();
