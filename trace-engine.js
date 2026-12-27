/* Local, deterministic photo-to-stroke lesson.
 * No AI service, no network. Adaptive color/luminance edge extraction, hysteresis,
 * thinning, graph tracing, multiscale path ranking and Ramer-Douglas-Peucker.
 */
(function(root){
 'use strict';
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const range=(v,q)=>{if(!v.length)return 0;v.sort((a,b)=>a-b);return v[Math.min(v.length-1,Math.floor(q*(v.length-1)))];};
 function blur(src,w,h,r){let t=new Float32Array(w*h),out=new Float32Array(w*h),n=2*r+1;
  for(let y=0;y<h;y++){let v=0;for(let k=-r;k<=r;k++)v+=src[y*w+clamp(k,0,w-1)];for(let x=0;x<w;x++){t[y*w+x]=v/n;v+=src[y*w+clamp(x+r+1,0,w-1)]-src[y*w+clamp(x-r,0,w-1)]}}
  for(let x=0;x<w;x++){let v=0;for(let k=-r;k<=r;k++)v+=t[clamp(k,0,h-1)*w+x];for(let y=0;y<h;y++){out[y*w+x]=v/n;v+=t[clamp(y+r+1,0,h-1)*w+x]-t[clamp(y-r,0,h-1)*w+x]}}return out;
 }
 function gradient(ch,w,h){
  const n=w*h,m=new Float32Array(n),dir=new Uint8Array(n);
  for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
   const i=y*w+x;let xx=0,xy=0,yy=0;
   for(let c=0;c<ch.length;c++){const a=ch[c],wt=c===0?1:.28,gx=(a[i-w+1]-a[i-w-1]+2*(a[i+1]-a[i-1])+a[i+w+1]-a[i+w-1])/4,gy=(a[i+w-1]-a[i-w-1]+2*(a[i+w]-a[i-w])+a[i+w+1]-a[i-w+1])/4;xx+=wt*gx*gx;xy+=wt*gx*gy;yy+=wt*gy*gy}
   const l=(xx+yy+Math.sqrt((xx-yy)*(xx-yy)+4*xy*xy))/2;m[i]=Math.sqrt(l);
   const a=.5*Math.atan2(2*xy,xx-yy);dir[i]=((Math.round(a/(Math.PI/4))+4)%4);
  }
  return {m,dir};
 }
 function suppress(g,w,h){const o=new Float32Array(w*h),steps=[1,w+1,w,w-1];for(let y=2;y<h-2;y++)for(let x=2;x<w-2;x++){let i=y*w+x,d=steps[g.dir[i]],v=g.m[i];if(v>=g.m[i-d]&&v>g.m[i+d])o[i]=v}return o}
 function thin(a,w,h){
  let deleted=[],change=true,iter=0;const amount=a.length;
  while(change&&iter++<22){change=false;
   for(let pass=0;pass<2;pass++){deleted.length=0;
    for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
     let i=y*w+x;if(!a[i])continue;
     const p=[a[i-w],a[i-w+1],a[i+1],a[i+w+1],a[i+w],a[i+w-1],a[i-1],a[i-w-1]];
     const count=p.reduce((n,v)=>n+v,0);if(count<2||count>6)continue;
     let transitions=0;for(let k=0;k<8;k++)if(!p[k]&&p[(k+1)%8])transitions++;
     if(transitions!==1)continue;
     if(pass===0?(p[0]*p[2]*p[4]||p[2]*p[4]*p[6]):(p[0]*p[2]*p[6]||p[0]*p[4]*p[6]))continue;
     deleted.push(i)
    }
    for(const i of deleted)a[i]=0;if(deleted.length)change=true
   }
  }return a;
 }
 const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 function pd(p,a,b){const x=b[0]-a[0],y=b[1]-a[1],d=x*x+y*y;if(!d)return dist(p,a);let t=clamp(((p[0]-a[0])*x+(p[1]-a[1])*y)/d,0,1);return Math.hypot(p[0]-a[0]-x*t,p[1]-a[1]-y*t)}
 function simpl(pts,epsilon){if(pts.length<3)return pts;const keep=new Uint8Array(pts.length);keep[0]=keep[pts.length-1]=1;let todo=[[0,pts.length-1]];
  while(todo.length){let [s,e]=todo.pop(),mx=epsilon,k=-1;for(let i=s+1;i<e;i++){let v=pd(pts[i],pts[s],pts[e]);if(v>mx){mx=v;k=i}}if(k>=0){keep[k]=1;todo.push([s,k],[k,e])}}
  return pts.filter((_,i)=>keep[i]);
 }
 function traces(mask,w,h,coarse,detail,limit){
  const n=w*h,flags=new Uint8Array(n),degree=new Uint8Array(n),offsets=[1,w+1,w,w-1,-1,-w-1,-w,-w+1],opp=[4,5,6,7,0,1,2,3];
  // Suppress diagonal shortcuts whenever the intervening orthogonal pixel exists.
  function neighbours(i){let m=0;for(let d=0;d<8;d++){let j=i+offsets[d];if(j<0||j>=n||!mask[j])continue;if(d%2&&(mask[i+offsets[d-1]]||mask[i+offsets[(d+1)%8]]))continue;m|=1<<d}return m}
  const adj=new Uint8Array(n);for(let i=w+1;i<n-w-1;i++)if(mask[i]){let m=adj[i]=neighbours(i);for(let j=0;j<8;j++)degree[i]+=(m>>j)&1}
  const paths=[];
  function walk(i,d){
   let a=[i],v=i,dir=d;while(true){if(flags[v]&(1<<dir))break;const z=v+offsets[dir];flags[v]|=1<<dir;flags[z]|=1<<opp[dir];a.push(z);if(z===i)break;
    const avail=adj[z]&~flags[z];if(!avail)break;let best=-1,cost=10;
    for(let k=0;k<8;k++)if(avail&(1<<k)){let diff=Math.abs(k-dir);diff=Math.min(diff,8-diff);if(diff<cost){best=k;cost=diff}}
    // At a junction keep the smooth path and leave crossing branches for later.
    if(best<0||cost>2&&degree[z]>2||a.length>5000)break;v=z;dir=best;
   }
   if(a.length<3)return;
   const coords=a.map(i=>[i%w,(i/w)|0]);let len=0,x0=w,y0=h,x1=0,y1=0,strong=0,edge=0;
   for(let j=0;j<a.length;j++){const [x,y]=coords[j];if(j)len+=dist(coords[j-1],coords[j]);x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);strong+=coarse[a[j]];edge+=detail[a[j]]}
   const span=Math.hypot(x1-x0,y1-y0),minLen=Math.max(6,Math.min(w,h)*.014);
   if(len<minLen||span<3.5)return;
   strong/=a.length;edge/=a.length;
   const p=simpl(coords,1.0);if(p.length<2)return;
   paths.push({pts:p,len,span,coarse:strong,edge,score:Math.min(len,Math.max(w,h)*1.1)*(.45+Math.min(strong/45,1.25))+span*.9});
  }
  // Endpoints first produces complete open strokes; remaining rings/junctions
  // visited afterwards exactly once per graph edge.
  for(let i=0;i<n;i++)if(degree[i]===1)for(let d=0;d<8;d++)if((adj[i]&(1<<d))&&!(flags[i]&(1<<d)))walk(i,d);
  for(let i=0;i<n;i++)if(degree[i])for(let d=0;d<8;d++)if((adj[i]&(1<<d))&&!(flags[i]&(1<<d)))walk(i,d);
  return paths.sort((a,b)=>b.score-a.score).slice(0,limit);
 }
 function extract(rgba,w,h,setting={}){
  const n=w*h,lum=new Float32Array(n),u=new Float32Array(n),v=new Float32Array(n);let mn=255,mx=0,mu=0,varsum=0;
  for(let i=0;i<n;i++){const a=rgba[4*i+3]/255,r=rgba[4*i]*a+255*(1-a),g=rgba[4*i+1]*a+255*(1-a),b=rgba[4*i+2]*a+255*(1-a);const L=lum[i]=.299*r+.587*g+.114*b;u[i]=r-g;v[i]=b-g;mn=Math.min(mn,L);mx=Math.max(mx,L);mu+=L}
  mu/=n;for(const l of lum)varsum+=(l-mu)**2;const dev=Math.sqrt(varsum/n);
  if(mx-mn<4&&dev<1.5)return {paths:[],kind:'Ảnh gần như trống',w,h,std:dev};
  let light=0,dark=0,chroma=0,flat=0,area=0;for(let i=0;i<n;i++){const l=lum[i];if(l>235)light++;if(l<82)dark++;chroma+=Math.abs(u[i])+Math.abs(v[i]);if(i%w<w-1&&i+w<n){area++;if(Math.abs(l-lum[i+1])+Math.abs(l-lum[i+w])+Math.abs(u[i]-u[i+1])*.25<5.3)flat++}}
  const mode=setting.mode||'auto',inkLike=light/n>.32&&dark/n>.009&&dark/n<.35,flatColor=flat/Math.max(1,area)>.78&&dark/n>.015;
  const lineArt=mode==='line'||(mode==='auto'&&(inkLike||flatColor)),monochrome=chroma/n<16;
  const radius=lineArt?1:2,soft=blur(lum,w,h,radius),coarseL=blur(soft,w,h,3),softU=blur(u,w,h,radius),softV=blur(v,w,h,radius);
  const coarse=gradient([coarseL,blur(softU,w,h,3),blur(softV,w,h,3)],w,h),fine=gradient([soft,softU,softV],w,h);
  const peaks=suppress(fine,w,h),amount=clamp(setting.detail??1,0,2),values=[];for(const q of peaks)if(q>3.5)values.push(q);
  const th=Math.max(lineArt?5.5:7,range(values,lineArt?(amount===0?.78:amount===1?.58:.43):(amount===0?.82:amount===1?.72:.58))),low=th*(lineArt?.33:.47),mask=new Uint8Array(n),queued=new Uint32Array(n);
  let tail=0;for(let i=0;i<n;i++)if(peaks[i]>=th){mask[i]=1;queued[tail++]=i}
  const off=[-1,1,-w,w,-w-1,-w+1,w-1,w+1];for(let head=0;head<tail;head++){let i=queued[head];for(const d of off){let j=i+d;if(j>=0&&j<n&&!mask[j]&&peaks[j]>=low){mask[j]=1;queued[tail++]=j}}}
  if(lineArt){
   // Thin dark ink marks themselves (not just double edges of thick ink).
   // Regional local darkness handles paper shadows and removes broad solid fills.
   const broad=blur(lum,w,h,5),darkMask=new Uint8Array(n);for(let i=w+1;i<n-w-1;i++)if(lum[i]<155&&broad[i]-lum[i]>Math.max(13,th*.65))darkMask[i]=1;
   thin(darkMask,w,h);
   const near=blur(Float32Array.from(darkMask),w,h,2);for(let i=0;i<n;i++){if(darkMask[i])mask[i]=1;else if(monochrome&&near[i]>.03)mask[i]=0}
  }
  for(let x=0;x<w;x++)mask[x]=mask[(h-1)*w+x]=0;for(let y=0;y<h;y++)mask[y*w]=mask[y*w+w-1]=0;
  thin(mask,w,h);
  const limit=[110,320,700][amount],raw=traces(mask,w,h,coarse.m,fine.m,limit);
  const S=92/Math.max(w,h),ox=(100-w*S)/2,oy=(100-h*S)/2;
  // Sort broad silhouettes first, then secondary forms, then short detail.
  const paths=raw.map((p,i)=>{const phase=p.span>Math.max(w,h)*.21?'Đường bao lớn':p.span>Math.max(w,h)*.075?'Đường nét chính':'Chi tiết nhỏ';const pts=p.pts.map(([x,y])=>[+(ox+x*S).toFixed(2),+(oy+y*S).toFixed(2)]);const d='M'+pts.map(a=>a.join(' ')).join(' L');return {pts,d,len:p.len,span:p.span,phase,color:p.coarse>th*.60?'#344238':'#6d776c',width:p.span>Math.max(w,h)*.15?.48:.31,score:p.score}});
  const rank={'Đường bao lớn':0,'Đường nét chính':1,'Chi tiết nhỏ':2};paths.sort((a,b)=>rank[a.phase]-rank[b.phase]||b.score-a.score);
  return {paths,w,h,kind:lineArt?'Ảnh thiên nét mực / nét chì':'Ảnh màu / ảnh chụp',std:dev,threshold:th,limit,frame:{x:ox,y:oy,w:w*S,h:h*S}};
 }
 root.TraceEngine={extract};if(typeof module==='object')module.exports=root.TraceEngine;
})(typeof globalThis!=='undefined'?globalThis:this);
