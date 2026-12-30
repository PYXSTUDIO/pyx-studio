// Rebuild display sizes from the local portfolio. Originals are kept for zoom and export.
// Run before render.mjs only when the artwork changes. Requires sharp.
const fs=require('node:fs'),path=require('node:path'),sharp=require('sharp');
const assets=path.join(__dirname,'dist','pyx-assets');
const output=path.join(assets,'responsive');
async function build(){
 fs.mkdirSync(output,{recursive:true});
 // Split the 12,722 px master using the original CSS viewports.
 // The cover retains overscan for different tile widths and the site backdrop.
 for(const [id,[left,top,width,height]] of Object.entries(require('./artwork.json'))){
   await sharp(path.join(assets,'arh-be.webp')).extract({left,top,width,height})
     .webp({quality:90}).toFile(path.join(assets,id+'.webp'));
 }
 await sharp(path.join(assets,'sloi.webp')).resize(1280).webp({quality:76}).toFile(path.join(assets,'reel-cover.webp'));
 const sources=fs.readdirSync(assets).filter(name=>/\.(webp|avif)$/.test(name));
 for(const name of sources){
   const src=path.join(assets,name),dest=path.join(output,path.parse(name).name+'.webp');
   const {width,height}=await sharp(src).metadata();
   const bytes=fs.statSync(src).size;
   if(!['arh-studio.webp','mario-photo.webp'].includes(name)&&width>=1024&&height<=width*2&&bytes>80000){
     const preview=await sharp(src).resize(828).webp({quality:80}).toBuffer();
     if(preview.length<bytes*.8){fs.writeFileSync(dest,preview);continue}
   }
   fs.rmSync(dest,{force:true});
 }
}
build().catch(error=>{console.error(error);process.exitCode=1});
