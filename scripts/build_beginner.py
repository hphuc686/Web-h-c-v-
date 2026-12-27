#!/usr/bin/env python3
"""Beginner contour lessons using the original reference coordinate system.
Keep long, high-value paths rather than teaching every brightness edge. The
Conan full-body lesson has individually authored curves; other lessons use
foreground silhouettes, smoothed/merged source paths and selective coverage.
Color is a small flat palette, not exact pixel reconstruction.
"""
from pathlib import Path
import sys, math, json, re
import numpy as np
from scipy import ndimage as nd
from PIL import Image, ImageDraw, ImageFilter
from build_matched import foreground, simplify
from conan_beginner import CONAN
from more_beginner import HAND

ROOT=Path(__file__).resolve().parent.parent/'art'

def length(p):return np.linalg.norm(np.diff(p,axis=0),axis=1).sum()
def resample(p,step=2.):
    if len(p)<2:return p
    l=np.r_[0,np.cumsum(np.linalg.norm(np.diff(p,axis=0),axis=1))]; ii=np.r_[np.arange(0,l[-1],step),l[-1]]
    return np.column_stack([np.interp(ii,l,p[:,j]) for j in range(2)])

def svgpoly(d):
    # Input uses only explicit absolute M/L/Q/C/Z commands.
    tok=re.findall(r'[MLQCZ]|[-+]?\d*\.?\d+',d);i=0;pts=[];cur=np.zeros(2);first=None
    while i<len(tok):
        op=tok[i];i+=1
        n={'M':2,'L':2,'Q':4,'C':6,'Z':0}[op];v=np.array(list(map(float,tok[i:i+n]))).reshape(-1,2);i+=n
        if op=='M':cur=v[0];first=cur;pts.append(cur)
        elif op=='L':cur=v[0];pts.append(cur)
        elif op=='Z':cur=first;pts.append(cur)
        else:
            a=cur
            for t in np.linspace(0,1,20)[1:]:
                pts.append((1-t)**2*a+2*(1-t)*t*v[0]+t*t*v[1] if op=='Q' else (1-t)**3*a+3*(1-t)**2*t*v[0]+3*(1-t)*t*t*v[1]+t**3*v[2])
            cur=v[-1]
    return np.array(pts)

def pathd(p,scale):
    p=resample(np.asarray(p,float),max(1.6,scale*.004))
    if len(p)>3:
        q=nd.gaussian_filter1d(p,0.7,axis=0,mode='nearest');q[[0,-1]]=p[[0,-1]];p=q
    p=np.array(simplify([tuple(x) for x in p],max(.65,scale*.0015)))
    # Curved joins around the actual sampled point, straight at sharp corners.
    fmt=lambda q:f'{q[0]:.1f} {q[1]:.1f}'
    d='M '+fmt(p[0]);
    for i in range(1,len(p)-1):
        a,b,c=p[i-1:i+2];u=b-a;v=c-b;angle=np.dot(u,v)/(np.linalg.norm(u)*np.linalg.norm(v)+1e-9)
        if angle<.20: d+=' L '+fmt(b)
        else: d+=' Q '+fmt(b)+' '+fmt((b+c)/2)
    return d+' L '+fmt(p[-1])

def record(d,phase,w,h,name=None):
    p=svgpoly(d);b=[int(max(0,np.floor(p[:,0].min()))),int(max(0,np.floor(p[:,1].min()))),int(min(w,np.ceil(p[:,0].max()+1))),int(min(h,np.ceil(p[:,1].max()+1)))]
    return {'d':d,'b':b,'len':float(length(p)),'phase':phase,'name':name or phase,'width':round(max(w,h)*.0026,2)}

def join_segments(paths,scale):
    # Greedy tangent-compatible joins. Long lines are never artificially joined
    # across large blank gaps; close duplicates later fail coverage selection.
    p=[np.asarray(q,float) for q in paths if length(q)>=scale*.006]
    for _ in range(3):
        if len(p)<2:break
        ends=np.array([e for q in p for e in (q[0],q[-1])]);from scipy.spatial import cKDTree
        pairs=cKDTree(ends).query_pairs(scale*.005)
        order=[]
        for a,b in pairs:
            i,j=a//2,b//2
            if i==j:continue
            A=p[i] if a%2 else p[i][::-1];B=p[j] if not b%2 else p[j][::-1]
            u=A[-1]-A[max(0,len(A)-4)];v=B[min(len(B)-1,3)]-B[0];dot=np.dot(u,v)/(np.linalg.norm(u)*np.linalg.norm(v)+1e-7)
            gap=np.linalg.norm(A[-1]-B[0]);
            if dot>.68 and (gap<scale*.002 or dot>.85):order.append((gap+(1-dot)*scale*.009,a,b))
        used=set();keep=[]
        for _,a,b in sorted(order):
            i,j=a//2,b//2
            if i in used or j in used:continue
            A=p[i] if a%2 else p[i][::-1];B=p[j] if not b%2 else p[j][::-1];keep.append(np.vstack((A,B)));used|={i,j}
        if not used:break
        p=keep+[q for i,q in enumerate(p) if i not in used]
    return p

def outline(fg,scale):
    # Trace grid-boundary loops of the silhouette at image coordinates. Split
    # long contours into plausible pencil-length runs, keeping the true pose.
    pad=np.pad(fg,1);h,w=fg.shape;ed={}
    def add(a,b):ed.setdefault(a,[]).append(b)
    for y,x in np.argwhere(fg):
        if not pad[y,x+1]:add((x,y),(x+1,y))
        if not pad[y+1,x+2]:add((x+1,y),(x+1,y+1))
        if not pad[y+2,x+1]:add((x+1,y+1),(x,y+1))
        if not pad[y+1,x]:add((x,y+1),(x,y))
    out=[]
    while ed:
        a=next(iter(ed));p=[a];cur=a
        while cur in ed:
            nex=ed[cur].pop()
            if not ed[cur]:del ed[cur]
            p.append(nex);cur=nex
            if cur==a:break
        if len(p)<scale*.08:continue
        p=resample(np.array(p,float),2);l=length(p)
        n=max(1,round(l/(scale*.22)));s=np.linspace(0,len(p)-1,n+1).astype(int)
        out.extend(p[i:j+1] for i,j in zip(s[:-1],s[1:]) if j-i>=2)
    return out

def auto_paths(data,rgb,anime,full):
    h,w=rgb.shape[:2];scale=max(w,h)
    fg=foreground(rgb.astype(np.float32),anime) if anime else np.ones((h,w),bool)
    if anime:
        # Remove small cast-shadow components and narrow textured wisps, not
        # body contours. White clothes remain inside the filled silhouette.
        fg=nd.binary_closing(fg,iterations=1);fg=nd.binary_fill_holes(fg)
    L=np.dot(rgb[:,:,:3],[.299,.587,.114]);ridge=np.maximum(0,nd.grey_closing(L,size=(5,5))-L)
    raw=[]
    for q in data['paths']:
        p=svgpoly(q['d']);
        if length(p)>=scale*.006:raw.append(p)
    raw=join_segments(raw,scale)
    # For anime, the outside outline anchors major proportions. Use only if
    # the original provides a separable background (not a framed scene).
    sil=[]
    if anime and .1<fg.mean()<.80:
        # suppress the narrow ground shadow at the very bottom, which is
        # generally not a useful pencil stroke for a beginner.
        lab,n=nd.label(fg);counts=np.bincount(lab.ravel());counts[0]=0;fg=lab==counts.argmax()
        # The bottom neutral cast shadow is not a body part. Remove only the
        # broad horizontal run lying below the last substantial dark/colored
        # character content; don't remove white shoes or clothing.
        sil=outline(fg,scale)
    ys,xs=np.where(fg);xmin,ymin,xmax,ymax=(xs.min(),ys.min(),xs.max(),ys.max()) if len(xs) else (0,0,w,h)
    covered=np.zeros((h,w),bool);selected=[];cands=[]
    def phase_of(p,outer=False):
        cx=(p[:,0].mean()-xmin)/max(1,xmax-xmin);cy=(p[:,1].mean()-ymin)/max(1,ymax-ymin)
        if anime:
            if full:
                phase='Đầu, tóc và nét mặt' if cy<.31 else 'Vai, áo và bàn tay' if cy<.59 else 'Thân dưới và chân' if cy<.85 else 'Tất, giày và bàn chân'
            else:phase='Tóc và khuôn đầu' if cy<.29 or (cy<.74 and (cx<.18 or cx>.82)) else 'Mắt, mũi và miệng' if cy<.68 else 'Cổ, vai và trang phục'
        else: phase='Đường bao lớn' if np.linalg.norm(np.ptp(p,axis=0))>scale*.14 else 'Nét định hình' if np.linalg.norm(np.ptp(p,axis=0))>scale*.04 else 'Điểm nhấn'
        return phase,cx,cy
    # Facial feature band: real warm skin patch near the upper center of the
    # character, rather than arbitrary generic eyes or a mannequin template.
    rf,gf,bf=rgb.transpose(2,0,1).astype(float); skin=(rf>gf+10)&(gf>bf+4)&(rf>150)&(gf>90)&(rf-bf<130)
    gy,gx=np.mgrid[:h,:w];skin &= (gy<ymin+(ymax-ymin)*(.31 if full else .76))&(gx>xmin+(xmax-xmin)*.18)&(gx<xmax-(xmax-xmin)*.18)
    skin=nd.binary_closing(skin,iterations=2);lab,n=nd.label(skin);counts=np.bincount(lab.ravel());counts[0]=0
    if counts.max()>35:
        fy,fx=np.where(lab==counts.argmax());face=(fx.min()-scale*.012,fy.min()-scale*.012,fx.max()+scale*.012,fy.max()+scale*.012)
    else:face=(xmin+.22*(xmax-xmin),ymin+.07*(ymax-ymin),xmax-.22*(xmax-xmin),ymin+(.25 if full else .68)*(ymax-ymin))
    def info(p,outer=False):
        p=resample(p,2);l=length(p);span=np.linalg.norm(np.ptp(p,axis=0));x=np.clip(np.rint(p[:,0]).astype(int),0,w-1);y=np.clip(np.rint(p[:,1]).astype(int),0,h-1)
        phase,cx,cy=phase_of(p,outer);stren=np.mean(ridge[y,x]);strength=(.6+min(1.7,stren/13));score=(span*.9+l*.6)*strength
        inface=anime and np.mean((x>=face[0])&(x<=face[2])&(y>=face[1])&(y<=face[3]))>.55
        if inface:
            phase='Mắt, mũi và miệng';score=(span*.8+l*.45)*strength*2.4
        elif anime and cy<.31:score*=1.3
        if outer:score*=2.2
        if l<scale*(.005 if inface else .011) or span<scale*(.003 if inface else .006):return None
        if anime and cy>.975 and np.ptp(p[:,0])>scale*.14 and np.ptp(p[:,1])<scale*.018:return None
        return [p,x,y,phase,score,outer,cy]
    for p in raw:
        q=info(p)
        if q:cands.append(q)
    # Start with genuine large silhouette arcs, except ground shadow.
    def accept(q):
        p,x,y,phase,sc,outer,cy=q;selected.append(q);covered[y,x]=1
    for p in sil:
        q=info(p,True)
        if q and not (q[-1]>.96 and np.ptp(p[:,0])>scale*.12):cands.append(q)
    # Per-region quotas ensure the eyes, feet, hands and outfit aren't displaced
    # by long hair/background texture. Recompute line distance after each pick.
    budget=87 if full else 58 if anime else 66
    if full:quota={'Đầu, tóc và nét mặt':15,'Mắt, mũi và miệng':20,'Vai, áo và bàn tay':24,'Thân dưới và chân':17,'Tất, giày và bàn chân':11}
    elif anime:quota={'Tóc và khuôn đầu':18,'Mắt, mũi và miệng':24,'Cổ, vai và trang phục':16}
    else:quota={'Đường bao lớn':22,'Nét định hình':36,'Điểm nhấn':8}
    cands.sort(key=lambda q:q[4],reverse=True);counts={k:sum(q[3]==k for q in selected) for k in quota};radius=max(2.1,scale*.004)
    while len(selected)<budget and cands:
        dist=nd.distance_transform_edt(~covered) if selected else np.full((h,w),100.)
        best=None;bestscore=0
        for i,q in enumerate(cands):
            p,x,y,phase,score,_,cy=q
            if counts.get(phase,0)>=quota.get(phase,0):continue
            novelty=np.mean(dist[y,x]>(max(1.5,scale*.0023) if phase=='Mắt, mũi và miệng' else radius))
            if novelty<.40:continue
            v=score*(novelty**1.6)
            if v>bestscore:best=i;bestscore=v
        if best is None:break
        q=cands.pop(best);accept(q);counts[q[3]]=counts.get(q[3],0)+1
    ranks=list(quota);selected.sort(key=lambda q:(ranks.index(q[3]),not q[5],-q[4]));return [record(pathd(q[0],scale),q[3],w,h) for q in selected]

def palette(im,anime):
    # Median filtering eliminates tiny texture; quantization gives a teachable
    # palette and an ordinary flat-color illustration. Background paper is
    # a single color; no exact source image appears in the beginner canvas.
    w,h=im.size;src=np.array(im);soft=im.filter(ImageFilter.MedianFilter(5 if max(w,h)>420 else 3)).filter(ImageFilter.GaussianBlur(.6))
    # Weighted palette clustering on colour bins, tempering the enormous
    # paper/background count so e.g. Conan's little red bow and Tanjiro's green
    # jacket retain their identity rather than being averaged into brown.
    a=np.asarray(soft).reshape(-1,3).astype(float);keys=(a[:,0].astype(int)>>3)*1024+(a[:,1].astype(int)>>3)*32+(a[:,2].astype(int)>>3)
    keys,inv,cnt=np.unique(keys,return_inverse=True,return_counts=True)
    samples=np.column_stack([np.bincount(inv,weights=a[:,j])/cnt for j in range(3)]);weights=cnt**.58
    # RGB with extra chroma weighting, to distinguish small vivid accents.
    def feat(c):return np.column_stack((c*.7,(c[:,0]-c[:,1])*.6,(c[:,2]-c[:,1])*.6))
    sf=feat(samples);cent=[samples[np.argmax(cnt)]];N=14 if anime else 13
    for j in range(1,min(N,len(samples))):
        d=((sf[:,None,:]-feat(np.array(cent))[None,:,:])**2).sum(2).min(1);cent.append(samples[np.argmax(d*weights**.9)])
    cent=np.array(cent)
    for _ in range(9):
        ii=((sf[:,None,:]-feat(cent)[None,:,:])**2).sum(2).argmin(1)
        for j in range(len(cent)):
            m=ii==j
            if m.any():cent[j]=np.average(samples[m],weights=weights[m],axis=0)
    lab=ii[inv].reshape(h,w).astype(np.uint8);colors=np.uint8(cent.clip(0,255).round())
    # Merge visually indistinguishable swatches and tiny islands into nearby
    # large regions. Preserve dark hair/eyes and character clothing colors.
    used=np.unique(lab)
    for k in used:
        if k not in lab:continue
        for j in used:
            if j>=k:continue
            if np.linalg.norm(colors[k].astype(float)-colors[j])<16 and j in lab:lab[lab==k]=j;break
    for k in np.unique(lab):
        comp,n=nd.label(lab==k);sizes=np.bincount(comp.ravel());small=(sizes<max(5,round(w*h*.000055)));small[0]=False;m=small[comp];
        if m.any():
            other=lab!=k
            if other.any():_,ij=nd.distance_transform_edt(~other,return_indices=True);lab[m]=lab[tuple(ij)][m]
    regs=[];indices=[]
    for k in np.unique(lab):
        m=lab==k;pts=np.argwhere(m);n=len(pts);lo=pts.min(0);hi=pts.max(0);c=colors[k];bg=(anime and np.mean(c)>223 and m[[0,-1],:].mean()>.3)
        regs.append({'key':int(k),'n':n,'color':'#'+''.join(f'{v:02x}' for v in c),'b':[int(lo[1]),int(lo[0]),int(hi[1]+1),int(hi[0]+1)],'phase':'Giấy nền' if bg else 'Màu phẳng chính' if n>w*h*.025 else 'Màu đậm và điểm nhấn'})
    regs.sort(key=lambda r:(r['phase']!='Giấy nền',r['phase']!='Màu phẳng chính',-r['n']));remap=np.zeros(256,np.uint8)
    for i,r in enumerate(regs,1):remap[r.pop('key')]=i;r['id']=i
    labels=remap[lab];assert np.all(labels>0)
    arr=np.zeros((h,w,3),np.uint8);arr[:,:,0]=labels
    return regs,arr

def conan_palette(im):
    # Large hand-defined color shapes fitted to the same curves as the pencil
    # lesson. No double borders from the original raster. Ten color actions.
    w,h=im.size;mask=Image.new('L',(w,h),1);d=ImageDraw.Draw(mask)
    swatches=['#fffdf8','#edbc93','#302a27','#344c7a','#837369','#f3f4f4','#a9372d','#6f9db7','#d1af55','#1e2532']
    def fill(i,ds):
        d.polygon([tuple(x) for x in svgpoly(ds)],fill=i)
    # First underlying skin and larger garments.
    fill(2,'M 107 122 L 91 127 Q 81 135 92 152 Q 104 172 132 175 L 145 180 Q 166 196 184 179 L 207 170 Q 242 162 246 139 Q 247 121 234 130 L 236 123 L 216 79 L 113 83 Z')
    fill(2,'M 150 184 L 144 195 L 194 194 L 188 180 Z')
    fill(2,'M 93 348 L 86 374 Q 89 387 98 389 Q 105 392 110 384 L 110 376 Q 105 365 108 351 Z')
    fill(2,'M 231 350 Q 230 365 222 377 L 225 385 Q 232 392 238 389 Q 251 383 253 373 L 248 349 Z')
    fill(2,'M 121 402 Q 122 430 118 451 L 116 488 Q 126 495 139 488 L 146 451 Q 145 431 152 403 Z')
    fill(2,'M 181 402 Q 184 431 193 454 L 196 492 Q 210 497 220 491 L 219 459 Q 210 434 209 402 Z')
    # Shorts under jacket.
    fill(5,'M 108 350 L 159 290 L 223 349 L 226 395 Q 199 405 171 401 L 166 399 Q 134 405 108 397 Z')
    # Blazer and white shirt.
    fill(4,'M 145 190 L 120 198 Q 108 208 107 229 L 114 247 Q 99 259 104 273 L 87 340 L 107 345 L 106 348 Q 120 354 142 356 L 157 291 L 174 356 Q 198 357 224 351 L 230 345 L 254 340 L 246 283 Q 249 266 240 254 L 246 235 Q 242 209 234 203 L 193 190 Z')
    fill(6,'M 147 198 L 195 198 L 183 213 L 165 260 Q 155 245 154 211 Z')
    fill(6,'M 91 341 L 109 345 L 109 350 L 91 347 Z');fill(6,'M 229 345 L 252 342 L 251 349 L 230 351 Z')
    # Hair mass is drawn to the same locks as the first ten strokes.
    fill(3,'M 113 60 C 87 44 63 54 54 72 Q 76 52 100 67 C 78 66 62 85 59 119 Q 72 93 92 88 C 72 105 78 133 95 150 Q 102 128 113 119 Q 107 98 126 84 Q 124 105 137 120 L 139 64 Q 132 106 158 126 L 154 111 Q 170 131 183 137 Q 166 112 178 103 Q 203 102 214 119 L 211 108 Q 224 123 233 126 L 234 139 Q 250 118 248 104 Q 249 86 244 73 L 262 49 L 239 62 L 252 41 L 235 21 L 229 46 Q 205 31 172 34 C 133 35 93 55 79 86 Z')
    # A broad bow, shirt button, and the shoe uppers are one swatch each.
    fill(7,'M 166 198 Q 151 190 148 195 L 148 213 Q 154 221 166 207 L 173 208 Q 182 218 194 216 Q 189 206 195 196 Q 187 190 173 198 L 176 199 Q 170 193 166 197 Z')
    fill(9,'M 164 276 C 173 276 172 286 164 287 C 155 287 156 277 164 276 Z')
    # Socks.
    fill(6,'M 115 488 Q 126 495 139 488 Q 148 489 143 499 L 140 505 Q 147 514 137 522 Q 122 526 109 518 Q 102 510 110 503 Q 103 492 115 488 Z')
    fill(6,'M 195 491 Q 211 497 220 491 Q 230 490 227 500 L 224 507 Q 234 516 222 523 Q 208 527 194 519 Q 187 516 192 507 Q 183 495 195 491 Z')
    fill(7,'M 111 518 Q 95 528 88 539 Q 64 544 61 565 Q 93 579 142 564 L 143 524 Q 129 529 111 518 Z')
    fill(7,'M 196 520 Q 190 531 190 561 Q 211 578 267 566 Q 263 546 246 539 L 229 524 Q 207 530 196 520 Z')
    fill(6,'M 85 541 Q 107 535 113 563 Q 85 574 61 565 Q 64 546 85 541 Z');fill(6,'M 245 541 Q 224 535 221 563 Q 248 572 267 566 Q 264 547 245 541 Z')
    fill(6,'M 61 565 L 61 571 Q 94 581 142 569 L 142 562 Q 98 575 61 565 Z');fill(6,'M 191 560 L 191 568 Q 225 581 267 571 L 267 565 Q 227 575 191 560 Z')
    # White eye shapes, blue irises, dark pupils.
    fill(6,'M 112 132 Q 129 113 145 133 Q 145 147 132 150 Q 119 148 112 132 Z');fill(6,'M 188 133 Q 204 113 221 130 Q 214 149 201 150 Q 191 145 188 133 Z')
    fill(8,'M 131 125 C 145 125 142 143 132 144 C 120 145 117 128 131 125 Z');fill(8,'M 201 125 C 214 123 217 135 209 142 C 201 151 190 139 201 125 Z')
    fill(10,'M 132 130 Q 127 135 133 139 Q 138 136 135 132 Z');fill(10,'M 204 130 Q 198 135 204 139 Q 210 135 207 131 Z')
    arr=np.asarray(mask);regions=[]
    for i,c in enumerate(swatches,1):
        pts=np.argwhere(arr==i);assert len(pts)>0;lo=pts.min(0);hi=pts.max(0)
        regions.append({'id':i,'n':len(pts),'color':c,'b':[int(lo[1]),int(lo[0]),int(hi[1]+1),int(hi[0]+1)],'phase':'Giấy nền' if i==1 else 'Màu phẳng chính' if i<8 else 'Điểm nhấn'})
    rgb=np.zeros((h,w,3),np.uint8);rgb[:,:,0]=arr;return regions,rgb

def build(folder):
    data=json.loads((folder/'match.json').read_text());im=Image.open(folder/'6.webp').convert('RGB');rgb=np.array(im);w,h=im.size;anime=data['anime'];manual=folder.name=='full-anime-conan' or folder.name in HAND
    if manual:
        paths=[]
        for phase,name,d in (CONAN if folder.name=='full-anime-conan' else HAND[folder.name]):
            # Each subpath is an actual separate pencil mark, never grouped
            # with an invisible pen lift into a single claimed continuous line.
            for sub in re.split(r' (?=M )',d):paths.append(record(sub,phase,w,h,name))
    else:paths=auto_paths(data,rgb,anime,data.get('full',False))
    regs,arr=conan_palette(im) if folder.name=='full-anime-conan' else palette(im,anime);Image.fromarray(arr).save(folder/'simple-regions.png',optimize=True)
    simp={'id':folder.name,'w':w,'h':h,'manual':manual,'paths':paths,'regions':regs,'simple':True}
    (folder/'simple.json').write_text(json.dumps(simp,ensure_ascii=False,separators=(',',':')))
    # Visible QA images from the same instructions, not source or a substitute.
    ink=Image.new('RGB',(w*2,h*2),'white');draw=ImageDraw.Draw(ink)
    for p in paths:draw.line([tuple(x*2) for x in svgpoly(p['d'])],fill='#28302f',width=max(2,int(p['width']*2)),joint='curve')
    ink=ink.resize((w,h),Image.Resampling.LANCZOS);ink.save(folder/'simple-preview.webp',quality=92)
    print(folder.name,len(paths),'nét',len(regs),'màu','manual' if manual else 'auto',flush=True)

if __name__=='__main__':
    fs=[ROOT/x for x in sys.argv[1:]] if len(sys.argv)>1 else sorted(x.parent for x in ROOT.glob('*/match.json'))
    for f in fs:build(f)
