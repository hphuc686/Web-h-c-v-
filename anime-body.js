/* Full-length original lesson diagrams. All 24 people have a distinct outfit
   and face/costume identity from AnimeRoster. Each path is one learnable mark.
   Full-body ImageGen references (when available) are separate raster artwork. */
const BodyLessons={};
const bodySpecs={
 'conan':['boy','blazer','#4163a0','#ad8460','#bd4650','Quần short nâu, tất trắng và giày đỏ; áo vest xanh, nơ đỏ.'],
 'ran':['girl','school','#42618c','#486484','#627d63','Váy xếp ly xanh, áo vest xanh, cà vạt lục và giày học sinh.'],
 'kid':['man','cape','#eceae6','#e7e7e7','#c64d56','Áo vest và quần trắng, áo choàng trắng, cà vạt đỏ, giày trắng.'],
 'ai':['girlchild','casualskirt','#a491b1','#544c65','#d2a6be','Áo len tím, váy tối, quần tất và bốt ngắn.'],
 'kogoro':['man','suit','#77767f','#686772','#793e53','Bộ vest xám, cà vạt đỏ sẫm và giày da đen.'],
 'heiji':['man','jacket','#426c91','#3d566a','#d4ded9','Áo khoác xanh, quần jean sẫm và giày thể thao.'],
 'tanjiro':['boyteen','haori','#416f61','#45373e','#2e8369','Haori caro xanh đen, đồng phục tối, quấn bắp chân và dép.'],
 'nezuko':['girl','kimono','#d9a0aa','#613f4b','#342c35','Kimono hồng họa tiết hình thoi, áo khoác đen, dây thắt và dép.'],
 'zenitsu':['boyteen','haori','#e2a64b','#4e4245','#fff4d6','Haori vàng cam tam giác trắng, quấn chân vàng, dép.'],
 'inosuke':['man','fighter','#3e424b','#576377','#aca397','Áo luyện tập tối, đai lông, quần tối và dép.'],
 'giyu':['man','haori','#7a4654','#3d434f','#54816d','Haori chia hai nửa đỏ sẫm và xanh-vàng, uniform tối.'],
 'shinobu':['girl','haori','#eee7ea','#4a4356','#ad8fcb','Haori trắng viền cánh bướm tím, uniform tối, băng chân sáng.'],
 'inuyasha':['man','hakama','#c84243','#bc3836','#c79569','Áo và quần hakama đỏ rộng, chuỗi hạt, chân trần.'],
 'kagome':['girl','school','#f4efe6','#43836c','#c3424e','Áo thủy thủ trắng xanh lá, nơ đỏ, váy xanh, tất trắng.'],
 'sesshomaru':['tall','royal','#f5f1e7','#e8e7e1','#c29f62','Kimono trắng, khăn lông vai, quần rộng sáng và giày đen.'],
 'kikyo':['girl','miko','#f7f0e5','#b63e43','#e7dbc4','Kimono trắng, hakama đỏ dài, tất tabi và dép.'],
 'sango':['girl','fighter','#393943','#3a3940','#bc6686','Đồ săn yêu đen, giáp hồng ở vai, hông và cổ chân.'],
 'miroku':['man','monk','#63517b','#3e3949','#997cac','Áo tu sĩ tím đen, vạt dài, đai lưng và dép.'],
 'moon':['girl','sailor','#f7f3e8','#4062a4','#c64256','Áo thủy thủ trắng, váy xanh, nơ đỏ và bốt đỏ dài.'],
 'mercury':['girl','sailor','#f4f3eb','#4b89cf','#365d9f','Áo thủy thủ trắng và xanh, nơ xanh đậm, bốt xanh.'],
 'mars':['girl','sailor','#f7f3eb','#b9404f','#78528c','Áo trắng cổ đỏ, váy đỏ, nơ tím và giày cao gót đỏ.'],
 'jupiter':['tallgirl','sailor','#f6f0e7','#4c8766','#d77a9c','Áo trắng cổ xanh lá, váy xanh, nơ hồng, bốt xanh ngắn.'],
 'venus':['girl','sailor','#f6f1e6','#dca049','#406fb1','Áo trắng cổ cam, váy cam, nơ xanh và giày cam.'],
 'chibiusa':['girlchild','sailor','#f8f0e9','#d675a5','#bd486f','Áo trắng hồng, váy hồng, nơ đỏ hồng và bốt hồng.']
};
const n2=x=>+x.toFixed(3);
/* Transform authored SVG head contour primitives to the new head position.
   The lesson engine accepts path strings, so scale/translate their coordinates. */
function bodyTransform(d,sx,sy,tx,ty){
 const seg=(d.match(/[a-zA-Z]|[-+]?(?:\d*\.\d+|\d+\.?\d*)(?:e[-+]?\d+)?/g)||[]);
 let cmd='',i=0;const out=[];
 const arity={M:2,L:2,H:1,V:1,C:6,S:4,Q:4,T:2,A:7,Z:0};
 while(i<seg.length){if(/[a-zA-Z]/.test(seg[i])){cmd=seg[i++];out.push(cmd);if(cmd.toUpperCase()==='Z')continue}
  const c=cmd.toUpperCase(),q=arity[c];if(!q||i+q>seg.length)break;
  const rel=cmd===cmd.toLowerCase(),a=seg.slice(i,i+q).map(Number);i+=q;
  if(c==='V')a[0]=n2(a[0]*sy+(rel?0:ty));else if(c==='H')a[0]=n2(a[0]*sx+(rel?0:tx));else if(c==='A'){a[0]=n2(a[0]*sx);a[1]=n2(a[1]*sy);a[5]=n2(a[5]*sx+(rel?0:tx));a[6]=n2(a[6]*sy+(rel?0:ty))}else for(let j=0;j<q;j++)a[j]=n2(a[j]*(j%2?sy:sx)+(rel?0:j%2?ty:tx));
  out.push(a.join(' '))
 }
 return out.join(' ')
}
function fullBody(r){
 const key=r.id.slice(6),spec=bodySpecs[key],form=spec[0],outfit=spec[1],top=spec[2],bottom=spec[3],accent=spec[4],description=spec[5];
 const child=['boy','girlchild'].includes(form),girl=['girl','girlchild','tallgirl'].includes(form),tall=['tall','tallgirl'].includes(form);
 const head=child?22:tall?16.8:18.4,neck=head+3.1,shoulder=head+6.5,waist=child?49:44,hip=child?55:50.5,knee=child?72:69,ankle=90.7;
 const sw=child?9.4:girl?10:12.2,hw=child?8.1:girl?11:9.4,elbow=shoulder+12,wr=hip+1.5,leg=child?4.5:girl?5.2:5.6;
 // Slight pose asymmetry at the arms and legs is intentional; all joints remain visible.
 const sx=child?.24:girl?.19:.19,sy=(head-4.9)/75,tx=50-50*sx,ty=4.9,T=d=>bodyTransform(d,sx,sy,tx,ty);
 const lx=50-sw,rx=50+sw,Lel=lx-3.5,Rel=rx+3.1,Lw=lx-4.7,Rw=rx+4.2;
 const LL=50-leg,Rr=50+leg,lk=LL-1.6,rk=Rr+2.1,la=lk-1.1,ra=rk+1.6;
 const longSkirt=['kimono','miko','monk'].includes(outfit),pants=['suit','jacket','cape','fighter','haori','hakama','blazer','royal'].includes(outfit);
 const short=['school','casualskirt','sailor'].includes(outfit),isSailor=outfit==='sailor',isHaori=outfit==='haori';
 const shortPants=key==='conan',training=key==='inosuke',bare=key==='inuyasha';
 const stages=[];
 function put(label,d,tip,opts={}){stages.push({label,d,tip,style:opts.style||'ink',width:opts.width??.38,color:opts.color||'#34413b',fill:opts.fill||null,opacity:opts.opacity??1,phase:opts.phase||'Nét nhân vật'})}
 const g=(label,d,tip)=>put(label,d,tip,{style:'guide',width:.23,color:'#b7c7bc',phase:'Tỷ lệ & khung'});
 const ln=(label,d,tip,phase='Đầu & khuôn mặt',width=.32)=>put(label,d,tip,{phase,width});
 const shade=(label,d,tip)=>put(label,d,tip,{phase:'Sắc độ',style:'shade',width:.75,color:'#87796d',opacity:.6});
 const paint=(label,d,color,tip,op=.8)=>put(label,d,tip,{style:'paint',color,fill:color,width:.16,opacity:op,phase:'Lên màu'});
 const brush=(label,d,color,tip)=>put(label,d,tip,{style:'brush',width:.55,color,opacity:.95,phase:'Lên màu'});
 const circle=(x,y,rr=1.15)=>'M'+n2(x-rr)+' '+y+' A'+rr+' '+rr+' 0 1 1 '+n2(x+rr)+' '+y+' A'+rr+' '+rr+' 0 1 1 '+n2(x-rr)+' '+y;
 g('Chiều cao nhân vật','M50 4 L50 96','Vạch trục từ đỉnh tóc đến đế bàn chân. Hãy chọn một đơn vị đầu theo hình mẫu.');
 g('Mốc đỉnh tóc','M39 4 L61 4','Kẻ rất nhẹ đường ngang ở đỉnh.');
 g('Mốc cằm','M42 '+head+' L58 '+head,'Chia đầu trước; nhân vật nhỏ có đầu lớn hơn so với thân.');
 g('Mốc vai','M'+lx+' '+shoulder+' L'+rx+' '+shoulder,'Định chiều ngang vai dưới cằm, cân qua trục.');
 g('Mốc ngực','M'+(lx+2)+' '+(shoulder+7)+' L'+(rx-2)+' '+(shoulder+7),'Đặt ngang giữa lồng ngực; dùng chì nhạt.');
 g('Mốc eo','M42 '+waist+' L58 '+waist,'Chia eo ở khoảng giữa thân.');
 g('Mốc hông','M'+(50-hw)+' '+hip+' L'+(50+hw)+' '+hip,'Định hông ngang phía dưới eo.');
 g('Mốc đầu gối','M33 '+knee+' L67 '+knee,'Đầu gối ở dưới nửa thân; hai chân cùng mặt đất.');
 g('Mốc mắt cá','M32 '+ankle+' L68 '+ankle,'Đặt hai mắt cá cao hơn đế giày một ít.');
 g('Mốc mặt đất','M28 96 L72 96','Kẻ ngang để hai bàn chân không bị lửng.');
 g('Trục cánh tay trái','M'+lx+' '+shoulder+' L'+Lel+' '+elbow+' L'+Lw+' '+wr,'Bắt đầu ở vai trái, gập nhẹ qua khuỷu rồi tới cổ tay.');
 g('Khớp vai trái',circle(lx,shoulder),'Vẽ vòng nhỏ làm dấu khớp vai.');
 g('Khớp khuỷu trái',circle(Lel,elbow),'Vòng nhỏ tại chỗ gập tay.');
 g('Khớp cổ tay trái',circle(Lw,wr,.85),'Đặt khớp cổ tay ngang hông, đừng quá thấp.');
 g('Trục cánh tay phải','M'+rx+' '+shoulder+' L'+Rel+' '+elbow+' L'+Rw+' '+wr,'Định tay phải, hơi mở khỏi thân.');
 g('Khớp vai phải',circle(rx,shoulder),'Vòng nhỏ bên phải.');
 g('Khớp khuỷu phải',circle(Rel,elbow),'Đánh dấu khuỷu.');
 g('Khớp cổ tay phải',circle(Rw,wr,.85),'Đặt khớp cổ tay.');
 g('Trục chân trái','M'+LL+' '+hip+' L'+lk+' '+knee+' L'+la+' '+ankle,'Từ hông trái xuống gối, sau đó tới mắt cá.');
 g('Khớp gối trái',circle(lk,knee,1.35),'Đánh dấu gối, là chỗ chân đổi hướng.');
 g('Trục chân phải','M'+Rr+' '+hip+' L'+rk+' '+knee+' L'+ra+' '+ankle,'Từ hông phải xuống gối và mắt cá.');
 g('Khớp gối phải',circle(rk,knee,1.35),'Vòng nhỏ ở gối phải.');
 g('Trục mặt',T('M50 9 L50 76'),'Dựng trục mặt bên trong đầu về phía trên trang.');
 g('Tầm mắt',T('M25 44 L75 44'),'Vẽ ngang nhẹ tại hai mắt.');
 const skin=r.skin,eyes=r.eyes,hair=r.hair;
 const face=T('M25 39 Q23 60 37 70 L50 76 L63 70 Q77 60 75 39');
 if(r.gender!=='boar'){
  ln('Viền má, hàm và cằm',face,'Vẽ từ má trái xuống cằm rồi lên má phải. Giảm lực ở cạnh sáng.');
  ln('Tai trái',T('M25 43 Q17 40 19 49 Q21 56 26 53'),'Một nét cong nhỏ trước tóc.');
  ln('Tai phải',T('M75 43 Q83 40 81 49 Q79 56 74 53'),'Vẽ tai phải cân với tai trái.');
  ln('Mi trên trái',T('M30 42 Q37.5 33 45 42'),'Kéo cung phía trên mắt, đậm hơn mi dưới.');
  ln('Mi dưới trái',T('M45 42 Q38 53 30 42'),'Vẽ một cung dưới khép bầu mắt.');
  ln('Tròng trái',T('M37.5 39 C31 38 31 52 37.5 50 C44 52 44 38 37.5 39'),'Đặt tròng bầu ở giữa mắt.');
  ln('Con ngươi trái',T('M37.5 41 L37.5 48'),'Nhấn đồng tử bằng một nét nhỏ.');
  ln('Mày trái',T('M29 34 Q37 29 45 34'),'Nét cong nhẹ theo biểu cảm.');
  ln('Mi trên phải',T('M55 42 Q62.5 33 70 42'),'Dựng mi phía trên đối diện.');
  ln('Mi dưới phải',T('M70 42 Q62 53 55 42'),'Nét dưới nhẹ, nhấc bút ở cuối.');
  ln('Tròng phải',T('M62.5 39 C56 38 56 52 62.5 50 C69 52 69 38 62.5 39'),'Đặt tròng bầu bên phải.');
  ln('Con ngươi phải',T('M62.5 41 L62.5 48'),'Nhấn chấm tối giữa tròng.');
  ln('Mày phải',T('M55 34 Q63 29 71 34'),'Một cung mảnh phía trên mắt.');
  ln('Sống mũi',T('M50 48 L47 55 L51 56'),'Dựng nét gấp ngắn giữa mặt.');
  if(key!=='nezuko')ln('Miệng',T('M44 62 Q50 65 56 62'),'Vẽ môi thành một nét nhỏ, không tô dày.');
  for(const e of r.steps)ln(e[0],T(e[1]),e[2]+' Vẽ trong vùng đầu đã dựng.');
 } 
 const facial=m=>!/(áo|váy|haori|đồng phục|vest|trang phục|hakama|kimono|giáp|cổ đỏ|nửa áo|lông vai|mảng vải|cổ thủy thủ|cổ sailor|nơ xanh|nơ đỏ$|nơ tím|nơ hồng$|cà vạt|chuỗi|hạt|thân bướm|cổ áo|cổ kimono|cổ đồng phục|cổ vest|vạt)/i.test(m[0]);
 const faceMarks=r.gender==='boar'?r.marks.filter(m=>!m[0].includes('Lông cổ')):r.marks.filter(facial);
 for(const e of faceMarks)ln(e[0],T(e[1]),e[2]+' Đối chiếu tỷ lệ khuôn đầu.','Đầu & khuôn mặt',.3);
 const longHair=['ran','nezuko','inuyasha','kagome','sesshomaru','kikyo','mars','moon','venus','chibiusa'].includes(key);
 if(longHair){ln('Lọn tóc dài trái','M'+(50-27*sx)+' '+(head-4)+' Q'+(lx-8)+' '+(waist-12)+' '+(lx-6)+' '+(hip+(key==='moon'?9:2)),'Kéo lọn tóc sau tai xuống vai hoặc eo; giữ chiều cong mềm.','Tóc & cổ');ln('Lọn tóc dài phải','M'+(50+27*sx)+' '+(head-4)+' Q'+(rx+8)+' '+(waist-12)+' '+(rx+6)+' '+(hip+(key==='moon'?9:2)),'Lọn tóc còn lại; đừng làm hai bên hoàn toàn cứng giống nhau.','Tóc & cổ')}
 const neckLeft=50-(girl?3.1:3.9),neckRight=100-neckLeft;
 ln('Cổ trái','M'+neckLeft+' '+(head-.7)+' L'+(neckLeft-.55)+' '+neck,'Kéo nét ngắn từ hàm xuống cổ.','Tóc & cổ');
 ln('Cổ phải','M'+neckRight+' '+(head-.7)+' L'+(neckRight+.55)+' '+neck,'Vẽ cạnh đối diện.','Tóc & cổ');
 const torso='M'+(neckLeft-.55)+' '+neck+' Q'+(lx+1)+' '+(shoulder-1)+' '+lx+' '+shoulder+' L'+(lx+2)+' '+(waist-3)+' L'+(50-hw+.3)+' '+hip+' L'+(50+hw-.3)+' '+hip+' L'+(rx-2)+' '+(waist-3)+' L'+rx+' '+shoulder+' Q'+(rx-1)+' '+(shoulder-1)+' '+(neckRight+.55)+' '+neck+' Z';
 ln('Vai trái','M'+(neckLeft-.55)+' '+neck+' Q'+(lx+1)+' '+(shoulder-1)+' '+lx+' '+shoulder,'Nối cổ tới chỏm vai bằng cung nhẹ.','Thân & tay');
 ln('Vai phải','M'+(neckRight+.55)+' '+neck+' Q'+(rx-1)+' '+(shoulder-1)+' '+rx+' '+shoulder,'Vai phải đối xứng gần đúng.','Thân & tay');
 ln('Sườn trái','M'+lx+' '+shoulder+' Q'+(lx+2)+' '+(waist-4)+' '+(50-hw+.3)+' '+hip,'Nét từ nách qua eo, mở dần ở hông.','Thân & tay');
 ln('Sườn phải','M'+rx+' '+shoulder+' Q'+(rx-2)+' '+(waist-4)+' '+(50+hw-.3)+' '+hip,'Nét đối diện, giữ đường cong tự nhiên.','Thân & tay');
 const sleeve=isHaori||longSkirt||['royal','hakama','cape'].includes(outfit)?4.3:isSailor?2.7:2.9;
 const skinArmL='M'+lx+' '+shoulder+' Q'+(lx-sleeve)+' '+(shoulder+4)+' '+(Lel-2.8)+' '+elbow+' L'+(Lw-2)+' '+wr+' L'+(Lw+2)+' '+(wr+.1)+' L'+(Lel+1.9)+' '+(elbow+1)+' L'+(lx+1.3)+' '+(shoulder+5)+' Z';
 const skinArmR='M'+rx+' '+shoulder+' Q'+(rx+sleeve)+' '+(shoulder+4)+' '+(Rel+2.8)+' '+elbow+' L'+(Rw+2)+' '+wr+' L'+(Rw-2)+' '+(wr+.1)+' L'+(Rel-1.9)+' '+(elbow+1)+' L'+(rx-1.3)+' '+(shoulder+5)+' Z';
 ln('Cạnh tay trái trên','M'+lx+' '+shoulder+' Q'+(lx-sleeve)+' '+(shoulder+4)+' '+(Lel-2.8)+' '+elbow,'Từ chỏm vai kéo qua bắp tay tới khuỷu.','Thân & tay');
 ln('Cạnh cẳng tay trái','M'+(Lel-2.8)+' '+elbow+' L'+(Lw-2)+' '+wr,'Thu nhỏ dần về cổ tay.','Thân & tay');
 ln('Cạnh trong tay trái','M'+(Lw+2)+' '+(wr+.1)+' L'+(Lel+1.9)+' '+(elbow+1)+' L'+(lx+1.3)+' '+(shoulder+5),'Nối từ cổ tay về nách, khuỷu hơi gập.','Thân & tay');
 ln('Cạnh tay phải trên','M'+rx+' '+shoulder+' Q'+(rx+sleeve)+' '+(shoulder+4)+' '+(Rel+2.8)+' '+elbow,'Một cung từ vai phải đến khuỷu.','Thân & tay');
 ln('Cạnh cẳng tay phải','M'+(Rel+2.8)+' '+elbow+' L'+(Rw+2)+' '+wr,'Cẳng tay thu nhỏ về cổ tay.','Thân & tay');
 ln('Cạnh trong tay phải','M'+(Rw-2)+' '+(wr+.1)+' L'+(Rel-1.9)+' '+(elbow+1)+' L'+(rx-1.3)+' '+(shoulder+5),'Dựng cạnh trong từ cổ tay lên.','Thân & tay');
 const handL='M'+(Lw-2)+' '+wr+' Q'+(Lw-3)+' '+(wr+3)+' '+(Lw-2.5)+' '+(wr+5.1)+' Q'+(Lw-1)+' '+(wr+7.3)+' '+Lw+' '+(wr+6.4)+' Q'+(Lw+2.3)+' '+(wr+6.5)+' '+(Lw+2.4)+' '+(wr+3.3)+' Q'+(Lw+4)+' '+(wr+2)+' '+(Lw+2)+' '+wr+' Z';
 const handR='M'+(Rw+2)+' '+wr+' Q'+(Rw+3)+' '+(wr+3)+' '+(Rw+2.5)+' '+(wr+5.1)+' Q'+(Rw+1)+' '+(wr+7.3)+' '+Rw+' '+(wr+6.4)+' Q'+(Rw-2.3)+' '+(wr+6.5)+' '+(Rw-2.4)+' '+(wr+3.3)+' Q'+(Rw-4)+' '+(wr+2)+' '+(Rw-2)+' '+wr+' Z';
 for(const [side,x,d,sgn] of [['trái',Lw,handL,1],['phải',Rw,handR,-1]]){
  ln('Viền bàn tay '+side,d,'Nối từ cổ tay thành lòng bàn tay nhỏ, gập về ngón cái rồi khép viền.','Bàn tay & ngón',.32);
  ln('Ngón cái '+side,'M'+(x+sgn*2.2)+' '+(wr+2)+' Q'+(x+sgn*1.2)+' '+(wr+3)+' '+(x+sgn*1.4)+' '+(wr+4.3),'Một nét cong nhỏ tách ngón cái khỏi lòng bàn tay.','Bàn tay & ngón',.27);
  for(let i=0;i<3;i++)ln('Khe ngón '+(i+1)+' '+side,'M'+(x-sgn*(1.3-i*.9))+' '+(wr+4.4+(i%2)*.3)+' L'+(x-sgn*(1.25-i*.9))+' '+(wr+6.1-(i===2?.7:0)),'Vẽ một khe ngón mảnh, ngắn. Lặp riêng từng ngón.','Bàn tay & ngón',.24);
  ln('Nếp lòng bàn tay '+side,'M'+(x-sgn*.9)+' '+(wr+2.7)+' Q'+x+' '+(wr+3.3)+' '+(x+sgn*.7)+' '+(wr+2.7),'Một nếp nhỏ làm bàn tay có khối.','Bàn tay & ngón',.22);
 }
 // Clothing: body fills drawn behind all lines; overlapping outer garments are
 // taught as separately bounded shapes and painted one region at a time.
 const colors=[];
 const garment=(label,d,tip,color)=>{ln(label,d,tip,'Trang phục');if(color)colors.push([label,d,color,tip])};
 const collarL='M'+(neckLeft-.5)+' '+neck+' L'+(50-2.2)+' '+(shoulder+6)+' L'+50+' '+(shoulder+4)+' Z';
 const collarR='M'+(neckRight+.5)+' '+neck+' L'+(50+2.2)+' '+(shoulder+6)+' L'+50+' '+(shoulder+4)+' Z';
 const jacketLine='M50 '+(shoulder+8)+' L50 '+(hip-.6);
 if(['school','blazer','suit','jacket','cape','casualskirt'].includes(outfit)){
  garment('Ve áo trái','M'+(neckLeft-.5)+' '+neck+' L'+(lx+3)+' '+(shoulder+6)+' L'+(50-3)+' '+(shoulder+12)+' L50 '+(shoulder+7),'Vẽ ve áo từ cổ, gấp ở ngực.','#eceae2');
  garment('Ve áo phải','M'+(neckRight+.5)+' '+neck+' L'+(rx-3)+' '+(shoulder+6)+' L'+(50+3)+' '+(shoulder+12)+' L50 '+(shoulder+7),'Ve phải cùng kiểu, đừng lệch trục.','#eceae2');
  ln('Đường giữa áo',jacketLine,'Nét dọc theo cúc áo.','Trang phục');
  if(['conan','kagome'].includes(key))garment('Nơ trang phục','M44 '+(shoulder+4)+' L50 '+(shoulder+6)+' L56 '+(shoulder+4)+' L56 '+(shoulder+9)+' L50 '+(shoulder+7)+' L44 '+(shoulder+9)+' Z','Dựng nơ hai cánh ở cổ.','#c34550');
  else if(!['ai','heiji'].includes(key))garment('Cà vạt','M48.8 '+(shoulder+4)+' L51.5 '+(shoulder+4)+' L53 '+(shoulder+7)+' L50 '+(waist-2)+' L47 '+(shoulder+7)+' Z','Một dải cà vạt theo đường giữa.',accent);
  else garment('Cổ áo trong','M45 '+neck+' Q50 '+(neck+5)+' 55 '+neck+' L55 '+(neck+4)+' Q50 '+(neck+8)+' 45 '+(neck+4)+' Z','Viền trong của cổ áo.','#dfd3d1');
  if(outfit==='cape'){ln('Mép áo choàng trái','M'+(lx-1)+' '+shoulder+' Q'+(lx-11)+' '+(hip+10)+' '+(la-12)+' 85 Q'+(la-8)+' 88 '+(la-3)+' 84','Dựng áo choàng trắng dài sau vai, để nhìn rõ bàn chân.','Trang phục');ln('Mép áo choàng phải','M'+(rx+1)+' '+shoulder+' Q'+(rx+11)+' '+(hip+10)+' '+(ra+12)+' 85 Q'+(ra+8)+' 88 '+(ra+3)+' 84','Viền áo choàng còn lại.','Trang phục');ln('Gấu áo choàng','M'+(la-3)+' 84 Q50 87 '+(ra+3)+' 84','Đường cong gấu áo nằm sau hai chân.','Trang phục')}
  ln('Túi áo trái','M'+(lx+2)+' '+(waist-3)+' L'+(lx+7)+' '+(waist-2),'Gợi túi áo bằng một nét mềm.','Trang phục');
  ln('Cúc áo','M50 '+(waist-4)+' l.12 0','Chấm nhỏ trên đường giữa.','Trang phục',.65);
 }else if(isSailor){
  garment('Cổ thủy thủ trái','M'+(lx+1)+' '+shoulder+' L'+(neckLeft-.4)+' '+neck+' L50 '+(shoulder+9)+' L'+(lx+5)+' '+(shoulder+7)+' Z','Cổ tam giác xanh/đỏ/cam theo nhân vật.',bottom);
  garment('Cổ thủy thủ phải','M'+(rx-1)+' '+shoulder+' L'+(neckRight+.4)+' '+neck+' L50 '+(shoulder+9)+' L'+(rx-5)+' '+(shoulder+7)+' Z','Cổ đối diện, chữ V chỉ xuống ngực.',bottom);
  garment('Nơ ngực','M43 '+(shoulder+7)+' L50 '+(shoulder+9)+' L57 '+(shoulder+7)+' L58 '+(shoulder+13)+' L50 '+(shoulder+10)+' L42 '+(shoulder+13)+' Z','Nơ lớn gồm hai cánh rõ.',accent);
  ln('Nút nơ',circle(50,shoulder+9.9,1.1),'Vẽ vòng tròn nhỏ giữa nơ.','Trang phục');
  ln('Thắt lưng váy','M'+(50-hw+1)+' '+(waist+1)+' Q50 '+(waist+3)+' '+(50+hw-1)+' '+(waist+1),'Đi đường vòng qua eo trước khi xếp nếp váy.','Trang phục');
  for(const [side,x] of [['trái',Lel],['phải',Rel]])garment('Dải găng '+side,'M'+(x-2.6)+' '+(elbow-2)+' L'+(x+2.6)+' '+(elbow-1.5)+' L'+(x+2.4)+' '+(elbow+.3)+' L'+(x-2.4)+' '+(elbow-.1)+' Z','Một dải màu bao quanh mép găng tay.',bottom);
 }else if(isHaori||['kimono','hakama','royal','miko','monk'].includes(outfit)){
  garment('Vạt áo trái','M'+(neckLeft-.5)+' '+neck+' L56 '+(waist+1)+' L49 '+(waist+4)+' L'+(lx+1)+' '+(shoulder+2)+' Z','Áo chéo kiểu Nhật, kéo từ cổ qua ngực xuống eo.',top);
  garment('Vạt áo phải','M'+(neckRight+.5)+' '+neck+' L44 '+(waist+1)+' L51 '+(waist+4)+' L'+(rx-1)+' '+(shoulder+2)+' Z','Vạt đối diện chồng lên lớp dưới.',top);
  garment('Thắt đai','M'+(50-hw+1)+' '+(waist-1)+' L'+(50+hw-1)+' '+(waist-1)+' L'+(50+hw)+' '+(waist+3)+' L'+(50-hw)+' '+(waist+3)+' Z','Khép một dải obi ở lưng.',accent);
  if(isHaori||['kimono','royal','hakama'].includes(outfit)){
   const hem=outfit==='kimono'?77:outfit==='royal'?68:hip+9;
   const haoriL='M'+(neckLeft-.5)+' '+neck+' L'+(lx-3)+' '+(shoulder+1)+' L'+(lx-5)+' '+(elbow+8)+' L'+(lx+1)+' '+hem+' L48 '+(hem-2)+' L45 '+(waist-2)+' Z';
   const haoriR='M'+(neckRight+.5)+' '+neck+' L'+(rx+3)+' '+(shoulder+1)+' L'+(rx+5)+' '+(elbow+8)+' L'+(rx-1)+' '+hem+' L52 '+(hem-2)+' L55 '+(waist-2)+' Z';
   garment('Mép áo khoác trái',haoriL,'Kéo tà khoác trái từ vai xuống, hơi xòe ở vạt.',key==='nezuko'?'#382d36':top);
   garment('Mép áo khoác phải',haoriR,'Vạt phải nối từ cổ xuống, không che mất chân.',key==='giyu'?'#58806e':key==='nezuko'?'#382d36':top);
   ln('Nếp áo khoác trái','M'+(lx-1)+' '+(shoulder+6)+' Q'+(lx+2)+' '+(waist-5)+' '+(lx+1)+' '+(hem-3),'Một nếp dọc theo độ rủ.','Trang phục');
   ln('Nếp áo khoác phải','M'+(rx+1)+' '+(shoulder+6)+' Q'+(rx-2)+' '+(waist-5)+' '+(rx-1)+' '+(hem-3),'Nếp dài đối diện.','Trang phục');
  }
  if(key==='tanjiro'){for(const [i,z] of [[0,[lx+1,shoulder+8]],[1,[lx+6,shoulder+14]],[2,[rx-6,shoulder+8]],[3,[rx-1,shoulder+14]],[4,[lx+1,shoulder+20]],[5,[rx-1,shoulder+20]]]){const [x,y]=z;garment('Ô caro '+(i+1),'M'+x+' '+y+' l4 0 l0 5 l-4 0 Z','Tô một ô caro vuông theo haori.',i%2?'#252f2d':'#489e78')}}
  if(key==='zenitsu'){for(const [i,z] of [[0,[lx+2,shoulder+9]],[1,[lx+4,shoulder+20]],[2,[rx-3,shoulder+9]],[3,[rx-5,shoulder+20]]]){let [x,y]=z;garment('Tam giác trắng '+(i+1),'M'+x+' '+(y-3)+' L'+(x-2)+' '+(y+1)+' H'+(x+2)+' Z','Một họa tiết tam giác trắng trên haori.','#fff4db')}}
  if(key==='giyu'){for(let i=0;i<4;i++){let x=rx-2-(i%2)*4,y=shoulder+8+Math.floor(i/2)*7;garment('Ô hình thoi '+(i+1),'M'+x+' '+(y-3)+' l3 3 l-3 3 l-3 -3 Z','Vẽ hình thoi trên nửa áo xanh.','#dcc578')}}
  if(key==='nezuko'){for(let i=0;i<3;i++){let y=shoulder+7+i*5;ln('Họa tiết kimono '+(i+1),'M47 '+(y-2)+' L50 '+y+' L53 '+(y-2)+' L50 '+(y+2)+' Z','Một hình thoi nhỏ như hoa văn vải.','Trang phục',.22)}}
  if(key==='shinobu'){ln('Viền cánh bướm trái','M'+(lx-4)+' '+(elbow+6)+' Q'+lx+' '+(hip+3)+' 48 '+(hip+7),'Đường viền mềm theo mép cánh bướm.','Trang phục');ln('Viền cánh bướm phải','M'+(rx+4)+' '+(elbow+6)+' Q'+rx+' '+(hip+3)+' 52 '+(hip+7),'Viền bên kia.','Trang phục')}
  if(key==='sesshomaru')garment('Lông vai trắng','M'+(rx-3)+' '+(neck-1)+' Q'+(rx+9)+' '+(neck-3)+' '+(rx+10)+' '+(shoulder+6)+' L'+(rx+8)+' '+(waist+13)+' Q'+(rx+3)+' '+(waist+7)+' '+(rx+1)+' '+(shoulder+7)+' Z','Một mảng lông rộng qua vai phải.','#e7e2da');
  if(key==='inuyasha'){ln('Chuỗi hạt cổ','M'+(neckLeft-1)+' '+neck+' Q50 '+(shoulder+8)+' '+(neckRight+1)+' '+neck,'Dựng dây chuỗi quanh cổ.','Trang phục');for(let i=0;i<5;i++)ln('Hạt chuỗi '+(i+1),'M'+(44+i*3)+' '+(shoulder+4+Math.sin(i*Math.PI/4)*2)+' l.07 0','Chấm hạt chuỗi nhỏ theo dây.','Trang phục',.85)}
 }else{
  garment('Cổ đồ luyện tập','M'+(neckLeft-.4)+' '+neck+' Q50 '+(shoulder+6)+' '+(neckRight+.4)+' '+neck+' L'+(rx-2)+' '+(waist+1)+' H'+(lx+2)+' Z','Viền đồ luyện tập sát thân.',top);
  for(const [side,x,sgn] of [['trái',lx,-1],['phải',rx,1]])garment('Giáp vai '+side,'M'+x+' '+shoulder+' l'+(sgn*3)+' 4 l'+(-sgn*1.3)+' 5 l'+(-sgn*4)+' -2 Z','Khép một miếng giáp vai.',accent);
  garment('Đai hông','M'+(50-hw)+' '+(waist-1)+' L'+(50+hw)+' '+(waist-1)+' L'+(50+hw+1)+' '+(hip+2)+' L'+(50-hw-1)+' '+(hip+2)+' Z','Dải đai ngang hông.',accent)
 }
 // Sleeves, shorts/skirts, trousers and exposed lower legs.
 const sleeveLen=isSailor?shoulder+5:outfit==='fighter'?shoulder+7:longSkirt?elbow+7:wr-2.5;
 ln('Mép tay áo trái','M'+(Lel-2.6)+' '+sleeveLen+' Q'+(Lel-.5)+' '+(sleeveLen+1)+' '+(Lel+1.4)+' '+sleeveLen,'Vẽ mép tay áo quanh cánh tay.','Trang phục');
 ln('Mép tay áo phải','M'+(Rel+2.6)+' '+sleeveLen+' Q'+(Rel+.5)+' '+(sleeveLen+1)+' '+(Rel-1.4)+' '+sleeveLen,'Vẽ mép tay áo còn lại.','Trang phục');
 const sHem=short?hip+(isSailor?10:13):shortPants?hip+12:longSkirt?89:outfit==='hakama'?88:ankle-1;
 let skirtD=null,trouserL=null,trouserR=null;
 if(short||longSkirt){
  const spread=short?hw+4.6:longSkirt?hw+6:hw;
  skirtD='M'+(50-hw+.3)+' '+(waist+1)+' Q'+(50-hw-1)+' '+(hip+3)+' '+(50-spread)+' '+sHem+' Q50 '+(sHem+2)+' '+(50+spread)+' '+sHem+' Q'+(50+hw+1)+' '+(hip+3)+' '+(50+hw-.3)+' '+(waist+1)+' Z';
  garment(short?'Viền váy':'Viền vạt áo dài',skirtD,'Vạt mở dần theo hông xuống gấu; chừa rõ cả hai chân.',bottom);
  for(let i=0;i<4;i++){let x=43+i*4.6,e=50+(x-50)*(short?1.6:1.9);ln('Nếp vải '+(i+1),'M'+x+' '+(waist+3)+' Q'+x+' '+(sHem-8)+' '+e+' '+(sHem+.5),'Một nếp dọc theo độ rủ; giữ khoảng cách không đều cứng.','Trang phục',.27)}
 }else{
  const wide=outfit==='hakama'||outfit==='royal'?3:0,legL=shortPants?hip+13:ankle-1,legR=legL;
  trouserL='M'+(50-hw)+' '+hip+' Q'+(LL-4-wide)+' '+(knee-6)+' '+(lk-3.4-wide)+' '+(shortPants?legL:knee)+' L'+(la-3.4-wide)+' '+legL+' L'+(la+3.4+wide)+' '+legL+' L'+(lk+3.4+wide)+' '+(shortPants?legL:knee)+' Q49 '+(hip+5)+' 50 '+hip+' Z';
  trouserR='M50 '+hip+' Q51 '+(hip+5)+' '+(rk-3.4-wide)+' '+(shortPants?legR:knee)+' L'+(ra-3.4-wide)+' '+legR+' L'+(ra+3.4+wide)+' '+legR+' L'+(rk+3.4+wide)+' '+(shortPants?legR:knee)+' Q'+(Rr+4+wide)+' '+(knee-6)+' '+(50+hw)+' '+hip+' Z';
  garment('Viền ống quần trái',trouserL,'Rê từ hông xuống gối và gấu ống; vải có bề rộng riêng.',bottom);
  garment('Viền ống quần phải',trouserR,'Vẽ ống quần đối diện, mở ra một ít.',bottom);
  ln('Nếp quần trái','M'+LL+' '+(hip+2)+' Q'+(lk-1)+' '+(knee-2)+' '+la+' '+(legL-1),'Một đường rủ dài theo chân.','Trang phục',.29);
  ln('Nếp quần phải','M'+Rr+' '+(hip+2)+' Q'+(rk+1)+' '+(knee-2)+' '+ra+' '+(legR-1),'Một nếp dọc đối diện.','Trang phục',.29);
  if(training||key==='sango'){garment('Đai hông có nếp','M'+(50-hw-1)+' '+hip+' L'+(50+hw+1)+' '+hip+' L'+(50+hw+2)+' '+(hip+7)+' Q50 '+(hip+5)+' '+(50-hw-2)+' '+(hip+7)+' Z','Tô phần đai/lông ở hông.',accent)}
 }
 // Separate anatomical leg marks. For covered limbs, draw only the exposed
 // segment, plus faint underlying joints in the earlier construction stages.
 const showLeg=short||shortPants;
 const startLeg=showLeg?sHem-.1:longSkirt?88:ankle-1;
 const legL='M'+(lk-3.1)+' '+startLeg+' Q'+(lk-4)+' '+(knee+2)+' '+(la-2.1)+' '+ankle+' L'+(la+2.2)+' '+ankle+' Q'+(lk+3.5)+' '+(knee+3)+' '+(lk+3.1)+' '+startLeg+' Z';
 const legR='M'+(rk+3.1)+' '+startLeg+' Q'+(rk+4)+' '+(knee+2)+' '+(ra+2.1)+' '+ankle+' L'+(ra-2.2)+' '+ankle+' Q'+(rk-3.5)+' '+(knee+3)+' '+(rk-3.1)+' '+startLeg+' Z';
 if(showLeg){
  ln('Bắp chân trái ngoài','M'+(lk-3.1)+' '+startLeg+' Q'+(lk-4)+' '+(knee+2)+' '+(la-2.1)+' '+ankle,'Bắp chân phình nhẹ rồi thu về mắt cá.','Chân & bàn chân');
  ln('Bắp chân trái trong','M'+(lk+3.1)+' '+startLeg+' Q'+(lk+3.5)+' '+(knee+3)+' '+(la+2.2)+' '+ankle,'Nét trong gọn hơn cạnh ngoài.','Chân & bàn chân');
  ln('Bắp chân phải ngoài','M'+(rk+3.1)+' '+startLeg+' Q'+(rk+4)+' '+(knee+2)+' '+(ra+2.1)+' '+ankle,'Dựng chân phải tương tự.','Chân & bàn chân');
  ln('Bắp chân phải trong','M'+(rk-3.1)+' '+startLeg+' Q'+(rk-3.5)+' '+(knee+3)+' '+(ra-2.2)+' '+ankle,'Vẽ cạnh trong chân còn lại.','Chân & bàn chân');
  ln('Nếp đầu gối trái','M'+(lk-1.8)+' '+knee+' Q'+lk+' '+(knee+.7)+' '+(lk+1.6)+' '+knee,'Một nét ngắn qua đầu gối.','Chân & bàn chân',.23);
  ln('Nếp đầu gối phải','M'+(rk-1.8)+' '+knee+' Q'+rk+' '+(knee+.7)+' '+(rk+1.6)+' '+knee,'Một nét mảnh qua gối phải.','Chân & bàn chân',.23);
 }
 if(isHaori||['fighter','miko','kimono','monk'].includes(outfit)){
  for(let i=0;i<3;i++){let y=82+i*3;ln('Dải quấn chân trái '+(i+1),'M'+(la-3.3)+' '+y+' L'+(la+3.3)+' '+(y+.6),'Một dải vải ôm ống chân.','Chân & bàn chân',.27);ln('Dải quấn chân phải '+(i+1),'M'+(ra-3.3)+' '+y+' L'+(ra+3.3)+' '+(y+.6),'Dải đối diện.','Chân & bàn chân',.27)}
 }
 const boots=isSailor&&['moon','mercury','chibiusa','jupiter'].includes(key);
 if(boots){const bootTop=key==='jupiter'?85:74;
   garment('Bốt trái','M'+(la-3.1)+' '+bootTop+' Q'+la+' '+(bootTop-1.4)+' '+(la+3.1)+' '+bootTop+' L'+(la+2.7)+' '+(ankle+.5)+' L'+(la-2.7)+' '+(ankle+.5)+' Z','Khép ống bốt đến mắt cá.',key==='moon'?'#be4250':key==='chibiusa'?'#d46a99':bottom);
   garment('Bốt phải','M'+(ra-3.1)+' '+bootTop+' Q'+ra+' '+(bootTop-1.4)+' '+(ra+3.1)+' '+bootTop+' L'+(ra+2.7)+' '+(ankle+.5)+' L'+(ra-2.7)+' '+(ankle+.5)+' Z','Ống bốt đối diện.',key==='moon'?'#be4250':key==='chibiusa'?'#d46a99':bottom);
 }else if(showLeg&&['conan','ran','ai','kagome'].includes(key)){
  for(const [side,x] of [['trái',la],['phải',ra]])garment('Tất '+side,'M'+(x-2.6)+' 84 H'+(x+2.6)+' L'+(x+2.2)+' '+ankle+' H'+(x-2.2)+' Z','Tất nằm sát chân, viền trên ngang.',key==='ai'?'#474853':'#f3f0e5')
 }
 const footL='M'+(la-2.3)+' '+ankle+' Q'+(la-3.5)+' 92 '+(la-6)+' 94.3 Q'+(la-7)+' 95.8 '+(la-4)+' 96 H'+(la+3.5)+' Q'+(la+4)+' 94 '+(la+2.3)+' '+ankle+' Z';
 const footR='M'+(ra+2.3)+' '+ankle+' Q'+(ra+3.5)+' 92 '+(ra+6)+' 94.3 Q'+(ra+7)+' 95.8 '+(ra+4)+' 96 H'+(ra-3.5)+' Q'+(ra-4)+' 94 '+(ra-2.3)+' '+ankle+' Z';
 ln((bare?'Bàn chân':'Giày/dép')+' trái',footL,'Dựng gót, then kéo mũi chân hướng nhẹ sang trái. Đế chạm đúng mốc đất.','Chân & bàn chân');
 ln((bare?'Bàn chân':'Giày/dép')+' phải',footR,'Vẽ bàn chân phải hướng nhẹ sang phải. Cả mũi lẫn gót phải nhìn thấy.','Chân & bàn chân');
 ln('Đế bàn chân trái','M'+(la-5.8)+' 95.2 Q'+la+' 96 '+(la+3.2)+' 95.2','Một nét ngắn làm đế chân, kiểm tra tiếp đất.','Chân & bàn chân',.24);
 ln('Đế bàn chân phải','M'+(ra+5.8)+' 95.2 Q'+ra+' 96 '+(ra-3.2)+' 95.2','Đế bàn chân đối diện.','Chân & bàn chân',.24);
 if(bare||isHaori||['kimono','miko','monk'].includes(outfit)){
  for(const [side,x,sg] of [['trái',la,-1],['phải',ra,1]]){ln((bare?'Khe ngón chân ':'Quai dép ')+side,'M'+(x+sg*4)+' 94.5 L'+x+' 92 L'+(x-sg*2.3)+' 95','Một nét chữ V ngắn trên bàn chân.','Chân & bàn chân',.26)}
 }else{
  for(const [side,x] of [['trái',la],['phải',ra]])ln('Nếp mũi giày '+side,'M'+(x-2)+' 93 Q'+x+' 92.2 '+(x+2)+' 93','Cung nhỏ qua mũi giày.','Chân & bàn chân',.25)
 }
 shade('Bóng dưới hàm',T('M38 70 Q50 78 62 70'),'Nghiêng chì tả bóng dưới cằm.');
 shade('Bóng dưới tay trái','M'+(lx+1)+' '+(shoulder+5)+' L'+(Lel+1.2)+' '+elbow,'Tăng đậm nhẹ bên trong tay.');
 shade('Bóng dưới tay phải','M'+(rx-1)+' '+(shoulder+5)+' L'+(Rel-1.2)+' '+elbow,'Đặt bóng phía đối diện.');
 shade('Bóng chân trái','M'+(la+.6)+' '+(ankle-5)+' L'+(la+.6)+' '+(ankle-.5),'Một vệt nhỏ tại cổ chân.');
 // Paint background-to-foreground. No arbitrary solid blocks cover limbs.
 if(r.gender!=='boar'){
  paint('Màu da mặt',T('M25 39 Q23 60 37 70 L50 76 L63 70 Q77 60 75 39 L75 28 Q50 14 25 28 Z'),skin,'Lót màu da, để phần sáng ở trán.');
  if(r.steps[0])paint('Màu tóc',T(r.steps[0][1]+' Z'),hair,'Phủ nhẹ màu chủ đạo của tóc.');
  for(const e of r.steps.slice(1).filter(s=>/^(Búi|Đuôi|Tóc đuôi)/.test(s[0])))paint('Màu '+e[0].toLowerCase(),T(e[1]+' Z'),hair,'Tô riêng lọn hoặc búi theo màu tóc.');
  for(const [i,x] of [37.5,62.5].entries())paint('Màu tròng '+(i?'phải':'trái'),T('M'+x+' 38 Q'+(x-6.4)+' 38 '+(x-6.4)+' 45 Q'+x+' 52 '+(x+6.4)+' 45 Q'+(x+6.4)+' 38 '+x+' 38 Z'),eyes,'Một lớp màu mắt mỏng.');
 }
 for(const e of faceMarks.filter(m=>m[3]))paint('Màu '+e[0].toLowerCase(),T(e[1]),e[3],e[2]+' Tô nhẹ.');
 paint('Lót màu thân áo',torso,top,'Một lớp màu chính trên thân; bảo vệ viền áo.');
 paint('Lót tay trái',skinArmL,isSailor?'#f3f0e8':top,'Tô màu tay áo trái hoặc găng theo trang phục.');
 paint('Lót tay phải',skinArmR,isSailor?'#f3f0e8':top,'Tô tay áo phải.');
 paint('Bàn tay trái',handL,isSailor?'#f6f2e8':skin,'Tô mỏng từng ngón và lòng tay.');
 paint('Bàn tay phải',handR,isSailor?'#f6f2e8':skin,'Tô mỏng bàn tay bên phải.');
 if(showLeg){paint('Da chân trái',legL,skin,'Một lớp da chân dưới gấu váy hoặc quần short.');paint('Da chân phải',legR,skin,'Tô chân bên kia, giữ hai mắt cá.')}
 for(const [label,d,col,tip] of colors)paint('Màu '+label.toLowerCase(),d,col,tip+' Phủ từng vùng.');
 let shoe=bare?skin:key==='conan'?'#bf464f':isSailor?(key==='moon'?'#bf4251':key==='chibiusa'?'#d675a5':bottom):key==='kid'?'#f1eee8':'#3e4146';
 paint('Màu giày / bàn chân trái',footL,shoe,'Tô màu giày hoặc da nếu chân trần, giữ viền đế.');
 paint('Màu giày / bàn chân phải',footR,shoe,'Tô chiếc giày còn lại.');
 if(r.gender!=='boar'){brush('Ánh sáng mắt trái',T('M35.5 41.5 l.1 0'),'#fff8e8','Một chấm trắng nhỏ ở tròng.');brush('Ánh sáng mắt phải',T('M60.5 41.5 l.1 0'),'#fff8e8','Chấm trắng đối diện.')}
 const bodyId='full-'+r.id;const body={id:bodyId,title:r.name+' · Toàn thân',sub:description,art:null,stages,fullBody:true,character:r};
 BodyLessons[r.id]=body;StrokeBook[bodyId]=body;
}
for(const r of AnimeRoster)fullBody(r);
