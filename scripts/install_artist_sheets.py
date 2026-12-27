#!/usr/bin/env python3
"""Install the three reviewed, original ChatGPT ImageGen study sheets.
Each output frame is a literal crop of one progressive artwork, no image
filters, tracing or generated geometric surrogate. Preserve source 6.webp.
"""
import base64,io
from pathlib import Path
from PIL import Image

ROOT=Path(__file__).resolve().parent.parent
PREP=ROOT/'imagegen-inputs'
SHEETS={
 'conan':('full-anime-conan',[8,277,547,818,1081],[8,489,970,1443],3),
 'kid':('full-anime-kid',[0,272,543,814,1086],[0,483,965,1448],3),
 'boat':('thuyen',[4,365,727,1089,1445],[4,365,727,1083],3),
}
for ident,(dest,xs,ys,margin) in SHEETS.items():
    files=sorted(PREP.glob('v8-'+ident+'-*.b64'))
    assert len(files)>0,ident
    im=Image.open(io.BytesIO(base64.b64decode(''.join(x.read_text().strip() for x in files)))).convert('RGB')
    out=ROOT/'art'/dest/'artist';out.mkdir(exist_ok=True)
    im.save(out/'sheet.webp',quality=92,method=6)
    print(dest,im.size)
    for i in range(12):
        r,c=divmod(i,4);x0,x1=xs[c],xs[c+1];y0,y1=ys[r],ys[r+1]
        a=im.crop((x0+margin,y0+margin,x1-margin-3,y1-margin-3));a.save(out/f'{i+1:02d}.webp',quality=94,method=6)
        print(f'  {i+1:02d}',a.size)
