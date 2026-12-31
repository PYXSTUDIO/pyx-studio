// Optional export after changing the master SVG. The generated PNGs ship in dist.
const sharp=require('sharp');
const fs=require('node:fs');
const dir='dist/pyx-assets/';
const source=fs.readFileSync(dir+'pyx.svg','utf8');
async function render(filename,w,h,width,foreground,background){
 const svg=source.replace('fill="white"','fill="'+foreground+'"').replace('<svg ','<svg width="'+width+'" height="'+Math.round(width*42.95/143.525)+'" ');
 const mark=await sharp(Buffer.from(svg)).png().toBuffer();
 await sharp({create:{width:w,height:h,channels:3,background}}).composite([{input:mark,gravity:'center'}]).png({compressionLevel:9}).toFile(dir+filename);
}
(async()=>{
 await render('pyx-social.png',1200,630,954,'#111414','#ff5b2e');
 await render('pyx-logo.png',512,512,436,'#fff','#111414');
 await sharp(dir+'favicon.svg').resize(180,180).png().toFile(dir+'touch-icon.png');
})();
