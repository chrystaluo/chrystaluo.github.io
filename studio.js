// A poster can contain several films. The original links remain usable without JS.
(() => {
  const $ = id => document.getElementById(id);
  const all = (selector, node = document) => [...node.querySelectorAll(selector)];
  const grid = $('mosaic');
  const posters = all('.poster', grid);
  const filmFilter = $('filmFilter');
  const byId = Object.fromEntries(posters.map(node => [node.dataset.film, node]));
  window.hasFilm=id=>Object.hasOwn(byId,id);
  const clips = card => all('.sources .entry', card);
  const player = $('cinema');
  const screen = $('playback');
  const queue = $('queue');
  const original = $('externalFilm');
  const num = n => String(n).padStart(2,'0');
  let trigger, jumping = false;
  function stop(){
    const video=screen.querySelector('video');
    if(video){ video.pause(); video.removeAttribute('src'); video.load() }
    screen.replaceChildren();
  }
  function selectClip(card, index){
    stop();
    const entry = clips(card)[index];
    const dest = entry.getAttribute('href');
    const type = entry.dataset.origin;
    const label = entry.querySelector('span:nth-child(2)').firstChild.textContent;
    const title = card.querySelector('h3').textContent;
    const pic = entry.querySelector('img');
    const src = pic.getAttribute('src');
    all('.entry', queue).forEach((el,i)=>el.setAttribute('aria-current',String(i===index)));
    $('now').textContent=label;
    original.href=dest;
    original.textContent=type==='MP4'?'Open MP4 ↗':'Open '+type+' ↗';
    original.removeAttribute('download');
    if(type==='MP4'&&dest.startsWith('data:')){
      original.download=entry.dataset.filename;
      original.textContent='Save MP4 ↓';
    }
    if(type==='MP4'){
      const video=document.createElement('video');
      video.controls=true;
      video.playsInline=true;
      video.poster=src;
      video.setAttribute('aria-label',title+' · '+label);
      video.preload='none';
      video.onerror=()=>{
        if(video.isConnected) {
          $('now').textContent='Playback unavailable here. Save the MP4 to watch.';
          original.download=entry.dataset.filename;
          original.textContent='Save MP4 ↓';
        }
      };
      video.src=dest;
      screen.append(video);
      video.play().catch(()=>{ /* Native controls allow manual playback. */ });
    }else{
      const poster=document.createElement('img');
      poster.loading='lazy';poster.decoding='async';poster.alt=title;poster.src=src;
      const launch=document.createElement('a');
      launch.className='launch';
      launch.href=dest;
      launch.target='_blank';
      launch.rel='noopener noreferrer';
      const action=document.createElement('span');
      action.textContent='Watch on '+type+' ↗';
      // A local file has no site origin. Offer the original page there.
      if(type==='YouTube' && /^https?:$/.test(location.protocol)){
        action.textContent='▶  Play video';
        launch.onclick=e=>{
          if(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)return;
          e.preventDefault();
          const frame=document.createElement('iframe');
          frame.title=title+' · '+label;
          frame.allow='autoplay; fullscreen; picture-in-picture';
          frame.referrerPolicy='strict-origin-when-cross-origin';
          frame.src='https://www.youtube-nocookie.com/embed/'+new URL(dest).searchParams.get('v')+'?autoplay=1';
          screen.replaceChildren(frame);
        };
      }
      launch.append(action);
      screen.append(poster,launch);
    }
  }
  document.addEventListener('portfolio:film',e=>open(byId[e.detail.id],0,e.detail.trigger));
  function open(card, index, button){
    if(!card)return;
    trigger=button;
    jumping=false;
    document.dispatchEvent(new Event('portfolio:pause'));
    const key=card.dataset.film;
    const currentClips=clips(card);
    $('cinemaTitle').textContent=card.querySelector('h3').textContent;
    $('filmKind').textContent=card.dataset.caption;
    $('clipCount').textContent=currentClips.length===1?'Video':currentClips.length+' videos';
    queue.replaceChildren();
    currentClips.forEach((link,i)=>{
      const option=link.cloneNode(true);
      option.onclick=e=>{
        if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
        e.preventDefault();
        selectClip(card,i);
      };
      queue.append(option);
    });
    const destination=$('story-'+key);
    const action=$('openDetail');
    const details=document.querySelector('[data-story="'+key+'"]') || document.querySelector('.row[data-id="'+key+'"]');
    $('jumpStory').hidden=!destination||$('case').open;
    $('jumpStory').href='#story-'+key;
    $('jumpStory').onclick=()=>{
      jumping=true;
      player.close();
    };
    action.hidden=!details||$('case').open;
    action.onclick=()=>{
      jumping=true;
      player.close();
      document.dispatchEvent(new CustomEvent('portfolio:detail',{detail:{key,trigger}}));
    };
    const project=window.PROJECTS.find(p=>p.id===key);
    const game=(project?.links||[]).find(([,url])=>url.startsWith('https://horizon.meta.com/world/')) || (key==='snapmotion' && ['Source code on GitHub',project.link]);
    $('metaGame').hidden=!game;
    if(game){$('metaGame').href=game[1];$('metaGame').textContent=game[0]+' ↗'}
    $('filmActions').hidden=!details&&!destination;
    player.showModal();
    player.scrollTop=0;
    selectClip(card,index);
  }
  $('closeFilm').onclick=()=>player.close();
  player.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&!document.fullscreenElement){
      e.preventDefault();
      player.close();
    }
  });
  player.addEventListener('click',e=>{
    if(e.target!==player)return;
    const b=player.getBoundingClientRect();
    if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)player.close();
  });
  player.addEventListener('close',()=>{
    if(player.open)return;
    stop();queue.replaceChildren();
    if(!jumping)trigger?.focus({preventScroll:true});
  });
  // Each cover has one preview. The dialog keeps the original playlist and URLs.
  const credits = {
    boom: 'Follow the treasure map through a multiplayer world I helped build at InfiNutshell Studio.',
    portal: 'I co-directed and acted in this short film about a virtual companion. I also edited and narrated it.',
    blooming: 'I designed the beatmaps and tested how players move their hands to the music in VR.',
    meadowdream: 'I designed the journaling experience and helped integrate Novita AI into our SwiftUI app.',
    pouring: 'I programmed a simulated UR7e to tilt the bottle while keeping its mouth over the cup.',
    sudoku: 'We turned Sudoku into a race for the last move, with a bonus for placing the final mushroom.',
    coralcoro: 'I designed the game systems and built the Quest 3 interface for hand tracking and controllers.',
    varan: 'I adapted 3D models to fit the story and helped refine the puzzles through playtesting.',
    snapmotion: 'I programmed the collision check that detects when a virtual tennis ball reaches the red line.',
    meadowverse: 'I led a team building a VR meditation experience and tested early AI recommendations with users.',
    constellation: 'I designed the interface for a music game that introduces players to the night sky.',
    ubc: 'Two looks inside game development at UBC, from a puzzle interface to a 3D environment.'
  };
  const sections={play:'Games & XR',film:'AI & film',robot:'Robotics'};
  const stage=$('watchStage'), feature=$('featureOpen');
  const titleOf=card=>card.querySelector('h3').textContent;
  const plural=(n,noun)=>n+' '+noun+(n===1?'':'s');
  const leadIn={boom:'Watch reel',blooming:'Watch trailer',portal:'Watch film'};
  let selection=[], position=0;

  function preview(index){
    position=(index+selection.length)%selection.length;
    const {card,row,clip,title}=selection[position];
    const key=card.dataset.film;
    const cover=row.querySelector('.scenes').cloneNode(true);
    $('featuredFrame').className='p-'+key;
    $('featuredFrame').replaceChildren(cover);
    $('featureTitle').textContent=title;
    $('filmCredit').textContent=credits[key];
    $('filmPosition').textContent=num(position+1)+' / '+num(selection.length);
    const n=clips(card).length;
    $('watchLabel').textContent=leadIn[key]||(n>1 && grid.dataset.mode!=='robot'?'Watch '+n+' videos':'Watch video');
    feature.setAttribute('aria-labelledby','watchLabel featureTitle');
    feature.onclick=()=>open(card,clip,feature);
    selection.forEach((item,i)=>item.row.querySelector('.previewFilm').setAttribute('aria-pressed',String(i===position)));
  }
  function addTrack(row,card,title,subtitle,clip=0){
    const index=selection.length;
    const show=row.querySelector('.previewFilm'), play=row.querySelector('.pick');
    show.querySelector('strong').textContent=title;
    show.querySelector('small').textContent=subtitle;
    show.removeAttribute('aria-label');
    play.setAttribute('aria-label','Watch '+title);
    show.onclick=()=>{
      preview(index);
      const bounds=feature.getBoundingClientRect();
      if(bounds.top<64||bounds.bottom>innerHeight){
        stage.scrollIntoView({block:'start',behavior:'instant'});
        feature.focus({preventScroll:true});
      }
    };
    play.onclick=()=>open(card,clip,play);
    selection.push({card,row,clip,title});
    grid.append(row);
  }
  function addCollection(card){
    const n=clips(card).length;
    const subtitle=card.dataset.caption+(n===1?'':' · '+plural(n,'video'));
    addTrack(card,card,titleOf(card),subtitle);
  }
  function addTrials(){
    const card=byId.pouring;
    clips(card).forEach((link,i)=>{
      const row=document.createElement('div');
      row.className='trialTrack';
      row.append(card.querySelector('.previewFilm').cloneNode(true),card.querySelector('.pick').cloneNode(true));
      row.querySelector('.scenes').replaceChildren(link.querySelector('img').cloneNode(true));
      const label=link.querySelector('span:nth-child(2)').firstChild.textContent;
      addTrack(row,card,label,'UR7e · Gazebo simulation',i);
    });
  }
  function filter(key){
    grid.dataset.mode=key;
    const visible=posters.filter((card,i)=>key==='all'||(key==='picks'?i<6:card.dataset.set===key));
    selection=[];
    grid.replaceChildren();
    if(key==='robot'){
      addTrials();
    }else if(key==='all'){
      for(const [id,name] of Object.entries(sections)){
        const heading=document.createElement('h3');
        heading.className='shelfTitle';
        heading.textContent=name;
        grid.append(heading);
        visible.filter(card=>card.dataset.set===id).forEach(addCollection);
      }
    }else{
      visible.forEach(addCollection);
    }
    stage.hidden=false;
    preview(0);
    // Count the source links only. The video dialog and preview are views of the same clips.
    const entries=visible.flatMap(clips);
    $('filmTotal').textContent=plural(visible.length,'collection')+' · '+plural(entries.length,'video');
  }
  $('filmPrev').onclick=()=>preview(position-1);
  $('filmNext').onclick=()=>preview(position+1);
  stage.addEventListener('keydown',e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();
      preview(position+(e.key==='ArrowLeft'?-1:1));
    }
  });
  all('[data-watch]').forEach(button=>{
    button.setAttribute('aria-haspopup','dialog');
    button.onclick=()=>open(byId[button.dataset.watch],0,button);
  });
  filmFilter.addEventListener('change',()=>filter(filmFilter.value));
  filter(filmFilter.value);

})();
