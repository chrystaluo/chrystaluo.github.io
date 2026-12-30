// Shared by Studio, static pages and quick views. Only explicitly linked roles supply research details.
(() => {
  const esc = value => String(value ?? '').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  function rows(items) {
    const body = items.filter(([,value])=>value?.trim()).map(([key,value,url])=>{
      let content = esc(value);
      if(url?.trim()){
        if(!/^https:\/\//i.test(url.trim()) || !new URL(url).hostname) throw Error('请填写完整的 HTTPS 导师主页');
        content = '<a href="'+esc(url.trim())+'">'+content+(url.includes('icenter.tsinghua.edu.cn/')?' · Staff directory':'')+' ↗</a>';
      }
      return '<dt>'+esc(key)+'</dt><dd>'+content+'</dd>';
    }).join('');
    return body ? '<dl class="facts">'+body+'</dl>' : '';
  }
  const supervisor = job => ['Research Supervisor',job.researchSupervisor,job.supervisorProfileUrl];
  window.roleFacts = job => rows([['Experience Type',job.experienceType],supervisor(job)]);
  window.caseFacts = (profile,p)=>{
    const job = profile.experience.find(j=>j.affiliationId===p.id && j.lab);
    return rows([['My Role',p.role],['Team',p.team],['Context',p.credit],['Institution',p.institution],
      ['Research Lab',job?.researchLab],supervisor(job||{}),['Project Type',p.projectType],
      ['Period',job?.dates||p.period||(!p.credit?p.year:'')],['Tools & Methods',p.tools],['Recognition',p.recognition]]);
  };
})();

// Only sort presentation copies. The source array defines the published role anchors.
(() => {
  const months='jan feb mar apr may jun jul aug sep oct nov dec'.split(' ');
  function stamp(part, fallback){
    const year=part.match(/\d{4}/)?.[0]||fallback;
    return year ? Number(year)*12+months.indexOf(part.trim().slice(0,3).toLowerCase()) : 0;
  }
  function key(job){
    const [from,to='']=(job.dates||'').split(/\s*[–—-]\s*/);
    const start=stamp(from,to.match(/\d{4}/)?.[0]);
    return [/present/i.test(to)?Infinity:stamp(to)||start,start];
  }
  window.experienceSections=(profile,group)=>{
    const items=profile.experience.filter(j=>j.group===group);
    const main=[],more=[];
    for(const j of items)(j.featured??j.lab?main:more).push(j);
    const compare=(a,b)=>{
      const [endA,startA]=key(a),[endB,startB]=key(b);
      return endB-endA||startB-startA;
    };
    const rank=j=>Number(j.featuredOrder)>0?Number(j.featuredOrder):Infinity;
    main.sort((a,b)=>compare(a,b)||rank(a)-rank(b));
    return {main,more:more.sort(compare)};
  };
  window.otherRoles=(profile,job)=>{
    const id=job.organizationId?.trim();
    if(!id)return '';
    const group=documentSafeText(job.org);
    const links=profile.experience.flatMap((other,index)=>
      other!==job&&other.organizationId?.trim()===id?
        ['<a href="#role-'+index+'">'+documentSafeText(other.role)+' ↗</a>']:[]);
    return links.length?'<div class="peerRoles"><span>Other roles at '+group+'</span>'+links.join('')+'</div>':'';
  };
  function documentSafeText(value){
    return String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  }
})();
