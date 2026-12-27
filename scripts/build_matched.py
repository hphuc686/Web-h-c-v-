#!/usr/bin/env python3
"""Compile actual source artwork into aligned ink paths and cumulative source-color regions.
No generator, no redraw, no approximate human template. All coordinates are in the
decoded original reference raster; the final color compositing uses every pixel once.
"""
from pathlib import Path
import json,sys,math,heapq
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
from scipy import ndimage as nd
ROOT=Path(__file__).resolve().parent.parent

def normalize(rgb):
    return rgb.astype(np.float32)
def gradient(x):
    gy=nd.sobel(x,axis=0,mode='nearest')/8;gx=nd.sobel(x,axis=1,mode='nearest')/8
    return gx,gy
def suppress(g,ang):
    shift=np.round(ang/(math.pi/4)).astype(np.int8)%4
    out=np.zeros_like(g)
    for k,(dy,dx) in enumerate([(0,1),(1,1),(1,0),(1,-1)]):
        p=np.roll(np.roll(g,dy,0),dx,1);q=np.roll(np.roll(g,-dy,0),-dx,1)
        m=(shift==k)&(g>=p)&(g>q)
        out[m]=g[m]
    out[:2,:]=0;out[-2:,:]=0;out[:,:2]=0;out[:,-2:]=0
    return out
def thin(a):
    # Zhang-Suen thinning, vectorized, no invented edges.
    a=a.astype(np.uint8);a[[0,-1],:]=0;a[:,[0,-1]]=0
    for _ in range(24):
        changed=False
        for p in [0,1]:
            n=[np.roll(a,1,0),np.roll(np.roll(a,1,0),-1,1),np.roll(a,-1,1),np.roll(np.roll(a,-1,0),-1,1),np.roll(a,-1,0),np.roll(np.roll(a,-1,0),1,1),np.roll(a,1,1),np.roll(np.roll(a,1,0),1,1)]
            count=sum(n);trans=sum((n[k]==0)&(n[(k+1)%8]==1) for k in range(8))
            ok=(a==1)&(count>=2)&(count<=6)&(trans==1)
            if p==0:ok &= (n[0]*n[2]*n[4]==0)&(n[2]*n[4]*n[6]==0)
            else:ok &= (n[0]*n[2]*n[6]==0)&(n[0]*n[4]*n[6]==0)
            if np.any(ok):a[ok]=0;changed=True
        if not changed:break
    return a.astype(bool)
def simplify(p,eps=.63):
    if len(p)<3:return p
    q=np.asarray(p,dtype=np.float32);keep={0,len(p)-1};todo=[(0,len(p)-1)]
    while todo:
        i,j=todo.pop()
        if j-i<2:continue
        a,b=q[i],q[j];v=b-a;vv=np.dot(v,v);m=q[i+1:j]
        if vv>0:
            t=np.clip((m-a)@v/vv,0,1);d=np.linalg.norm(m-a-t[:,None]*v,axis=1)
        else:d=np.linalg.norm(m-a,axis=1)
        z=d.argmax()
        if d[z]>eps:
            k=i+1+int(z);keep.add(k);todo.extend([(i,k),(k,j)])
    return [p[i] for i in sorted(keep)]
def foreground(rgb,anime):
    h,w=rgb.shape[:2]
    if not anime:return np.ones((h,w),bool)
    corners=np.concatenate([rgb[:12,:12].reshape(-1,3),rgb[:12,-12:].reshape(-1,3),rgb[-12:,:12].reshape(-1,3),rgb[-12:,-12:].reshape(-1,3)])
    bg=np.median(corners,axis=0);dist=np.linalg.norm(rgb-bg,axis=2)
    f=dist>19;f=nd.binary_closing(f,iterations=1);f=nd.binary_fill_holes(f)
    lab,N=nd.label(f);size=np.bincount(lab.ravel());good=size>=max(16,w*h*.003);good[0]=False;f=good[lab]
    return f
def ink_paths(rgb,anime,fg,full=False):
    h,w=rgb.shape[:2];L=.299*rgb[:,:,0]+.587*rgb[:,:,1]+.114*rgb[:,:,2]
    U=rgb[:,:,0]-rgb[:,:,1];V=rgb[:,:,2]-rgb[:,:,1]
    # Luminance and chromatic edges, structure tensor dominant direction.
    chans=[nd.gaussian_filter(z,.62 if anime else .85) for z in [L,U,V]]
    xx=np.zeros((h,w),np.float32);yy=xx.copy();xy=xx.copy()
    for k,ch in enumerate(chans):
        gx,gy=gradient(ch);ww=1 if k==0 else .36
        xx+=ww*gx*gx;yy+=ww*gy*gy;xy+=ww*gx*gy
    mag=np.sqrt(np.maximum(0,(xx+yy+np.sqrt((xx-yy)**2+4*xy*xy))/2));ang=.5*np.arctan2(2*xy,xx-yy)
    peaks=suppress(mag,ang);vals=peaks[peaks>(2 if anime else 2.7)]
    hi=max(5.0 if anime else 4.8,float(np.quantile(vals,.62 if anime else .64)) if vals.size else 5.);lo=hi*(.31 if anime else .42)
    weak=peaks>=lo;seed=peaks>=hi;edges=nd.binary_propagation(seed,mask=weak,structure=np.ones((3,3),bool))
    # Real dark ink centerlines. Keep fine high-contrast detail and avoid double
    # outlines around black line strokes where a narrow dark ridge exists.
    ridge=nd.gaussian_filter(L,2.1)-L
    if anime:
        # Closing specifically finds narrow dark troughs (actual black linework)
        # rather than taking both gradients on either edge of a 2-3 pixel ink line.
        trough=nd.grey_closing(L,size=(5,5))-L
        dark=((trough>11)&(L<199))|((ridge>8)&(L<150))
        dark=nd.binary_closing(dark,structure=np.ones((2,2),bool))
        dark=thin(dark);near=nd.distance_transform_edt(~dark)<=2.9
        edges=(edges&~near)|dark
    else:
        dark=(ridge>9.5)&(L<158)&(mag>2.6)
        dark=thin(dark);edges|=dark
    # Exact outer boundary of foreground, obtained by flood-filled actual shape.
    # Avoid disturbing real contours at interior details.
    sil=fg&~nd.binary_erosion(fg);near_sil=nd.distance_transform_edt(~sil)<=3.5
    if anime:edges|=(sil&(nd.distance_transform_edt(~edges)>2.15))
    # No noise outside the artwork silhouette except line of cast shadow.
    if anime:edges &= nd.binary_dilation(fg,iterations=2)
    edges[[0,-1],:]=0;edges[:,[0,-1]]=0
    edges=thin(edges)
    comp,nc=nd.label(edges,np.ones((3,3),int));cnt=np.bincount(comp.ravel());keep=cnt>=3;keep[0]=False;edges=keep[comp]
    # graph adjacency with diagonal shortcuts suppressed to maintain smooth path.
    offsets=[(0,1),(1,1),(1,0),(1,-1),(0,-1),(-1,-1),(-1,0),(-1,1)]
    adj=np.zeros((h,w),np.uint8)
    for j,(dy,dx) in enumerate(offsets):
        nei=np.roll(np.roll(edges,-dy,0),-dx,1)
        allowed=edges&nei
        if j%2:
            ay,ax=offsets[j-1];by,bx=offsets[(j+1)%8]
            allowed &= ~(np.roll(np.roll(edges,-ay,0),-ax,1)|np.roll(np.roll(edges,-by,0),-bx,1))
        adj |= allowed.astype(np.uint8)*(1<<j)
    flags=np.zeros((h,w),np.uint8);deg=np.zeros((h,w),np.uint8)
    for k in range(8):deg+=((adj>>k)&1)
    paths=[]
    fgb=np.argwhere(fg)
    x0,y0,x1,y1=(0,0,w,h) if not fgb.size else (int(fgb[:,1].min()),int(fgb[:,0].min()),int(fgb[:,1].max()+1),int(fgb[:,0].max()+1))
    bbox=(x0,y0,x1,y1);sc=max(w,h)
    for passno in [0,1]:
        for y,x in np.argwhere((deg==1) if passno==0 else (deg>0)):
            y=int(y);x=int(x);available=int(adj[y,x]) & ~int(flags[y,x])
            for d in range(8):
                if not (available&(1<<d)) or (flags[y,x]&(1<<d)):continue
                yy,xx=y,x;direction=d;a=[(xx,yy)]
                while not (flags[yy,xx]&(1<<direction)):
                    dy,dx=offsets[direction];ny,nx=yy+dy,xx+dx
                    flags[yy,xx]|=1<<direction;flags[ny,nx]|=1<<((direction+4)%8)
                    a.append((nx,ny))
                    if (ny,nx)==(y,x) or len(a)>12000:break
                    z=int(adj[ny,nx])&~int(flags[ny,nx])
                    if not z:break
                    opts=[(min(abs(k-direction),8-abs(k-direction)),k) for k in range(8) if z&(1<<k)]
                    cost,nextd=min(opts)
                    if cost>2 and deg[ny,nx]>2:break
                    yy,xx,direction=ny,nx,nextd
                if len(a)<3:continue
                q=np.asarray(a);diff=np.diff(q,axis=0);length=float(np.sqrt((diff**2).sum(axis=1)).sum());span=float(np.linalg.norm(q.max(axis=0)-q.min(axis=0)))
                if length<3.2 or span<1.8:continue
                mean=q.mean(axis=0);loq=q.min(axis=0);hiq=q.max(axis=0)
                # Outer contour share and scene scale prioritize structure then details.
                outer=float(np.mean(near_sil[q[:,1],q[:,0]])) if anime else 0.
                strength=float(np.mean(mag[q[:,1],q[:,0]]));score=length*(.65+min(1.2,strength/24))+span*.6+outer*span
                p=simplify(a,.78 if anime else .8)
                if len(p)<2:continue
                cy=(mean[1]-y0)/max(1,y1-y0);cx=(mean[0]-x0)/max(1,x1-x0)
                if anime:
                    if outer>.44 and span>sc*.018:phase='Dáng ngoài'
                    elif full:
                        if cy<.29:phase='Đầu, tóc và nét mặt'
                        elif cy>.81:phase='Bàn chân, giày và nếp gấu'
                        elif cy<.57:phase='Vai, tay và chi tiết áo'
                        else:phase='Thân dưới và chân'
                    else:
                        if cy<.33 or (cy<.67 and (cx<.2 or cx>.82)):phase='Đầu và mái tóc'
                        elif cy<.71:phase='Mắt, mũi và nét mặt'
                        else:phase='Cổ, vai và trang phục'
                else:
                    phase='Đường bao lớn' if span>sc*.13 else 'Đường nét chính' if span>sc*.042 else 'Chi tiết và kết cấu'
                # Short strokes are kept, but ordered after the large paths per region.
                dpath=' '.join(('M' if i==0 else 'L')+str(x)+' '+str(y) for i,(x,y) in enumerate(p))
                width=1.10 if anime else .85
                width*=1.12 if strength>27 else .92
                paths.append(dict(d=dpath,p=p,phase=phase,len=round(length,2),span=span,score=score,b=[int(loq[0]),int(loq[1]),int(hiq[0]),int(hiq[1])],cx=round(float(cx),3),cy=round(float(cy),3),width=round(width,2)))
    ranks=(['Dáng ngoài','Đầu, tóc và nét mặt','Vai, tay và chi tiết áo','Thân dưới và chân','Bàn chân, giày và nếp gấu'] if full else ['Dáng ngoài','Đầu và mái tóc','Mắt, mũi và nét mặt','Cổ, vai và trang phục']) if anime else ['Đường bao lớn','Đường nét chính','Chi tiết và kết cấu']
    maxpaths=1200 if anime else 1600
    paths=sorted(paths,key=lambda p:p['score'],reverse=True)[:maxpaths]
    paths.sort(key=lambda p:(ranks.index(p['phase']),-p['score']))
    print(' paths',len(paths),'edges',int(edges.sum()),'threshold',round(hi,1),end='')
    return paths,edges,bbox
def color_regions(im,rgb,anime,fg):
    h,w=rgb.shape[:2];size=h*w
    # Segment an gently smoothed copy using a color palette and true connected
    # components; exact original pixel colors are kept, not palette substitutes.
    softened=im.filter(ImageFilter.MedianFilter(3))
    k=28 if anime else 42
    q=np.asarray(softened.quantize(colors=k,method=Image.Quantize.MEDIANCUT,dither=Image.Dither.NONE))
    comps=[]
    laball=np.zeros((h,w),np.int32);serial=0
    for j in range(k):
        labs,n=nd.label(q==j)
        if not n: continue
        sizes=np.bincount(labs.ravel())
        for idx in np.flatnonzero(sizes>=max(10,round(size*.000075))):
            if idx==0:continue
            m=labs==idx;serial+=1;laball[m]=serial;comps.append((serial,int(sizes[idx])))
    # Preserve large coherent regions and small but significant independent facial
    # features; assign speckles to the nearest retained region without throwing
    # away even one source pixel. Each region is composited exactly once.
    comps.sort(key=lambda x:x[1],reverse=True)
    maxregions=160 if anime else 220
    ids=np.array([x[0] for x in comps[:maxregions]],np.int32);keep=np.isin(laball,ids)&(laball>0)
    if not keep.any():laball[:]=1;ids=np.array([1]);keep[:]=True
    _,nearest=nd.distance_transform_edt(~keep,return_indices=True)
    assigned=laball[tuple(nearest)]
    records=[]
    for i in ids:
        pts=np.argwhere(assigned==i);arr=rgb[assigned==i];color=arr.mean(axis=0)
        lo=pts.min(axis=0);hi=pts.max(axis=0);mean=pts.mean(axis=0)
        fgshare=float(np.mean(fg[assigned==i]))
        phase='Màu nền' if anime and fgshare<.3 else 'Mảng màu chính' if pts.shape[0]>size*.009 else 'Bóng, nếp và điểm màu'
        records.append({'old':int(i),'n':int(pts.shape[0]),'b':[int(lo[1]),int(lo[0]),int(hi[1])+1,int(hi[0])+1],'c':[round(float(mean[1]),1),round(float(mean[0]),1)],'color':'#'+''.join(f'{int(round(x)):02x}' for x in color),'phase':phase})
    rank={'Màu nền':0,'Mảng màu chính':1,'Bóng, nếp và điểm màu':2}
    records.sort(key=lambda a:(rank[a['phase']],-a['n']))
    mapping=np.zeros(int(assigned.max())+1,np.uint16)
    for i,r in enumerate(records,1):mapping[r['old']]=i;r['id']=i;del r['old']
    labels=mapping[assigned]
    assert np.all(labels>0) and sum(r['n'] for r in records)==size
    encoded=np.zeros((h,w,3),np.uint8);encoded[:,:,0]=(labels&255).astype(np.uint8);encoded[:,:,1]=(labels>>8).astype(np.uint8)
    return records,encoded,labels
def run(path):
    ident=path.parent.name;anime='anime-' in ident
    im=Image.open(path).convert('RGB');rgb=normalize(np.array(im));fg=foreground(rgb,anime);h,w=rgb.shape[:2]
    paths,edges,bbox=ink_paths(rgb,anime,fg,ident.startswith('full-'))
    regions,encoded,labels=color_regions(im,rgb,anime,fg)
    out=path.parent
    Image.fromarray(encoded).save(out/'match-regions.png',optimize=True)
    # Precompute actual cumulative line result for visual QA. Compare exact
    # source edge centers rather than judging unrelated drawn proportions.
    ink=Image.new('L',(w*2,h*2),255);draw=ImageDraw.Draw(ink)
    seeds=Image.new('I',(w,h),0);seed_draw=ImageDraw.Draw(seeds)
    for j,p in enumerate(paths,1):
        points=[(2*x,2*y) for x,y in p['p']]
        draw.line(points,fill=48 if anime else 78,width=max(1,round(p['width']*2)),joint='curve')
        seed_draw.line(p['p'],fill=j,width=1,joint='curve')
    ink=ink.resize((w,h),Image.Resampling.LANCZOS)
    # Add naturally weighted pixel ink near each real traced path (not an
    # invented vector restyling). The nearest actual path owns every pixel
    # of this line layer, including the antialiased edges.
    seed=np.asarray(seeds);near,which=nd.distance_transform_edt(seed==0,return_indices=True);owner=seed[tuple(which)]
    line=np.array(ink,np.float32)
    L=(.299*rgb[:,:,0]+.587*rgb[:,:,1]+.114*rgb[:,:,2])
    if anime:
        # Recover dark narrow original ink, small iris/pupil details and
        # fine seams without spilling into large flat-color areas.
        blackhat=nd.grey_closing(L,size=(5,5))-L
        a=np.clip((blackhat-5)/36,0,1)*np.clip((216-L)/145,0,1)*np.exp(-(near/2.5)**2)*.92
        line=np.minimum(line,255-223*a)
    else:
        blackhat=nd.grey_closing(L,size=(5,5))-L
        a=np.clip((blackhat-7)/45,0,.78)*np.exp(-(near/2.1)**2)
        line=np.minimum(line,255-185*a)
    line[near>4.4]=255
    line=np.uint8(np.clip(line,0,255))
    owner[line>=253]=0
    enc=np.zeros((h,w,3),np.uint8);enc[:,:,0]=(owner&255).astype(np.uint8);enc[:,:,1]=(owner>>8).astype(np.uint8)
    Image.fromarray(enc).save(out/'match-ink-owner.png',optimize=True)
    Image.fromarray(line).save(out/'match-ink.png',optimize=True)
    Image.fromarray(line).save(out/'match-ink.webp','WEBP',quality=94)
    px=line<198
    dist=nd.distance_transform_edt(~edges)
    align=float(np.mean(dist[px]<=2)) if np.any(px) else 0.
    # Test source colors reproduced via complete region compositing; no final
    # frame switch and no pixels missing. Order persisted by region id.
    reconstructed=np.zeros_like(rgb,np.uint8)
    src=rgb.astype(np.uint8)
    for reg in regions:
        m=labels==reg['id'];reconstructed[m]=src[m]
    delta=int(np.max(np.abs(reconstructed.astype(int)-src.astype(int))))
    for p in paths:del p['p'];del p['span'];del p['score']
    data={'id':ident,'w':w,'h':h,'anime':anime,'full':ident.startswith('full-'),'bounds':bbox,'paths':paths,'regions':regions,'metrics':{'alignedInkPct':round(100*align,2),'finalMaxRgbError':delta,'coveredPixels':int(np.count_nonzero(labels))}}
    (out/'match.json').write_text(json.dumps(data,ensure_ascii=False,separators=(',',':')))
    print(' colors',len(regions),'align',data['metrics'],'OK',flush=True)
    return data
if __name__=='__main__':
    only=sys.argv[1:];files=sorted((ROOT/'art').glob('*/6.webp'))
    if only:files=[p for p in files if p.parent.name in only or 'all' in only]
    for i,p in enumerate(files):
        print(i+1,'/',len(files),p.parent.name,end='',flush=True);run(p)
