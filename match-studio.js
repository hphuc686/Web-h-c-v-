/* Học đúng ảnh mẫu — image-registered reconstruction.
 * Ink pixel ownership is generated from the reference's traced paths.
 * A separate region-id mask partitions all source pixels. A paint action copies
 * only that region's original decoded pixels. No final picture replacement.
 */
(()=>{
 'use strict';
 const E=id=>document.getElementById(id),clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),NS='http://www.w3.org/2000/svg';
 const pane=document.createElement('section');pane.id='matchStudio';pane.hidden=true;pane.className='shell matched';
 pane.innerHTML=`
 <div class="match-head"><button id="maBack" class="outline">‹ Thư viện</button><span>VẼ ĐẸP TỪ NÉT ĐƠN GIẢN</span></div>
 <div class="match-title"><div><h1 id="maTitle"></h1><p id="maSub">Các nét và mảng màu lấy từ cùng một ảnh.</p></div><button id="maOther" class="outline">Nhập ảnh khác</button></div>
 <p id="maLoading" role="status">Đang mở dữ liệu đường nét…</p>
 <div id="maMain" hidden>
  <div class="match-mode"><div><strong id="maModeTitle">Bản dễ cho người mới</strong><small id="maModeDesc">Đường nét chính, bỏ bớt chi tiết vụn.</small></div><div><button id="maSimple" class="outline" aria-pressed="true">Dễ học</button><button id="maDetailed" class="outline" aria-pressed="false">Chi tiết</button></div></div>
  <div id="maLocalTools" class="match-local" hidden><label>Kiểu ảnh <select id="maLocalMode"><option value="auto">Tự nhận dạng</option><option value="line">Tranh nét / anime</option><option value="photo">Ảnh chụp</option></select></label><label>Chi tiết <select id="maLocalDetail"><option value="0">Dễ theo</option><option value="1">Vừa</option><option value="2" selected>Chi tiết</option></select></label><button id="maRetune" class="outline">Phác lại</button></div>
  <div class="match-progress"><div><strong id="maCount"></strong><span id="maPhase"></span></div><progress id="maBar" max="100" value="1"></progress><small id="maTotals"></small></div>
  <div class="match-layout">
   <div class="match-left">
    <div class="match-tools"><button id="maZoom" class="outline">Phóng nét</button><label><input id="maGuide" type="checkbox" checked> Chỉ nét</label><label class="match-range">Ảnh gốc <input id="maCompare" type="range" min="0" max="100" value="0"><output id="maOpacity">0%</output></label></div>
    <div class="match-compare-buttons"><button id="maPure" class="outline">Bài đang vẽ 0%</button><button id="maHalf" class="outline">Chồng ảnh 50%</button><button id="maFullRef" class="outline">Ảnh gốc 100%</button></div>
    <div id="maViewport" class="match-viewport"><div id="maPaper" class="match-paper">
     <canvas id="maCanvas" aria-label="Bức vẽ tự tích lũy từ từng nét và mảng màu gốc"></canvas>
     <canvas id="maHighlight" aria-hidden="true"></canvas>
     <img id="maOverlay" alt="" aria-hidden="true">
     <svg id="maSvg" aria-label="Điểm bắt đầu và hướng nét" role="img"></svg>
    </div></div>
    <div class="nov-legend"><span><i class="start">1</i> Đặt bút</span><span><i class="end">2</i> Nhấc bút</span><span><i class="sample"></i> Nét / vùng mới</span></div>
    <div class="match-tip"><div class="match-stephead"><strong id="maStep"></strong><span id="maColor"></span></div><p id="maTip"></p></div>
    <div class="match-actions"><button id="maPrev" class="outline">Trước</button><button id="maReplay" class="outline">↻ Xem lại</button><button id="maNext" class="action">Nét tiếp</button></div>
    <label class="nov-scrub">Đến bước <input id="maSeek" type="range" min="1" max="1" value="1"><output id="maSeekLabel">1</output></label>
    <div class="match-jump"><button id="maInkDone" class="outline">Xem toàn bộ VIỀN NÉT</button><button id="maColorDone" class="outline">Xem bản TÔ MÀU hoàn chỉnh</button><button id="maRestart" class="outline">Về bước 1</button><button id="maSave" class="outline">Lưu PNG đang vẽ</button></div>
   </div>
   <aside class="match-right">
    <h2>Ảnh mẫu chính xác</h2><img id="maReference" alt="Ảnh mẫu dùng để tạo mọi nét và vùng màu">
    <p id="maNote"></p><p class="match-note" id="maMethodNote">Giữ dáng và đặc điểm nhận diện nhưng bỏ nét vụn. Phần màu học theo mảng phẳng, không cần tô từng điểm ảnh.</p>
    <div class="match-proof"><strong id="maProof"></strong><small id="maProofNote"></small></div>
   </aside>
  </div>
  <h2 class="match-chaptertitle">Chặng học theo ảnh mẫu</h2><div id="maChapters" class="match-chapters"></div>
 </div>`;
 E('traceStudio').after(pane);
 const oldOpen=openLesson,oldLibrary=library,oldHome=home,sourceAssets=new Set(typeof MatchedAssets==='undefined'?[]:MatchedAssets);
 let D=null,source=null,inkPixels=null,inkOwners=null,colorIds=null,W=0,H=0,index=0,request=0,animation=0,zoom=false,local=false,origin=null,meta=null,referenceUrl='',pixelBuffer=null,elapsed=0;
 const canvas=E('maCanvas'),g=canvas.getContext('2d',{willReadFrequently:true}),highlight=E('maHighlight'),hg=highlight.getContext('2d'),svg=E('maSvg');
 const ids=(arr)=>{const r=new Uint16Array(arr.length/4);for(let i=0;i<r.length;i++)r[i]=arr[4*i]+arr[4*i+1]*256;return r};
 function hide(){pane.hidden=true;request++;cancelAnimationFrame(animation)}
 function prepare(title,info){hide();window.ArtistStudio?.hide();origin=info;meta=null;D=null;pane.hidden=false;E('home').hidden=true;E('studio').hidden=true;E('novice').hidden=true;E('traceStudio').hidden=true;E('animeGallery').hidden=true;E('maTitle').textContent=title;E('maMain').hidden=true;E('maLoading').hidden=false;E('maLoading').textContent='Đang dựng các nét đúng vị trí trong tranh…';window.scrollTo(0,0)}
 function img(url){return new Promise((a,b)=>{const i=new Image();i.onload=()=>a(i);i.onerror=()=>b(Error('Không đọc được hình '+url));i.src=url})}
 function pixels(im,w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,w,h);return x.getImageData(0,0,w,h).data}
 function setup(data,src,line,owners,regions,url,l=false){
  D=data;W=D.w;H=D.h;source=src;inkPixels=line;inkOwners=owners;colorIds=regions;referenceUrl=url;local=l;
  if(source.length!==W*H*4||colorIds.length!==W*H||(!D.simple&&inkOwners.length!==W*H))throw Error('Dữ liệu khung hình không khớp.');
  if(colorIds.some(x=>x===0||x>D.regions.length)||(!D.simple&&inkOwners.some(x=>x>D.paths.length)))throw Error('Mặt nạ nét hoặc màu bị sai chỉ số.');
  canvas.width=highlight.width=W;canvas.height=highlight.height=H;svg.setAttribute('viewBox','0 0 '+W+' '+H);
  const paper=E('maPaper');paper.style.aspectRatio=W+' / '+H;paper.style.setProperty('--aspect',String(W/H));paper.classList.remove('zoom');zoom=false;
  pixelBuffer=g.createImageData(W,H);E('maReference').src=url;E('maOverlay').src=url;E('maCompare').value=0;E('maGuide').checked=true;E('maZoom').textContent='Phóng nét';E('maLocalTools').hidden=!l;updateCompare();
  const count=D.paths.length+D.regions.length;E('maLoading').hidden=true;E('maMain').hidden=false;E('maSeek').max=count;E('maBar').max=count;E('maTotals').textContent=D.paths.length+' đường nét · '+D.regions.length+' vùng màu riêng';
  E('maSub').textContent=(l?'Ảnh riêng xử lý trên thiết bị':'Một ảnh nguồn duy nhất')+' · '+(D.simple?'Nét chính và màu đơn giản':'Nét và màu giữ nguyên tọa độ nguồn');
  E('maSimple').setAttribute('aria-pressed',String(!!D.simple));E('maDetailed').setAttribute('aria-pressed',String(!D.simple));
  E('maModeTitle').textContent=D.simple?'Bản phác tự động · thử nghiệm':'Bản truy vết chi tiết · thử nghiệm';
  E('maModeDesc').textContent=D.simple?(D.manual?'Đường cong do Xưởng Nét phác tay theo đúng ảnh.':'Phác tự động: ưu tiên đường lớn, bỏ kết cấu vụn.'):'Truy vết đầy đủ, dành cho người đã quen vẽ.';
  E('maMethodNote').textContent=D.simple?'Bản đơn giản ưu tiên dáng và các nét nhận diện. Chỉ tô một nhóm màu phẳng mỗi lượt; có thể lược bớt bóng và kết cấu. Ảnh gốc để đối chiếu, không tự thay tranh ở bước cuối.':'Nét lấy từ vị trí của ảnh. Mỗi lượt màu thêm đúng vùng nguồn và sắc độ. Không đổi sang tranh khác.';
  E('maNote').textContent=origin?.note||'Hình đối chiếu chính là ảnh dùng để tính toàn bộ bài học.';
  E('maProof').textContent=D.simple?'Giảm chi tiết để luyện trên giấy':'Nét và màu cùng ảnh gốc';
  E('maProofNote').textContent=D.simple?(D.manual?'Các nét đã được phác tay từ chính ảnh mẫu.':'Đường nét chính được chọn tự động; một số nét nhỏ có thể thiếu. Bật Chi tiết nếu cần.'):(l?'Vị trí được lấy tự động trên thiết bị.':'Bản tô chi tiết giữ các vùng màu nguồn.');
  const chapters=[];[...D.paths,...D.regions].forEach((q,n)=>{if(n===0||q.phase!==chapters.at(-1)?.phase)chapters.push({phase:q.phase,n})});
  E('maChapters').innerHTML=chapters.map(x=>'<button class="outline" data-step="'+x.n+'">'+esc(x.phase)+' · '+(x.n+1)+'</button>').join('');
  E('maChapters').querySelectorAll('button').forEach(b=>b.onclick=()=>jump(+b.dataset.step,false));
  index=0;if(!l&&data.id)try{index=clamp(+localStorage.getItem((D.simple?'netSimpleV7:':'netMatchedV6:')+data.id)||0,0,count-1)}catch{}render(true);window.scrollTo(0,0)
 }
 async function open(id,title,info={},detailed=false){
  if(!detailed&&!info.experimental&&window.ArtistStudio?.has(id)){window.ArtistStudio.open(id,title,info);return}
  prepare(title,{...info,id});let ticket=request;
  try{
   const base='art/'+id+'/',response=await fetch(base+(detailed?'match.json':'simple.json'));if(!response.ok)throw Error('Không tìm thấy bài học.');
   const d=await response.json();
   if(!detailed){const [a,e]=await Promise.all([img(base+'6.webp'),img(base+'simple-regions.png')]);if(ticket!==request)return;setup(d,pixels(a,d.w,d.h),null,null,ids(pixels(e,d.w,d.h)),base+'6.webp',false);return}
   const [a,b,c,e]=await Promise.all([img(base+'6.webp'),img(base+'match-ink.png'),img(base+'match-ink-owner.png'),img(base+'match-regions.png')]);
   if(ticket!==request)return;
   if(a.naturalWidth!==d.w||a.naturalHeight!==d.h)throw Error('Kích thước tranh đã thay đổi.');
   setup(d,pixels(a,d.w,d.h),pixels(b,d.w,d.h),ids(pixels(c,d.w,d.h)),ids(pixels(e,d.w,d.h)),base+'6.webp',false);
  }catch(e){if(ticket===request){E('maLoading').textContent='Không mở được dữ liệu khớp ảnh: '+(e.message||'lỗi không xác định')+'. Ảnh gốc vẫn còn trong thư viện.'}}
 }
 function switchMode(detail){if(!D||!!D.simple===!detail)return;const p=origin;if(p?.upload)fromUpload(p.file,detail?2:0,E('maLocalMode').value,detail);else if(p?.id)open(p.id,E('maTitle').textContent,p,detail)}
 E('maSimple').onclick=()=>switchMode(false);E('maDetailed').onclick=()=>switchMode(true);
 function renderLayer(){
  const n=D.paths.length,limit=Math.min(index+1,n),paint=Math.max(0,index+1-n),p=pixelBuffer.data;
  if(D.simple){
   const colors=[[255,255,255],...D.regions.map(r=>[1,3,5].map(i=>parseInt(r.color.slice(i,i+2),16)))];
   for(let i=0,j=0;i<colorIds.length;i++,j+=4){const c=colors[paint&&colorIds[i]<=paint?colorIds[i]:0];p[j]=c[0];p[j+1]=c[1];p[j+2]=c[2];p[j+3]=255}g.putImageData(pixelBuffer,0,0);
   g.lineJoin=g.lineCap='round';g.strokeStyle='#252d31';
   for(let j=0;j<limit;j++){const q=D.paths[j];g.lineWidth=q.width;g.stroke(new Path2D(q.d))}
   E('maProof').textContent=paint===D.regions.length?'Hoàn thành bản vẽ đơn giản':'Giảm chi tiết để luyện trên giấy';delete E('maProof').dataset.mismatch;delete E('maProof').dataset.maxError;return
  }
  for(let i=0,j=0;i<inkOwners.length;i++,j+=4){
   if(paint&&colorIds[i]&&colorIds[i]<=paint){p[j]=source[j];p[j+1]=source[j+1];p[j+2]=source[j+2];p[j+3]=source[j+3]}
   else if(inkOwners[i]&&inkOwners[i]<=limit){p[j]=inkPixels[j];p[j+1]=inkPixels[j+1];p[j+2]=inkPixels[j+2];p[j+3]=255}
   else{p[j]=p[j+1]=p[j+2]=p[j+3]=255}
  }g.putImageData(pixelBuffer,0,0);
  if(paint===D.regions.length){
   const actual=g.getImageData(0,0,W,H).data;let bad=0,max=0;for(let i=0;i<actual.length;i+=4){let d=Math.max(Math.abs(actual[i]-source[i]),Math.abs(actual[i+1]-source[i+1]),Math.abs(actual[i+2]-source[i+2]),Math.abs(actual[i+3]-source[i+3]));if(d)bad++;max=Math.max(max,d)}
   E('maProof').textContent=bad?'Có '+bad+' điểm ảnh khác nguồn':'Bản tô hoàn chỉnh khớp '+(W*H).toLocaleString('vi-VN')+' điểm ảnh';
   E('maProof').dataset.mismatch=String(bad);E('maProof').dataset.maxError=String(max)
  }else{E('maProof').textContent='Nét và màu cùng ảnh gốc';delete E('maProof').dataset.mismatch;delete E('maProof').dataset.maxError}
 }
 function updateCompare(){const x=+E('maCompare').value;E('maOpacity').textContent=x+'%';E('maOverlay').style.opacity=x/100;svg.style.opacity=x===100?'0':'1';highlight.style.opacity=x===100?'0':'1'}
 E('maCompare').oninput=updateCompare;for(let [id,pct] of [['maPure',0],['maHalf',50],['maFullRef',100]])E(id).onclick=()=>{E('maCompare').value=pct;updateCompare()};
 const make=(tag,a)=>{let el=document.createElementNS(NS,tag);Object.entries(a).forEach(([k,v])=>el.setAttribute(k,v));return el};
 function marker(pos,n,color,dx,dy){
  let m=Math.max(W,H),r=m*.014,x=clamp(pos.x+dx*r,1.8*r,W-1.8*r),y=clamp(pos.y+dy*r,1.8*r,H-1.8*r);
  svg.append(make('line',{x1:pos.x,y1:pos.y,x2:x,y2:y,stroke:color,'stroke-width':r*.16}),make('circle',{cx:x,cy:y,r,fill:'#fffef6',stroke:color,'stroke-width':r*.24}));const t=make('text',{x,y:y+r*.33,fill:color,'font-size':r*1.32,'font-family':'system-ui','font-weight':'700','text-anchor':'middle'});t.textContent=n;svg.append(t)
 }
 function describe(q,isColor){
  let b=q.b,x=(b[0]+b[2])/2/W,y=(b[1]+b[3])/2/H,side=x<.36?'bên trái':x>.64?'bên phải':'ở giữa',vertical=y<.28?'phía trên':y>.72?'phía dưới':'ở khoảng giữa';
  if(isColor){return D.simple?'Dùng màu '+q.color+' tô các mảng được đánh dấu cam. Tô phẳng đều tay; chưa cần vẽ bóng nhỏ hoặc chuyển sắc như ảnh gốc.':'Tô đúng vùng màu '+side+' '+vertical+' được viền cam, màu gợi ý '+q.color+'. Chỉ thêm mảng này; giữ những nét và mảng đã học.'}
  let pts=q.d.match(/[-+]?\d*\.?\d+/g)?.map(Number)||[],a=pts.slice(0,2),z=pts.slice(-2),dx=z[0]-a[0],dy=z[1]-a[1],dir=Math.hypot(dx,dy)<Math.max(W,H)*.012?'theo đường cong khép':Math.abs(dx)>Math.abs(dy)*1.5?(dx>0?'sang phải':'sang trái'):Math.abs(dy)>Math.abs(dx)*1.5?(dy>0?'xuống':'lên'):'chéo '+(dx>=0?'phải':'trái')+(dy>=0?' xuống':' lên');
  return (q.name&&q.name!==q.phase?q.name+'. ':'')+'Đặt chì ở chấm 1, '+side+' '+vertical+'. Kéo '+dir+' theo đường cam, nhấc bút ở chấm 2. '+(q.len>Math.max(W,H)*.07?'Giữ lực nhẹ và đi một đường dài liên tục.':'Đi chậm; phóng nét nếu cần thấy rõ chỗ cong và điểm dừng.');
 }
 function paintGuide(q){if(!E('maGuide').checked)return;const a=hg.createImageData(W,H),p=a.data;for(let y=q.b[1];y<q.b[3];y++)for(let x=q.b[0];x<q.b[2];x++){let i=y*W+x;if(colorIds[i]!==q.id)continue;let j=4*i,border=x===0||y===0||x===W-1||y===H-1||colorIds[i-1]!==q.id||colorIds[i+1]!==q.id||colorIds[i-W]!==q.id||colorIds[i+W]!==q.id;p[j]=225;p[j+1]=105;p[j+2]=40;p[j+3]=border?200:42}hg.putImageData(a,0,0)}
 function clearGuide(){cancelAnimationFrame(animation);svg.replaceChildren();hg.clearRect(0,0,W,H)}
 function render(anim){
  if(!D)return;clearGuide();renderLayer();const n=D.paths.length,total=n+D.regions.length,isColor=index>=n,q=isColor?D.regions[index-n]:D.paths[index];if(!q)return;meta=q;
  if(!local&&D.id)try{localStorage.setItem((D.simple?'netSimpleV7:':'netMatchedV6:')+D.id,String(index))}catch{}
  E('maCount').textContent='Bước '+(index+1)+' / '+total;E('maPhase').textContent=q.phase;E('maBar').value=index+1;
  E('maStep').textContent=isColor?'Tô nhóm màu '+(index-n+1)+' / '+D.regions.length:'Nét '+(index+1)+' / '+n+' · '+(q.name||q.phase);
  E('maTip').textContent=describe(q,isColor);E('maColor').style.background=isColor?q.color:'transparent';E('maColor').textContent=isColor?q.color:'';
  E('maPrev').disabled=index===0;E('maNext').disabled=index===total-1;E('maNext').textContent=index===total-1?'Đã hoàn thành':index===n-1?'Bắt đầu tô màu':isColor?'Màu tiếp':'Nét tiếp';E('maSeek').value=index+1;E('maSeekLabel').textContent=index+1;
  if(isColor){if(index<total-1)paintGuide(q);if(zoom)centerOn(q);return}
  if(!E('maGuide').checked){if(zoom)centerOn(q);return}
  let width=Math.max(1.8,Math.max(W,H)*.0032),p=make('path',{d:q.d,fill:'none',stroke:'#d06329','stroke-width':width,'stroke-linecap':'round','stroke-linejoin':'round',opacity:.9});svg.append(p);
  const length=Math.max(.1,p.getTotalLength()),a=p.getPointAtLength(0),b=p.getPointAtLength(length),close=Math.hypot(a.x-b.x,a.y-b.y)<width*3;
  marker(a,'1','#237752',-1.45,-1.45);marker(b,'2','#aa5025',close?2.2:1.45,close?2.05:-1.45);
  p.style.strokeDasharray=String(length+1);let start=performance.now(),ms=clamp(length*5.5,450,3000);
  const dot=make('circle',{r:width*.8,fill:'#cb5521',stroke:'#fff','stroke-width':width*.25});svg.append(dot);
  const tick=t=>{let v=(!anim||matchMedia('(prefers-reduced-motion: reduce)').matches)?1:Math.min(1,(t-start)/ms);p.style.strokeDashoffset=(1-v)*(length+1);let z=p.getPointAtLength(v*length);dot.setAttribute('cx',z.x);dot.setAttribute('cy',z.y);if(v<1)animation=requestAnimationFrame(tick)};animation=requestAnimationFrame(tick);if(zoom)centerOn(q)
 }
 function centerOn(q){const p=E('maPaper'),v=E('maViewport');requestAnimationFrame(()=>{const b=q.b;const xx=(b[0]+b[2])/2/W*p.clientWidth,yy=(b[1]+b[3])/2/H*p.clientHeight;v.scrollLeft=Math.max(0,xx-v.clientWidth/2);v.scrollTop=Math.max(0,yy-v.clientHeight/2)})}
 function jump(i,anim=true){if(!D)return;index=clamp(i,0,D.paths.length+D.regions.length-1);if(anim)E('maGuide').checked=true;render(anim);if(anim&&matchMedia('(max-width:500px)').matches)E('maViewport').scrollIntoView({block:'start',behavior:'instant'})}
 E('maPrev').onclick=()=>jump(index-1);E('maNext').onclick=()=>jump(index+1);E('maReplay').onclick=()=>{E('maGuide').checked=true;E('maCompare').value=0;updateCompare();render(true)};
 E('maSeek').oninput=e=>jump(+e.target.value-1,false);E('maGuide').onchange=()=>render(false);
 E('maInkDone').onclick=()=>{E('maGuide').checked=false;E('maCompare').value=0;updateCompare();jump(Math.max(0,D.paths.length-1),false)};
 E('maColorDone').onclick=()=>{E('maGuide').checked=false;E('maCompare').value=0;updateCompare();jump(D.paths.length+D.regions.length-1,false)};
 E('maRestart').onclick=()=>{E('maGuide').checked=true;E('maCompare').value=0;updateCompare();jump(0,true)};
 E('maZoom').onclick=()=>{zoom=!zoom;E('maPaper').classList.toggle('zoom',zoom);E('maZoom').textContent=zoom?'Xem cả tranh':'Phóng nét';if(zoom&&meta)centerOn(meta);else E('maViewport').scrollTo(0,0)};
 E('maSave').onclick=()=>{if(!D)return;const a=document.createElement('a');a.download='xuong-net-khop-anh.png';a.href=canvas.toDataURL('image/png');a.click()};
 E('maBack').onclick=()=>{if(origin?.anime){let p=origin;hide();AnimeGallery.open(p.series,p.full?'body':'portrait')}else library()};
 E('maOther').onclick=()=>{E('upload').showModal();E('status').textContent=''};
 for(const id of ['brand','navLib','navBegin','navAnime','heroFile','heroLib'])E(id)?.addEventListener('click',hide,{capture:true});
 library=function(){hide();oldLibrary()};home=function(){hide();oldHome()};
 openLesson=function(i){let id=i?.artDir?.split('/')[1];if(i?.generated&&sourceAssets.has(id)){open(id,i.title,{note:'Tranh ChatGPT '+i.title+'. Bài học lấy trực tiếp tất cả nét và vùng tô màu từ tranh này.'});return}hide();oldOpen(i)};
 // Uploaded images: local color clustering/connected regions and the existing
 // multi-scale image-dependent contour extractor. Original pixels are NOT
 // posted to a server. Color reconstruction is exact at the processing size.
 function localColor(src,w,h){
  const n=w*h,k=24,bin=new Map();for(let i=0;i<n;i+=Math.max(1,Math.floor(n/5000))){const j=i*4;let r=src[j],g=src[j+1],b=src[j+2],key=(r>>4)*256+(g>>4)*16+(b>>4);if(!bin.has(key))bin.set(key,[r,g,b,1]);else{const z=bin.get(key);z[0]+=r;z[1]+=g;z[2]+=b;z[3]++}}
  const samples=[...bin.values()].map(a=>[a[0]/a[3],a[1]/a[3],a[2]/a[3],a[3]]).sort((a,b)=>.299*(a[0]-b[0])+.587*(a[1]-b[1])+.114*(a[2]-b[2]));
  let cent=Array.from({length:k},(_,i)=>samples[Math.min(samples.length-1,Math.floor((i+.5)*samples.length/k))].slice(0,3));
  const nearest=(r,g,b)=>{let min=Infinity,id=0;for(let j=0;j<k;j++){const a=cent[j],d=(r-a[0])**2*.31+(g-a[1])**2*.49+(b-a[2])**2*.2;if(d<min){min=d;id=j}}return id};
  for(let it=0;it<6;it++){let s=Array.from({length:k},()=>[0,0,0,0]);for(const a of samples){let x=s[nearest(a[0],a[1],a[2])];for(let j=0;j<3;j++)x[j]+=a[j]*a[3];x[3]+=a[3]}cent=cent.map((a,j)=>s[j][3]?s[j].slice(0,3).map(x=>x/s[j][3]):a)}
  const q=new Uint8Array(n),cache=new Map();for(let i=0;i<n;i++){let j=i*4,key=((src[j]>>3)<<10)|((src[j+1]>>3)<<5)|(src[j+2]>>3);if(!cache.has(key))cache.set(key,nearest(src[j],src[j+1],src[j+2]));q[i]=cache.get(key)}
  const visited=new Uint8Array(n),lab=new Int32Array(n),queue=new Uint32Array(n),components=[];let serial=0;
  function neighbors(i,fn){if(i%w)fn(i-1);if(i%w<w-1)fn(i+1);if(i>=w)fn(i-w);if(i<n-w)fn(i+w)}
  for(let i=0;i<n;i++){if(visited[i])continue;let head=0,tail=1;queue[0]=i;visited[i]=1;let c=q[i];while(head<tail){let p=queue[head++];neighbors(p,x=>{if(!visited[x]&&q[x]===c){visited[x]=1;queue[tail++]=x}})}
   if(tail>=Math.max(9,n*.00011)){serial++;for(let j=0;j<tail;j++)lab[queue[j]]=serial;components.push({old:serial,n:tail})}
  }
  components.sort((a,b)=>b.n-a.n);let keep=components.slice(0,175);if(!keep.length){keep=[{old:1,n:n}];lab.fill(1)}
  let map=new Int32Array(serial+2);keep.forEach((a,i)=>map[a.old]=i+1);let labels=new Uint16Array(n),head=0,tail=0;for(let i=0;i<n;i++){labels[i]=map[lab[i]];if(labels[i])queue[tail++]=i}
  while(head<tail){const p=queue[head++];neighbors(p,i=>{if(!labels[i]){labels[i]=labels[p];queue[tail++]=i}})}
  let stats=Array.from({length:keep.length+1},()=>({n:0,s:[0,0,0],c:[0,0],b:[w,h,0,0]}));for(let i=0;i<n;i++){let a=stats[labels[i]],x=i%w,y=(i/w)|0;a.n++;a.c[0]+=x;a.c[1]+=y;for(let j=0;j<3;j++)a.s[j]+=src[4*i+j];a.b[0]=Math.min(a.b[0],x);a.b[1]=Math.min(a.b[1],y);a.b[2]=Math.max(a.b[2],x+1);a.b[3]=Math.max(a.b[3],y+1)}
  let regions=stats.slice(1).map((a,i)=>({old:i+1,n:a.n,b:a.b,c:a.c.map(x=>x/a.n),color:'#'+a.s.map(x=>Math.round(x/a.n).toString(16).padStart(2,'0')).join(''),phase:a.n>n*.009?'Mảng màu chính':'Bóng, nếp và điểm màu'}));
  const rank={'Mảng màu chính':0,'Bóng, nếp và điểm màu':1};regions.sort((a,b)=>rank[a.phase]-rank[b.phase]||b.n-a.n);const ren=new Uint16Array(regions.length+1);regions.forEach((r,i)=>{r.id=i+1;ren[r.old]=i+1;delete r.old});for(let i=0;i<n;i++)labels[i]=ren[labels[i]];return {regions,labels}
 }
 function localInk(raw,w,h){
  const f=raw.frame,paths=[],owner=new Uint16Array(w*h),N=w*h;
  const c=document.createElement('canvas');c.width=w;c.height=h;const ctx=c.getContext('2d',{willReadFrequently:true});ctx.fillStyle='#fff';ctx.fillRect(0,0,w,h);ctx.strokeStyle='#454545';ctx.lineWidth=Math.max(.8,Math.max(w,h)/500);ctx.lineJoin=ctx.lineCap='round';
  const coords=pt=>[(pt[0]-f.x)/f.w*w,(pt[1]-f.y)/f.h*h];
  for(const [i,p] of raw.paths.entries()){
   const pts=p.pts.map(coords);
   const d=pts.map(([x,y],j)=>(j?'L':'M')+x.toFixed(2)+' '+y.toFixed(2)).join(' ');let b=[w,h,0,0],length=0;
   ctx.stroke(new Path2D(d));for(let j=0;j<pts.length;j++){let [x,y]=pts[j];b[0]=Math.min(b[0],Math.floor(x));b[1]=Math.min(b[1],Math.floor(y));b[2]=Math.max(b[2],Math.ceil(x)+1);b[3]=Math.max(b[3],Math.ceil(y)+1);if(!j)continue;let [ax,ay]=pts[j-1],d=Math.hypot(x-ax,y-ay),steps=Math.max(1,Math.ceil(d*1.5));length+=d;for(let a=0;a<=steps;a++){let z=clamp(Math.round(ax+(x-ax)*a/steps),0,w-1)+w*clamp(Math.round(ay+(y-ay)*a/steps),0,h-1);owner[z]=i+1}}
   paths.push({d,b,phase:p.phase,len:length,width:ctx.lineWidth})
  }
  const rgba=ctx.getImageData(0,0,w,h).data;
  // Assign the anti-aliased neighboring line pixels to the nearest active
  // stroke. Non-ink pixels remain paper white.
  for(let i=0;i<N;i++){if(rgba[i*4]>=254){owner[i]=0;continue}if(owner[i])continue;let x=i%w,y=(i/w)|0;outer:for(let rad=1;rad<=3;rad++)for(let dy=-rad;dy<=rad;dy++)for(let dx=-rad;dx<=rad;dx++){let xx=x+dx,yy=y+dy;if(xx>=0&&xx<w&&yy>=0&&yy<h&&owner[yy*w+xx]){owner[i]=owner[yy*w+xx];break outer}}}
  return {paths,owner,rgba}
 }
 function simpleLocal(raw,color,w,h){
  const paths=raw.paths.map(p=>{const pts=p.pts.map(a=>[(a[0]-raw.frame.x)/raw.frame.w*w,(a[1]-raw.frame.y)/raw.frame.h*h]);let len=0;for(let i=1;i<pts.length;i++)len+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);let b=[Math.min(...pts.map(q=>q[0])),Math.min(...pts.map(q=>q[1])),Math.max(...pts.map(q=>q[0])),Math.max(...pts.map(q=>q[1]))];return {pts,len,b,phase:p.phase}}).filter(p=>p.len>=Math.max(w,h)*.013);const scale=Math.max(w,h),picked=[],seen=new Uint8Array(40*40);
  const cells=p=>p.pts.map(q=>clamp(Math.floor(q[0]/w*40),0,39)+40*clamp(Math.floor(q[1]/h*40),0,39));
  for(let k=0;k<66&&paths.length;k++){let best=-1,value=0;for(let j=0;j<paths.length;j++){const p=paths[j],a=cells(p),nov=a.filter(i=>!seen[i]).length/a.length,v=p.len*(.2+.8*nov);if(v>value){value=v;best=j}}if(best<0)break;const p=paths.splice(best,1)[0];for(const i of cells(p))seen[i]=1;picked.push(p)}
  if(!picked.length&&raw.paths.length){const p=raw.paths[0],pts=p.pts.map(a=>[(a[0]-raw.frame.x)/raw.frame.w*w,(a[1]-raw.frame.y)/raw.frame.h*h]);picked.push({pts,b:[0,0,w,h],phase:p.phase,len:scale*.05})}
  picked.sort((a,b)=>b.len-a.len);const pathsOut=picked.map((p,i)=>{const fmt=q=>q.map(x=>x.toFixed(1)).join(' ');let d='M '+fmt(p.pts[0]);for(let j=1;j<p.pts.length-1;j++){let a=p.pts[j],b=p.pts[j+1];d+=' Q '+fmt(a)+' '+fmt([(a[0]+b[0])/2,(a[1]+b[1])/2])}d+=' L '+fmt(p.pts.at(-1));return {d,b:p.b.map((x,j)=>j<2?Math.floor(x):Math.ceil(x)),len:p.len,phase:i<15?'Đường bao lớn':'Nét định hình',width:Math.max(1,scale*.0026)}});
  const hex=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),dist=(a,b)=>a.reduce((s,x,j)=>s+(x-b[j])**2,0),src=color.regions.map(r=>({...r,rgb:hex(r.color)}));let centers=[src[0]];while(centers.length<Math.min(12,src.length)){let best,v=0;for(let q of src){let sc=Math.min(...centers.map(c=>dist(c.rgb,q.rgb)))*Math.sqrt(q.n);if(sc>v){best=q;v=sc}}if(!best||v<10)break;centers.push(best)}
  const groups=centers.map((q,i)=>({id:i+1,b:[w,h,0,0],color:q.color,phase:i<4?'Màu phẳng chính':'Màu đậm và điểm nhấn',n:0})),mapping=new Uint16Array(src.length+1);
  for(let q of src){let j=centers.map(c=>dist(c.rgb,q.rgb)).reduce((best,x,i,a)=>x<a[best]?i:best,0),g=groups[j];mapping[q.id]=j+1;g.n+=q.n;g.b=[Math.min(g.b[0],q.b[0]),Math.min(g.b[1],q.b[1]),Math.max(g.b[2],q.b[2]),Math.max(g.b[3],q.b[3])]}
  const labels=color.labels.map(x=>mapping[x]);return {paths:pathsOut,regions:groups,labels}
 }
 async function fromUpload(l,level=0,mode=l.mode||'auto',detailed=level===2){
  prepare(l.title,{upload:true,file:l,note:'Ảnh riêng do Sếp nhập. Hệ thống xử lý đường viền và vùng màu, không phải tạo sinh hay nhận diện chủ thể bằng AI. Không gửi ảnh lên máy chủ.'});let ticket=request;
  try{await new Promise(r=>requestAnimationFrame(()=>setTimeout(r,20)));
   const k=Math.min(1,[520,650,780][level]/Math.max(l.source.width,l.source.height)),w=Math.round(l.source.width*k),h=Math.round(l.source.height*k),c=document.createElement('canvas');c.width=w;c.height=h;let ctx=c.getContext('2d',{willReadFrequently:true});ctx.fillStyle='#fff';ctx.fillRect(0,0,w,h);ctx.drawImage(l.source,0,0,w,h);const src=ctx.getImageData(0,0,w,h).data;
   const raw=TraceEngine.extract(src,w,h,{detail:level,mode});if(!raw.paths.length)throw Error('Ảnh không có đường nét rõ để dạy.');
   const color=localColor(src,w,h);if(ticket!==request)return;
   if(!detailed){const s=simpleLocal(raw,color,w,h);setup({w,h,simple:true,paths:s.paths,regions:s.regions},src,null,null,s.labels,c.toDataURL('image/png'),true)}
   else{const lines=localInk(raw,w,h);setup({w,h,paths:lines.paths,regions:color.regions,metrics:{}},src,lines.rgba,lines.owner,color.labels,c.toDataURL('image/png'),true)}E('maLocalMode').value=mode;E('maLocalDetail').value=String(level);
  }catch(e){if(ticket===request)E('maLoading').textContent='Không tạo được bài học: '+e.message}
 }
 E('maRetune').onclick=()=>{if(origin?.upload&&origin.file)fromUpload(origin.file,+E('maLocalDetail').value,E('maLocalMode').value)};
 document.querySelector('#home .hero .copy p').textContent='Học đường nét lớn và mảng màu trước, không cần vẽ trăm chi tiết vụn. Đối chiếu đúng hình mẫu; tùy chọn Chi tiết dành cho lúc đã quen tay.';
 document.querySelector('#heroLesson .tag').textContent='Dễ học';
 document.querySelector('.library .libtop p').textContent='54 ảnh mẫu với hai cách học: nét chính đơn giản hoặc bản nhiều chi tiết.';
 window.MatchedStudio={open,hide,fromUpload};
})();
