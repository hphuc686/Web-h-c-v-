/* Beginner studio: each record adds exactly one continuous mark or one paint pass.
   Local study state only. None of these manually authored paths is an AI image. */
(()=>{
 'use strict';
 const $s=id=>document.getElementById(id);
 const N=document.createElement('section');N.id='novice';N.className='shell novice';N.hidden=true;
 N.innerHTML=`
  <div class="nov-head"><button id="nBack" class="outline">‹ Tất cả bài vẽ</button><span class="nov-badge">LỘ TRÌNH CHO NGƯỜI MỚI</span></div>
  <div id="nPick"></div>
  <div id="nWork" hidden>
   <div class="nov-title"><div><p class="nov-kicker">BÀI VẼ TỪNG NÉT</p><h1 id="nTitle"></h1><p id="nSub"></p></div><button id="nReference" class="outline">Xem 6 ảnh tranh mẫu</button></div>
   <div class="nov-progress"><div><strong id="nCount"></strong><span id="nPhase"></span></div><progress id="nBar" value="0" max="1"></progress><span id="nDone"></span></div>
   <div class="nov-work">
    <div class="nov-canvas-col">
     <div class="nov-boardtools"><label><input id="nGrid" type="checkbox"> Lưới 4×4</label><label><input id="nGuides" type="checkbox" checked> Nét dựng</label><label><input id="nTrace" type="checkbox"> Tập trên màn hình</label><button class="outline" id="nFocus" hidden>Phóng nét đang học</button></div>
     <div class="nov-sheet" id="nSheet" aria-label="Bảng minh họa từng nét"><svg id="nSvg" viewBox="0 0 100 100" role="img" aria-label="Hình mẫu với nét đang học, chấm bắt đầu và điểm kết thúc"></svg><canvas id="nUser" aria-label="Vẽ thử nét hiện tại" hidden></canvas></div>
     <div class="nov-legend"><span><i class="start">1</i> Đặt chì</span><span><i class="end">2</i> Nhấc chì</span><span><i class="sample"></i> Nét mới</span></div>
     <div id="nMobileTip" class="nov-mobile-tip"><strong id="nMiniName"></strong><p id="nMiniText"></p></div>
     <div class="nov-transport"><button id="nPrev" class="outline">Trước</button><button id="nReplay" class="outline">↻ Xem lại nét</button><button id="nNext" class="action">Nét tiếp</button></div>
     <div class="nov-tracebar" id="nTraceBar" hidden><button id="nUndo" class="outline">Xóa nét tập</button><span id="nFeedback" aria-live="polite"></span></div>
     <label class="nov-scrub">Đến nét <input id="nSeek" type="range" min="1" max="1" value="1"><output id="nValue"></output></label>
    </div>
    <aside class="nov-aside">
     <div class="nov-instruction"><p id="nType" class="nov-kicker"></p><h2 id="nName"></h2><p id="nText"></p><div class="nov-tip"><strong>Tự kiểm trước khi tiếp tục</strong><p id="nCheck"></p></div><p class="nov-note" id="nNote"></p></div>
     <details id="nArtBox" class="nov-art"><summary>Tranh ChatGPT để đối chiếu</summary><img id="nArt" alt="Tranh mẫu hoàn thiện do ChatGPT tạo"><p>Đây là bản tham khảo hoàn thiện. Bài từng nét dùng các nét dựng riêng, đơn giản hơn để học trên giấy.</p></details>
     <p class="nov-paper">Có thể dùng giấy và bút chì HB thay vì vẽ trên điện thoại. Chỉ khi vẽ xong nét trên giấy, nhấn “Nét tiếp”. Không cần nộp bài.</p>
    </aside>
   </div>
   <div class="nov-bottom"><h2>Chặng học của bài này</h2><div id="nChapters"></div><button id="nRestart" class="outline">Bắt đầu lại từ nét 1</button></div>
  </div>`;
 $s('home').after(N);
 const oldOpen=openLesson,oldLibrary=library,oldHome=home;
 let lesson=null,idx=0,token=0,frame=0,tracePoints=[],drawing=false,userStroke=null,focus=false;
 const NS='http://www.w3.org/2000/svg',savedStrokes=(()=>{try{return JSON.parse(localStorage.netStrokeV3||'{}')}catch{return {}}})();
 function save(){if(!lesson)return;savedStrokes[lesson.id]=idx;try{localStorage.netStrokeV3=JSON.stringify(savedStrokes)}catch{}}
 function node(tag,a={}){const el=document.createElementNS(NS,tag);Object.entries(a).forEach(([k,v])=>el.setAttribute(k,v));return el}
 const novHide=()=>{token++;cancelAnimationFrame(frame);N.hidden=true};
 const originalView=(it)=>{novHide();oldOpen(it)};
 openLesson=function(it){let key=it?.artDir?.split('/')[1];if(!it?.custom&&StrokeBook[key])return enter(key);return originalView(it)};
 library=function(){novHide();oldLibrary()};home=function(){novHide();oldHome()};
 for(const id of ['navLib','heroLib','brand','navFile','heroFile','back'])$s(id)?.addEventListener('click',()=>{if(id==='navLib'||id==='heroLib'||id==='brand'||id==='back')novHide()},{capture:true});
 const beginner=document.createElement('button');beginner.id='navBegin';beginner.textContent='Từng nét';beginner.className='navadd';$s('navLib').before(beginner);beginner.onclick=choose;
 const beginnerArea=document.createElement('section');beginnerArea.className='nov-banner';
 beginnerArea.innerHTML='<div><p class="nov-kicker">CHƯA BIẾT VẼ CŨNG BẮT ĐẦU ĐƯỢC</p><h2>Học từng nét nhỏ, không nhảy bước.</h2><p>Đặt chì đúng điểm, kéo theo nét đang sáng rồi nhấc tay. Luyện đường thẳng, elip, chiếc ghe và cây đa trước khi vẽ tranh.</p></div><button class="action" id="beginCourse">Bắt đầu từ số 0</button>';
 $s('lib').before(beginnerArea);$s('beginCourse').onclick=choose;
 $s('nBack').onclick=()=>{if(!$s('nWork').hidden&&lesson?.character&&window.AnimeGallery){novHide();AnimeGallery.open(lesson.character.series);return}if(!$s('nWork').hidden&&lesson?.id?.startsWith('anime-')&&window.AnimeGallery){novHide();AnimeGallery.open(AnimeRoster.find(x=>x.id===lesson.id)?.series,'portrait');return}if(!$s('nWork').hidden)choose();else library()};
 function hideOthers(){N.hidden=false;$s('home').hidden=true;$s('studio').hidden=true;if($s('animeGallery'))$s('animeGallery').hidden=true;window.TraceStudio?.hide();window.scrollTo(0,0)}
 function choose(){
  token++;cancelAnimationFrame(frame);hideOthers();$s('nPick').hidden=false;$s('nWork').hidden=true;
  const order=['line','shape','thuyen','cay','ben-song',...Object.keys(StrokeBook).filter(x=>!x.startsWith('anime-')&&!x.startsWith('full-anime-')&&!['line','shape','thuyen','cay','ben-song'].includes(x))];
  const list=order.map((id,i)=>{const a=StrokeBook[id];return '<button data-stroke="'+a.id+'" class="nov-choice">'+(a.art?'<img loading="lazy" alt="" src="art/'+a.art+'/6.webp">':'<div class="nov-study-icon"><svg viewBox="0 0 100 100"><path d="'+(id==='line'?'M14 28 L84 28 M20 49 L48 40 M59 39 Q71 62 85 39 M18 70 Q37 52 53 70':'M12 27 Q28 6 44 27 Q28 48 12 27 M58 58 L81 63 L81 89 L58 84 Z M58 58 L69 50 L92 55 L81 63 M81 89 L92 80 L92 55')+'" fill="none" stroke="#526355" stroke-width="1.4" stroke-linecap="round"/></svg></div>')+'<div><small>'+(i<2?'KHỞI ĐỘNG':i<5?'BÀI NÒNG CỐT':'TRANH THỰC HÀNH')+'</small><h3>'+esc(a.title)+'</h3><p>'+esc(a.sub)+'</p><b>'+a.stages.length+' nét và thao tác</b></div></button>'}).join('');
  $s('nPick').innerHTML='<div class="nov-intro"><p class="nov-kicker">HỌC TỪ TRANG GIẤY TRẮNG</p><h1>Mỗi lần, một nét.</h1><p>Bắt đầu với nét cơ bản rồi tập chiếc ghe, cây đa và bức bến sông. Mỗi nét có hướng đi và lời hướng dẫn đặt bút.</p></div><div class="nov-list">'+list+'</div>';
  $s('nPick').querySelectorAll('[data-stroke]').forEach(b=>b.onclick=()=>{const a=StrokeBook[b.dataset.stroke];if(a?.art&&window.MatchedStudio){MatchedStudio.open(a.art,a.title,{note:'Tranh ChatGPT dùng làm nguồn duy nhất cho toàn bộ nét và vùng màu.'});return}enter(b.dataset.stroke)});
 }
 function enter(id){
  lesson=StrokeBook[id];if(!lesson)return;hideOthers();$s('nPick').hidden=true;$s('nWork').hidden=false;
  idx=Math.max(0,Math.min(lesson.stages.length-1,+savedStrokes[id]||0));$s('nTitle').textContent=lesson.title;$s('nSub').textContent=lesson.sub;
  $s('nSeek').max=lesson.stages.length;focus=false;$s('nFocus').hidden=!lesson.fullBody;$s('nFocus').textContent='Phóng nét đang học';$s('nReference').hidden=!lesson.art;$s('nReference').textContent=lesson.fullBody?'Phác nét từ tranh toàn thân':lesson.id.startsWith('anime-')?'Phác nét từ tranh ChatGPT':'Xem 6 ảnh tranh mẫu';$s('nArtBox').hidden=!lesson.art;
  if(lesson.art){$s('nArt').src='art/'+lesson.art+'/6.webp';$s('nArtBox').open=!!lesson.fullBody;$s('nArtBox').querySelector('summary').textContent=lesson.fullBody?'Tranh ChatGPT toàn thân để đối chiếu':'Tranh ChatGPT để đối chiếu'}else{$s('nArt').removeAttribute('src')}
  let phases=[];lesson.stages.forEach((s,i)=>{if(i===0||s.phase!==lesson.stages[i-1].phase)phases.push({i,p:s.phase})});
  $s('nChapters').innerHTML=phases.map(x=>'<button class="outline" data-jump="'+x.i+'">'+esc(x.p)+' · '+(x.i+1)+'</button>').join('');$s('nChapters').querySelectorAll('button').forEach(b=>b.onclick=()=>jump(+b.dataset.jump));
  render(true);
 }
 $s('nReference').onclick=()=>{if(!lesson?.art)return;if(lesson.fullBody){let r=lesson.character;if(window.MatchedStudio){MatchedStudio.open(lesson.art,r.name+' · Toàn thân',{anime:true,series:r.series,full:true,note:BodyLessons[r.id].sub});return}TraceStudio.anime(r,true);return}if(lesson.id.startsWith('anime-')){let r=AnimeRoster.find(x=>x.id===lesson.id);if(r){if(window.MatchedStudio)MatchedStudio.open(lesson.art,r.name+' · Chân dung',{anime:true,series:r.series,full:false,note:r.notes.join(' ')});else TraceStudio.anime(r)}return}let it=L.find(x=>x.artDir==='art/'+lesson.art+'/');if(it)originalView(it)};
 const isPaint=s=>s.style==='paint';
 function mark(s,parent,active=false){
  const a={d:s.d,fill:s.fill||'none',stroke:s.color,'stroke-width':s.width,'stroke-linecap':'round','stroke-linejoin':'round',opacity:s.opacity};
  if(s.style==='guide'){a['stroke-dasharray']='2 1.5';if(!$s('nGuides').checked&&!active)return}
  const p=node('path',a);parent.appendChild(p);return p;
 }
 const point=(p,l)=>p.getPointAtLength(l);
 function render(animate){
  if(!lesson)return;token++;const run=token;cancelAnimationFrame(frame);const s=lesson.stages[idx],total=lesson.stages.length,svg=$s('nSvg');svg.replaceChildren();
  const gGrid=node('g',{stroke:'#d9d6ca','stroke-width':'.22',opacity:$s('nGrid').checked?'1':'0'});
  [25,50,75].forEach(x=>{gGrid.append(node('path',{d:'M'+x+' 0V100 M0 '+x+'H100'}))});svg.append(gGrid);
  const paint=node('g'),past=node('g'),present=node('g'),ui=node('g');svg.append(paint,past,present,ui);
  lesson.stages.slice(0,idx).forEach(q=>mark(q,isPaint(q)?paint:past));
  svg.setAttribute('viewBox','0 0 100 100');const cur=mark(s,isPaint(s)?paint:present,true);if(isPaint(s))cur.setAttribute('opacity','0');
  const path=node('path',{d:s.d,fill:'none',stroke:'#be581f','stroke-width':isPaint(s)?'.53':Math.max(.61,s.width+.22),'stroke-linecap':'round','stroke-linejoin':'round',opacity:'.76'});present.append(path);
  if(focus&&lesson.fullBody){let b=path.getBBox(),size=Math.min(100,Math.max(23,Math.max(b.width,b.height)*1.7+10)),x=Math.max(0,Math.min(100-size,b.x+b.width/2-size/2)),y=Math.max(0,Math.min(100-size,b.y+b.height/2-size/2));svg.setAttribute('viewBox',x+' '+y+' '+size+' '+size)}
  const Lp=Math.max(.01,path.getTotalLength()),a=point(path,0),b=point(path,Lp);
  const mf=lesson.fullBody?(focus?.43:.65):1,short=Math.hypot(b.x-a.x,b.y-a.y)<2.5*mf,marker=(pt,n,c,dx=0,dy=0)=>{const x=Math.max(2.7*mf,Math.min(100-2.7*mf,pt.x+dx*mf)),y=Math.max(2.7*mf,Math.min(100-2.7*mf,pt.y+dy*mf));ui.append(node('line',{x1:pt.x,y1:pt.y,x2:x,y2:y,stroke:c,'stroke-width':.35*mf}),node('circle',{cx:x,cy:y,r:2*mf,fill:'#fffdf7',stroke:c,'stroke-width':.55*mf}));const t=node('text',{x,y:y+.95*mf,'font-size':2.8*mf,'font-family':'system-ui','font-weight':'700','text-anchor':'middle',fill:c});t.textContent=n;ui.append(t)};
  marker(a,'1','#1d704b',-2.1,-2.1);marker(b,'2','#a84820',short?3.2:2.1,short?3.1:-2.1);
  const cursor=node('circle',{r:1.21*mf,fill:'#cf6a2b',stroke:'#fff9e9','stroke-width':.32*mf});ui.append(cursor);
  $s('nCount').textContent='Nét '+(idx+1)+' / '+total;$s('nPhase').textContent=s.phase;$s('nBar').max=total;$s('nBar').value=idx+1;$s('nDone').textContent=idx+' nét đã đi qua';
  $s('nName').textContent=s.label;$s('nText').textContent=s.tip;$s('nMiniName').textContent=(idx+1)+' · '+s.label;$s('nMiniText').textContent=s.tip;$s('nType').textContent=s.style==='paint'?'MỘT LỚP MÀU MỎNG':s.style==='brush'?'MỘT LƯỢT CỌ':s.style==='guide'?'NÉT DỰNG · LỰC RẤT NHẸ':s.style==='shade'?'NÉT BÓNG · LỰC VỪA':'MỘT NÉT CHÌ';
  $s('nCheck').textContent=s.style==='paint'?'Đi màu loãng trong vùng viền cam. Dừng tại mép vùng; bảo vệ các khoảng sáng đã chừa.':s.style==='guide'?'Nét này nên đủ nhạt để xóa sau. Đặt đầu bút ở chấm 1, nhìn tới chấm 2.':'So hai đầu nét với mốc 1 và 2. Hãy vẽ một nét cùng hướng, nhấc bút ở điểm cuối; không cần hoàn hảo như tranh mẫu.';
  $s('nNote').textContent=isPaint(s)?'Viền cam chỉ giới hạn vùng tô. Khi lên màu trên giấy, có thể dùng vài lượt cọ mềm trong đúng một vùng.':'Đường cam là nét mới. Các nét đã học giữ màu chì; đường trục nét đứt là mốc.';
  $s('nPrev').disabled=idx===0;$s('nNext').textContent=idx===total-1?'Hoàn thành bài':'Nét tiếp';$s('nSeek').value=idx+1;$s('nValue').textContent=idx+1;
  const ms=Math.max(650,Math.min(3400,Lp*28)),beg=performance.now(),staticMode=matchMedia('(prefers-reduced-motion: reduce)').matches||!animate;
  if(!isPaint(s))cur.setAttribute('opacity','0');
  path.style.strokeDasharray=String(Lp+1);
  const tick=(now)=>{if(run!==token)return;const t=staticMode?1:Math.min(1,(now-beg)/ms),len=t*Lp,pt=point(path,len);path.style.strokeDashoffset=String((1-t)*(Lp+1));cursor.setAttribute('cx',pt.x);cursor.setAttribute('cy',pt.y);if(isPaint(s))cur.setAttribute('opacity',String(s.opacity*Math.min(1,t*1.3)));if(t<1)frame=requestAnimationFrame(tick);else if(!isPaint(s))cur.setAttribute('opacity',s.opacity)};
  frame=requestAnimationFrame(tick);resize();clearTrace();save();
 }
 function jump(x){if(!lesson)return;idx=Math.max(0,Math.min(lesson.stages.length-1,x));render(true)}
 $s('nPrev').onclick=()=>jump(idx-1);$s('nReplay').onclick=()=>render(true);$s('nSeek').oninput=e=>jump(+e.target.value-1);
 $s('nRestart').onclick=()=>jump(0);$s('nGrid').onchange=$s('nGuides').onchange=()=>render(false);
 $s('nNext').onclick=()=>{if(idx<lesson.stages.length-1){jump(idx+1);return}const done=document.createElement('dialog');done.className='nov-complete';done.innerHTML='<form method="dialog"><h2>Đã đi hết '+lesson.stages.length+' nét.</h2><p>Đây là bài luyện dựng hình và lên màu cơ bản. Bạn có thể xem lại từng nét hoặc thử bài khác.</p><button class="action" value="close">Tiếp tục luyện</button></form>';document.body.append(done);done.onclose=()=>{done.remove();choose()};done.showModal()};
 // Local, optional trace practice. Compare the user's point sequence with the
 // sampled centerline using a tolerant distance/coverage metric, no grading gate.
 const canvas=$s('nUser'),cx=canvas.getContext('2d');let W=1,H=1;
 function resize(){const r=$s('nSheet').getBoundingClientRect();const k=Math.min(2,devicePixelRatio||1);W=Math.max(1,Math.round(r.width*k));H=Math.max(1,Math.round(r.height*k));canvas.width=W;canvas.height=H;drawTrace()}
 function clearTrace(){tracePoints=[];userStroke=null;drawing=false;drawTrace();if($s('nTrace').checked)$s('nFeedback').textContent=lesson&&isPaint(lesson.stages[idx])?'Bước tô màu: tự tô thử, không chấm nét.':'Hãy thử vẽ từ chấm 1 đến chấm 2.'}
 function drawTrace(){cx.clearRect(0,0,W,H);if(!tracePoints.length)return;cx.strokeStyle='rgba(26,105,83,.88)';cx.lineWidth=Math.max(1.5,W*.006);cx.lineCap=cx.lineJoin='round';cx.beginPath();tracePoints.forEach((p,i)=>cx[i?'lineTo':'moveTo'](p.x/100*W,p.y/100*H));if(tracePoints.length===1){cx.lineTo(tracePoints[0].x/100*W+.05,tracePoints[0].y/100*H)}cx.stroke()}
 const loc=e=>{const r=canvas.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*100,y:(e.clientY-r.top)/r.height*100}};
 function evaluate(){
  const g=lesson.stages[idx];if(isPaint(g)){$s('nFeedback').textContent='Đã tô thử. So với vùng màu viền cam rồi tiếp tục khi sẵn sàng.';return}
  const p=node('path',{d:g.d});$s('nSvg').append(p);const len=p.getTotalLength(),samples=Array.from({length:61},(_,i)=>point(p,len*i/60));p.remove();
  const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),min=(a,arr)=>Math.min(...arr.map(b=>dist(a,b)));
  const near=tracePoints.filter(a=>min(a,samples)<7).length/Math.max(1,tracePoints.length),cover=samples.filter(a=>min(a,tracePoints)<7).length/samples.length;
  const dir=dist(tracePoints[0],samples[0])<=dist(tracePoints[0],samples[60])+2;
  $s('nFeedback').textContent=near>.72&&cover>.72&&dir?'Nét đã gần đúng hướng và hình. Tốt!':!dir?'Thử bắt đầu ở chấm xanh 1, không phải chấm cam 2.':cover<.65?'Nét còn thiếu một đoạn: kéo tới điểm 2 hoặc thử xem lại.':'Nét hơi lệch mẫu. Giảm lực, kéo chậm hơn; có thể thử lại.';
 }
 canvas.onpointerdown=e=>{if(!lesson)return;drawing=true;canvas.setPointerCapture(e.pointerId);tracePoints=[loc(e)];drawTrace();e.preventDefault()};
 canvas.onpointermove=e=>{if(drawing){tracePoints.push(loc(e));drawTrace()}};
 canvas.onpointerup=e=>{if(drawing){tracePoints.push(loc(e));drawing=false;drawTrace();evaluate()}};
 canvas.onpointercancel=()=>{drawing=false};
 $s('nFocus').onclick=()=>{focus=!focus;if(focus&&$s('nTrace').checked){$s('nTrace').checked=false;canvas.hidden=true;$s('nTraceBar').hidden=true}$s('nFocus').textContent=focus?'Xem toàn thân':'Phóng nét đang học';render(true)};
 $s('nTrace').onchange=()=>{if($s('nTrace').checked&&focus){focus=false;$s('nFocus').textContent='Phóng nét đang học';render(false)}canvas.hidden=!$s('nTrace').checked;$s('nTraceBar').hidden=canvas.hidden;clearTrace();resize()};
 $s('nUndo').onclick=clearTrace;
 new ResizeObserver(()=>{if(!N.hidden&&!$s('nWork').hidden)resize()}).observe($s('nSheet'));
 // The old six-raster-image gallery remains directly available on all supported studies.
 document.querySelector('#home .hero .copy p').textContent='Học từng nét nhỏ ngay từ trang giấy trắng. Tập nét chì, dựng hình, rồi xem sáu hình ChatGPT của tranh mẫu.';
 $s('heroFile').innerHTML='Bắt đầu vẽ từng nét';$s('heroFile').onclick=choose;
 $s('heroLib').textContent='Kho tranh ChatGPT';
 document.querySelector('#heroLesson .tag').textContent=StrokeBook['ben-song'].stages.length+' nét/6 tranh';
 document.querySelector('.library .libtop p').textContent='12 tranh 2D do ChatGPT tạo. Chạm tranh để học từng nét, hoặc mở sáu ảnh tham khảo trong bài.';
 window.BeginnerStroke={enter,choose,hide:novHide};
})();
