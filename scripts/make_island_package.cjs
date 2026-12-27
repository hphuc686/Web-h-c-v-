/* Reproducible package from the real ImageGen panels and authored micro paths. */
const fs=require('fs'),vm=require('vm'),path=require('path');
const root=path.resolve(__dirname,'..'), art=path.join(root,'art/island-photo');
const context=vm.createContext({});for(const f of ['artist-lessons','artist-micros','island-lesson'])vm.runInContext(fs.readFileSync(path.join(root,f+'.js'),'utf8'),context);
const a=vm.runInContext('ArtistLessons["island-photo"]',context),m=vm.runInContext('ArtistMicros["island-photo"]',context);
const uri=p=>'data:image/webp;base64,'+fs.readFileSync(p).toString('base64');
const sizes=[[502,247],[502,247],[494,247],[502,246],[502,246],[494,246],[502,246],[502,246],[494,246],[502,237],[502,237],[494,237]];
const p={format:'xuong-net-lesson',version:1,...a,micros:m,source:uri(path.join(art,'6.webp')),sheet:uri(path.join(art,'artist/sheet.webp')),panels:sizes.map(([width,height],i)=>({width,height,image:uri(path.join(art,'artist',String(i+1).padStart(2,'0')+'.webp'))}))};
for(let i=0;i<12;i++)for(let mark of p.micros[i]){const coords=mark.d.match(/-?(?:\d+\.?\d*|\.\d+)/g).map(Number);if(coords.some((v,j)=>v<0||v>sizes[i][j%2]))throw Error('Out of panel: '+(i+1)+' '+mark.title+' '+mark.d)}
fs.writeFileSync(path.join(art,'lesson.xuongnet'),JSON.stringify(p));console.log('12 actual ImageGen panels; '+m.reduce((s,a)=>s+a.length,0)+' authored micro actions; '+fs.statSync(path.join(art,'lesson.xuongnet')).size+' bytes');
