/* PYX silent motion masters. Optional rebuild with Node + @napi-rs/canvas, sharp, ffmpeg.
   Run node motion.cjs and node motion.cjs portrait from the project root.
   All shots are composed from the portfolio. No media or fonts fetched at runtime. */
const {createCanvas,loadImage}=require('@napi-rs/canvas');
const fs=require('node:fs'),sharp=require('sharp');
const {spawn}=require('node:child_process'), {once}=require('node:events');
const mobile=process.argv.includes('portrait'), dir='dist/pyx-assets/';
const W=mobile?864:1536,H=mobile?1080:864, F=30;
const canvas=createCanvas(W,H),g=canvas.getContext('2d');
const cache={};
const hot='#ff5b2e',ink='#111414';
const clip=x=>Math.min(1,Math.max(x,0));
const phase=(x,t,d)=>clip((x-t)/d);
const ease=x=>1-Math.pow(1-clip(x),4),smooth=x=>.5-.5*Math.cos(Math.PI*clip(x));
const fill=(color,x=0,y=0,w=W,h=H)=>{g.fillStyle=color;g.fillRect(x,y,w,h)};
const shape=(x,y,w,h,r,c)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=c;g.fill()};
const txt=(s,x,y,px,weight=500,color=ink,align='left')=>{
 g.font=Math.round(weight/100)*100+' '+px+'px Inter, sans-serif';g.textAlign=align;g.fillStyle=color;g.fillText(s,x,y)
};
async function load(){
 for(const n of ['sloi','sloi-campaign','arh','catalog','mario-model','mario-photo','product','xp-mobile','positive-bag','lumo-still','iceflow']){
  const input=fs.readFileSync(dir+n+'.webp');
  cache[n]=n==='arh'?await loadImage(await sharp(input).extract({left:0,top:0,width:1920,height:3476}).png().toBuffer()):await loadImage(input);
 }
 for(const n of ['pyx','positive-icon','mario-wordmark']){
  const svg=fs.readFileSync(dir+n+'.svg','utf8').replaceAll('#E30613','#fff');
  const buf=await sharp(Buffer.from(svg)).resize({width:n==='pyx'?1500:1152}).png().toBuffer();
  cache[n]=await loadImage(buf);
 }
}
function cover(key,z=1,px=.5,py=.5,x=0,y=0,w=W,h=H){
 const a=cache[key],s=Math.max(w/a.width,h/a.height)*z;
 g.drawImage(a,(a.width-w/s)*px,(a.height-h/s)*py,w/s,h/s,x,y,w,h);
}
function centre(key,x,y,w){
 const a=cache[key],h=w*a.height/a.width;g.drawImage(a,x-w/2,y-h/2,w,h);
}
function clipBox(x,y,w,h,fn){
 if(w<=0||h<=0)return;
 g.save();g.beginPath();g.rect(x,y,w,h);g.clip();fn();g.restore();
}
function tag(s){
 const fs=mobile?23:19;
 g.font='600 '+fs+'px Inter, sans-serif';
 const w=g.measureText(s).width+44;
 shape(W-w-32,H-76,w,46,24,'rgba(12,13,14,.77)');
 txt(s,W-w-10,H-53+fs*.35,fs,550,'#fff');
}
function logo(t,end){
 fill(ink);
 const a=cache.pyx,w=W*(mobile?.72:.49),h=w*a.height/a.width;
 const x=(W-w)*.5,y=(H-h)*.5;
 const slice=w/20;
 for(let row=0;row<6;row++)for(let col=0;col<20;col++){
  const i=row*20+col,rand=(i*37%41)/41;
  const step=ease(phase(t,col*.006+rand*.13,.34));
  const dx=x+slice*col,dy=y+slice*row;
  const offset=(1-step)*slice*(row%2?1:-1)*(2.1+3.2*rand);
  if(!step)continue;
  g.save();g.translate(offset,(1-step)*slice*(2.5-5*rand));g.globalAlpha=step;
  clipBox(dx,dy,slice+1,slice+1,()=>{
   if(step<.65)fill(hot,dx,dy,slice,slice);else g.drawImage(a,x,y,w,h);
  });
  g.restore();
 }
 if(t>=.595){fill(ink);g.drawImage(a,x,y,w,h)}
 if(!end&&t>.84){
  const k=smooth(phase(t,.84,.29));
  for(let i=0;i<8;i++){const hh=H/8,sw=W*clip(k*1.35-(i%3)*.14);
    fill('#ff411d',0,i*hh,sw,hh+1)}
 }
}
function positive(t){
 if(t<.52){
  fill('#ff411d');g.save();g.translate(W*.5,H*.5);g.rotate(-.16+.31*ease(t/.51));
  centre('positive-icon',0,0,(mobile?W:H)*(.67+.39*ease(t/.43)));
  g.restore();
 }else{
  const k=phase(t,.52,1.19);
  cover('positive-bag',1.045+.32*(1-ease(k))+.03*k,mobile?.18:.22,.49);
 }
}
function architecture(t){
 const a=cache.arh;
 const p=smooth(phase(t,.38,1.58));
 if(!mobile){
  const y=2160*p;
  g.drawImage(a,0,y,1920,1080,0,0,W,H);
 }else{
  fill('#f9f8f6');
  g.save();g.translate(0,-920*p);
  g.drawImage(a,114,42,110,48,42,34,130,57);
  fill('#282723',752,54,68,4);fill('#282723',752,72,68,4);
  fill('#b4b1ac',0,119,W,2);
  g.drawImage(a,112,330,745,279,39,174,790,296);
  g.drawImage(a,950,391,968,749,42,516,780,604);
  g.drawImage(a,110,2070,608,122,42,1180,620,125);
  g.drawImage(a,120,2412,786,401,42,1355,780,400);
  g.drawImage(a,1020,2412,786,401,42,1775,780,400);
  g.restore();
 }
}
function fashion(t){
 const k=smooth(clip(t/1.82));
 cover(mobile?'mario-photo':'mario-model',1.095-.086*k,mobile?.52:.47,.31);
 const w=W*(mobile?.83:.51),y=H*(mobile?.59:.56);
 fill('rgba(28,16,6,.12)');
 const v=ease(phase(t,.06,.65));
 clipBox(0,y-w*.15,W,w*.3,()=>centre('mario-wordmark',W/2,y+w*(1-v)*.28,w*(1.025-.025*k)));
}
function collection(t){
 const a=cache.catalog;
 const k=smooth(phase(t,.05,1.38));
 fill('#fff');
 if(mobile){
   fill('#fff');
   g.drawImage(a,855,0,327,93,260,32,344,98);
   g.drawImage(a,26+1008*k,536,986,1420,22,165,820,1181);
 }else{
   g.drawImage(a,0,205+780*k,2040,1148,0,0,W,H);
   g.drawImage(a,0,0,2040,100,0,0,W,75.4);
 }
 const w=W*ease(phase(t,1.18,.49));
 clipBox(W-w,0,w,H,()=>{
  const shift=W-w;
  if(mobile){g.drawImage(cache.product,48,170,666,938,shift,0,W,H)}
  else cover('product',1,.5,.5,shift);
 });
}
function phones(t){
 const v=smooth(phase(t,0,1.72));
 if(!mobile)cover('xp-mobile',1.15-.14*v,.5,.5);
 else cover('xp-mobile',1.04,.295+.48*v,.5);
}
function packaging(t,teaser=false){
 const p=smooth(phase(t,0,1.64));cover('sloi',1+.09*p,mobile?.495:.5,.34+.06*p);
 if(!teaser)tag('SLOI   /   CONCEPT');
}
function lamp(t){
 fill('#f5eee4');
 const photoWidth=mobile?W:Math.round(W*.47);
 const h=mobile?H*.37:H;
 cover('lumo-still',1+.055*smooth(t/4),.48,mobile?.28:.5,0,0,photoWidth,h);
 const x=mobile?44:photoWidth+65, y=mobile?h+16:80,r=W-(mobile?44:65),cw=r-x;
 if(mobile){txt('LUMO',34,72,52,800,'#fff');txt('AI DEMO',W-36,61,24,600,'#fff','right')}
 else {txt('LUMO',x,y+34,48,800);txt('AI DEMO',r,y+25,20,600,ink,'right');fill('#ccbfae',x,y+69,cw,2)}
 const top=mobile?y+24:y+120;
 const msg=(at,my,hh,draw)=>{
  const k=ease(phase(t,at,.34));if(k===0)return;
  g.save();g.globalAlpha=k;g.translate(0,my+42*(1-k));
  draw();g.restore()
 };
 msg(.05,top,82,()=>{
   shape(x,0,454,80,30,'#fff');txt('Куда подбираем свет?',x+25,52,34,500);
 });
 msg(.48,top+107,128,()=>{
   shape(r-420,0,420,129,30,ink);
   txt('Читаю перед сном.',r-392,52,34,500,'#fff');
   txt('Бюджет до 8 000 ₽',r-392,96,34,500,'#fff');
 });
 if(t>.97&&t<1.42){
  shape(x,top+265,130,68,32,'#fff');
  for(let i=0;i<3;i++)shape(x+25+i*32,top+293+6*Math.sin(t*23-i*1.5),14,14,7,hot)
 }
 msg(1.42,top+265,197,()=>{
   shape(x,0,cw,201,32,'#fff');
   g.save();g.beginPath();g.roundRect(x+17,17,142,167,18);g.clip();
   cover('lumo-still',1,.5,.5,x+17,17,142,167);g.restore();
   txt('Beam Mini',x+190,65,41,720);
   txt('Свет на странице книги',x+190,112,31,470);
   txt('7 900 ₽',x+190,163,34,680);
 });
 msg(2.18,top+491,84,()=>{
   const p=smooth(phase(t,3.04,.24));
   shape(x,0,cw,84,42,p>.5?ink:'#ff6727');
   txt(p>.5?'Запрос передан менеджеру':'Уточнить у менеджера',x+cw/2,55,31,570,p>.5?'white':ink,'center')
 });
}
const seq=[[0,logo],[1.125,positive],[2.82,architecture],[5.3,fashion],[7,collection],[8.95,phones],[10.61,packaging],[12.11,t=>cover('iceflow',1.05-.05*t)],[12.94,lamp],[16.77,t=>logo(t,true)]];
function frame(t){
 const [start,shot]=seq.filter(item=>item[0]<=t).at(-1);shot(t-start);
}
async function encode(name,w,h,count,fn,crf){
 fs.mkdirSync('masters',{recursive:true});
 const file='masters/'+name+(mobile?'-portrait':'')+'.mp4';
 const args=['-nostdin','-v','error','-y','-f','rawvideo','-pix_fmt','rgba','-s',W+'x'+H,'-r',''+F,'-i','pipe:0','-an','-vf','scale='+w+':'+h+':flags=lanczos:out_color_matrix=bt709,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-preset','veryfast','-threads','4','-g','60','-crf',''+crf,'-movflags','+faststart',file];
 const ff=spawn('ffmpeg',args,{stdio:['pipe','inherit','inherit']});
 const end=once(ff,'close');
 for(let i=0;i<count;i++){
  fn(i/F);
  if(!ff.stdin.write(Buffer.from(canvas.data())))await once(ff.stdin,'drain');
 }
 ff.stdin.end();
 if((await end)[0]!==0)throw new Error('Film encode failed');
 console.log(file,fs.statSync(file).size);
}
// Start the loop on the SLOI cover, then cut from ICEFLOW back to the PYX intro.
// Leave the simulated chat and closing logo in the long version on the About page.
async function loopFromMaster(){
 const suffix=mobile?'-portrait.mp4':'.mp4';
 const file=dir+'reel-preview'+suffix;
 const firstFrame=fn=>Math.ceil(seq.find(([,shot])=>shot===fn)[0]*F);
 const start=firstFrame(packaging),end=firstFrame(lamp);
 const filter='[0:v]split=2[a][b];[a]trim=start_frame='+start+':end_frame='+end+
   ',setpts=PTS-STARTPTS[cover];[b]trim=end_frame='+start+
   ',setpts=PTS-STARTPTS[work];[cover][work]concat=n=2:v=1:a=0,'+
   'scale='+(mobile?'720:900':'1440:810')+':flags=lanczos,format=yuv420p[v]';
 const ff=spawn('ffmpeg',['-nostdin','-v','error','-y','-threads','2','-i','masters/pyx-film'+suffix,
  '-filter_complex_threads','2','-filter_complex',filter,'-map','[v]','-an','-c:v','libx264','-preset','slow','-threads','4',
  '-crf','24','-g','90','-movflags','+faststart',file],{stdio:'inherit'});
 if((await once(ff,'close'))[0]!==0)throw new Error('Loop encode failed');
 console.log(file,fs.statSync(file).size);
}
// Preserve all 540 frames in the smaller About page renditions.
async function studioFromMaster(){
 const name='pyx-film'+(mobile?'-portrait':'')+'.mp4';
 const file=dir+name;
 const ff=spawn('ffmpeg',['-nostdin','-v','error','-y','-threads','2','-i','masters/'+name,
   '-map','0:v:0','-an','-vf','scale='+(mobile?'640:800':'1024:576')+':flags=lanczos,format=yuv420p',
   '-c:v','libx264','-preset','slow','-threads','4','-crf','22','-profile:v','main','-level:v','3.1',
   '-refs','2','-bf','2','-g','60','-movflags','+faststart',file],{stdio:'inherit'});
 if((await once(ff,'close'))[0]!==0)throw new Error('Studio encode failed');
 console.log(file,fs.statSync(file).size);
}
(async()=>{
 if(process.argv.includes('--studio-only'))return studioFromMaster();
 if(!process.argv.includes('--reel-only')){
  await load();
  await encode('pyx-film',W,H,540,frame,18);
  await studioFromMaster();
 }
 await loopFromMaster();
})().catch(err=>{console.error(err);process.exitCode=1});
