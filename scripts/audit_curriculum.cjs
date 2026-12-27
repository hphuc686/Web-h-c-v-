const fs=require('fs'),path=require('path'),vm=require('vm');
const dist=path.resolve(__dirname,'..'),c=vm.createContext({});
const scripts=['artist-lessons','artist-micros','island-lesson','lesson-roadmap',...fs.readdirSync(dist).filter(s=>/^lessons-batch-\d+\.js$/.test(s)).sort().map(s=>s.slice(0,-3))];
for(const n of scripts)vm.runInContext(fs.readFileSync(path.join(dist,n+'.js'),'utf8'),c);
const obj=vm.runInContext('({base:LessonBase,roadmap:LessonRoadmap,lessons:ArtistLessons,micros:ArtistMicros})',c);
if(obj.roadmap.length!==100||new Set(obj.roadmap.map(x=>x[0])).size!==100||obj.roadmap.some(x=>obj.base.some(y=>x[0]===y[0])))throw Error('Invalid 100-course plan');
let prepared=0,steps=0,panels=0;
for(const [id,title] of [...obj.base,...obj.roadmap]){
 if(!obj.lessons[id])continue;
 let a=obj.lessons[id],m=obj.micros[id],dir=path.join(dist,'art',id,'artist');
 if(a.stages.length!==12||m.length!==12||m.some(x=>x.length<4||x.some(y=>!y.title||!y.tip||!y.d||!['line','paint','erase','check'].includes(y.kind))))throw Error('Incomplete teaching '+id);
 for(let i=1;i<=12;i++){let p=path.join(dir,String(i).padStart(2,'0')+'.webp');if(!fs.existsSync(p)||fs.statSync(p).size<1000)throw Error('Missing actual panel '+p);panels++}
 if(!fs.existsSync(path.join(dir,'sheet.webp')))throw Error('Missing real contact sheet '+id);
 const count=m.reduce((n,s)=>n+s.length,0);steps+=count;prepared++;console.log(id+' · '+count+' micro guides');
}
console.log(JSON.stringify({approvedOriginal:4,newReady:prepared-4,plannedNew:100,pending:104-prepared,readyTotal:prepared,panels,microGuides:steps}));
