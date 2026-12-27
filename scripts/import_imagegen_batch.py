"""Receive actual ImageGen payloads over stdin; crop their inspected cell grid.
The data never appears in the source repository as base64 or placeholder art."""
import base64,io,sys
from pathlib import Path
from PIL import Image
root=Path(__file__).resolve().parent.parent/'art'
grids={
 'full-anime-tanjiro':(6,2,[0,256,512,768,1024,1280,1536],[0,512,1024]),
 'full-anime-ran':(6,2,[0,256,512,768,1024,1280,1536],[0,512,1024]),
 'cay':(4,3,[0,314,628,942,1254],[58,429,813,1202]),
 'meo':(4,3,[0,314,628,942,1254],[0,418,836,1254]),
}
def inputs():
    if len(sys.argv)>1:
        folder=Path(sys.argv[1]);
        for ident in grids:
            chunks=sorted(folder.glob(f'batch11-{ident}-*.b64'))
            assert chunks,ident
            yield ident,''.join(p.read_text().strip() for p in chunks)
    else:
        for _ in range(4):
            header=sys.stdin.readline().strip()
            if not header: break
            ident,length=header.split(); n=int(length)
            assert ident in grids and n<9000000
            data=sys.stdin.read(n); assert len(data)==n
            assert sys.stdin.read(1)=='\n';yield ident,data
for ident,data in inputs():
    im=Image.open(io.BytesIO(base64.b64decode(data,validate=True))).convert('RGB')
    cols,rows,xs,ys=grids[ident]
    sx=im.width/xs[-1];sy=im.height/(1024 if cols==6 else 1254)
    target=root/ident/'artist';target.mkdir(exist_ok=True)
    im.save(target/'sheet.webp','WEBP',quality=91,method=6)
    sizes=[]
    for j in range(rows):
        for i in range(cols):
            crop=im.crop((round(xs[i]*sx)+7,round(ys[j]*sy)+5,round(xs[i+1]*sx)-6,round(ys[j+1]*sy)-6))
            crop.save(target/f'{j*cols+i+1:02}.webp','WEBP',quality=91,method=6)
            sizes.append(crop.size)
    print('RECEIVED',ident,im.size,sizes,flush=True)
