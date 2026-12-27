/* Anime catalogue. Teacher sketches are authored paths; generated fan-art
   references are stored only for the characters successfully generated. */
(()=>{
 const E=id=>document.getElementById(id),g=document.createElement('section');g.id='animeGallery';g.className='shell anime-home';g.hidden=true;
 g.innerHTML='<div class="nov-head"><button id="animeBack" class="outline">‹ Trang chủ</button><span class="nov-badge">HỌC VẼ ANIME · FAN STUDY</span></div><div class="anime-head"><div><h2>Anime · Vẽ toàn thân</h2><p>Vẽ từ tóc tới cả hai bàn chân: tỉ lệ, khớp vai/khuỷu/gối, bàn tay, trang phục và giày. Mỗi nét có hướng đặt bút.</p></div></div><div class="anime-view"><button id="animeBody" class="active">Toàn thân</button><button id="animePortrait">Chân dung</button></div><div class="anime-nav" id="animeFilters"></div><p id="animeCount"></p><div class="anime-grid" id="animeCards"></div><p style="font-size:.84rem">Ảnh màu ghi ChatGPT là fan-art tạo mới; các mẫu dựng là bài luyện nét do Xưởng Nét soạn, không phải hình trích từ phim. 24 nhân vật đầu tiên, chưa phải toàn bộ dàn nhân vật.</p>';
 E('home').after(g);
 const nav=document.createElement('button');nav.id='navAnime';nav.disabled=true;nav.textContent='Anime';E('navLib').before(nav);
 const banner=document.createElement('section');banner.className='anime-banner';banner.innerHTML='<div><small class="nov-kicker">KHO MỚI</small><h2>Học vẽ nhân vật Anime</h2><p>Conan · Thanh gươm diệt quỷ · Inuyasha · Thủy thủ Mặt trăng.</p></div><button class="action">Mở kho Anime</button>';
 E('lib').before(banner);
 const refs=new Set(typeof AnimeAssets==='undefined'?[]:AnimeAssets),fullRefs=new Set(typeof FullAnimeAssets==='undefined'?[]:FullAnimeAssets);
 AnimeRoster.forEach(r=>{if(refs.has(r.id))StrokeBook[r.id].art=r.id;if(fullRefs.has('full-'+r.id))BodyLessons[r.id].art='full-'+r.id});
 const preview=(r,id)=>{const strokes=StrokeBook[id].stages,paint=strokes.filter(s=>s.fill),rest=strokes.filter(s=>!s.fill&&s.style!=='guide');const svg=paint.concat(rest).map(s=>'<path d="'+s.d+'" fill="'+(s.fill||'none')+'" stroke="'+s.color+'" stroke-width="'+s.width+'" stroke-linecap="round" stroke-linejoin="round" opacity="'+s.opacity+'"/>').join('');return '<div class="anime-no-image"><svg width="100%" height="100%" viewBox="0 0 100 100" role="img" aria-label="Mẫu dựng nét dành cho người mới">'+svg+'</svg></div>'};
 let sel='Tất cả',mode='body';
 function render(){
  const cats=['Tất cả',...new Set(AnimeRoster.map(r=>r.series))];E('animeFilters').innerHTML=cats.map(k=>'<button class="'+(k===sel?'active':'')+'" data-series="'+esc(k)+'">'+esc(k)+'</button>').join('');E('animeFilters').querySelectorAll('button').forEach(b=>b.onclick=()=>{sel=b.dataset.series;render()});
  const ls=AnimeRoster.filter(r=>sel==='Tất cả'||r.series===sel),full=mode==='body',active=full?fullRefs:refs,id=r=>(full?'full-':'')+r.id;E('animeCount').textContent=ls.length+' nhân vật · '+ls.filter(r=>active.has(id(r))).length+' tranh '+(full?'toàn thân':'chân dung')+' ChatGPT';
  E('animeBody').classList.toggle('active',full);E('animePortrait').classList.toggle('active',!full);E('animeCards').classList.toggle('full',full);
  E('animeCards').innerHTML=ls.map(r=>{const ready=window.ArtistStudio?.has(id(r));return '<article class="anime-card"><button class="anime-preview" data-preview="'+id(r)+'" aria-label="'+esc(r.name)+'">'+(active.has(id(r))?'<img loading="lazy" alt="'+esc(r.name)+(full?' · toàn thân':' · chân dung')+' ChatGPT" src="art/'+id(r)+(ready?'/artist/12.webp':'/6.webp')+'">':preview(r,id(r)))+'</button><div><b>'+esc(r.name)+'</b><small>'+esc(r.series)+' · '+(ready?'Minh họa ChatGPT 12 hình':active.has(id(r))?'Phác tự động · thử nghiệm':StrokeBook[id(r)].stages.length+' nét luyện riêng')+'</small><small class="anime-credit">'+(active.has(id(r))?'Ảnh '+(full?'toàn thân ':'')+'ChatGPT':'Mẫu dựng do Xưởng Nét soạn')+'</small><button class="action anime-learn" data-id="'+id(r)+'">'+(ready?'Học bằng 12 hình mới':active.has(id(r))?'Thử phác tự động':'Luyện hình dựng riêng')+'</button></div></article>'}).join('');
  const learn=target=>{const r=AnimeRoster.find(q=>id(q)===target);if(active.has(target)&&window.MatchedStudio){MatchedStudio.open(target,r.name+(full?' · Toàn thân':' · Chân dung'),{anime:true,series:r.series,full,note:'Đây là fan-art ChatGPT đúng của '+r.name+'. '+r.notes.join(' ')+(full?' '+BodyLessons[r.id].sub:'')});return}BeginnerStroke.enter(target)};
  E('animeCards').querySelectorAll('[data-id],[data-preview]').forEach(b=>b.onclick=()=>learn(b.dataset.id||b.dataset.preview));
  E('animeCards').querySelectorAll('[data-trace]').forEach(b=>b.onclick=()=>{const r=AnimeRoster.find(x=>x.id===b.dataset.trace);BeginnerStroke.enter(id(r))});
 }
 function open(k='Tất cả',m='body'){sel=k;mode=m;BeginnerStroke.hide();TraceStudio.hide();E('home').hidden=true;E('studio').hidden=true;g.hidden=false;render();window.scrollTo(0,0)}
 const hide=()=>{g.hidden=true};for(const id of ['brand','navLib','navBegin','heroLib','heroFile'])E(id)?.addEventListener('click',hide,{capture:true});
 nav.onclick=()=>open();banner.querySelector('button').onclick=()=>open();E('animeBack').onclick=()=>{hide();home()};E('animeBody').onclick=()=>{mode='body';render()};E('animePortrait').onclick=()=>{mode='portrait';render()};
 window.AnimeGallery={open,hide};
})();
