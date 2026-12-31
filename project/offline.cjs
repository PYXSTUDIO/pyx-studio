// From project/, run node offline.cjs after node render.mjs to update the file preview.
const fs=require('node:fs'),path=require('node:path');
const {meta}=require('./policy.cjs');
const publicDir=path.resolve(__dirname,'dist');
const parent=path.resolve(__dirname,'..');
const offlineDir=path.join(parent,'preview');
const relative=(p,ref)=>path.relative(path.dirname(p),ref).split(path.sep).join('/');
const pageFor=rel=>rel==='index.html'?path.join(parent,'index.html'):path.join(offlineDir,rel);
const fontCss=path.join(offlineDir,'fonts.css');
fs.mkdirSync(offlineDir,{recursive:true});
const fonts=['latin','cyrillic'].map(kind=>{
 const body=fs.readFileSync(path.join(publicDir,'pyx-assets','montserrat-'+kind+'-wght-normal.woff2')).toString('base64');
 return '@font-face{font-family:Montserrat;font-weight:100 900;font-display:swap;src:url(data:font/woff2;base64,'+body+') format("woff2");'+(kind==='cyrillic'?'unicode-range:U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116':'')+'}';
});
fs.writeFileSync(fontCss,fonts.join('\n'));
for(const rel of fs.globSync('**/*.html',{cwd:publicDir})){
 if(rel==='404.html'||['pyx-assets/skobki/demo.html','pyx-assets/medstandart/demo.html'].includes(rel))continue;
 const out=pageFor(rel);
 const html=fs.readFileSync(path.join(publicDir,rel),'utf8')
   .replace(meta(),meta(true))
  .replace(/<meta http-equiv="refresh"[^>]*>\n/,'')
  .replace(/<meta name="robots"[^>]*>/,'<meta name="robots" content="noindex,follow">')
  .replace(/<link rel="preload"[^>]+as="font"[^>]*>\n/g,'')
  .replace(/\bsrcset="([^"]+)"/g,(_,list)=>'srcset="'+list.replace(/\/pyx-assets\/[^,\s]+/g,src=>relative(out,path.join(publicDir,src.slice(1))))+'"')
  .replace(/\b(href|src|poster|data-zoom|data-portrait|data-wide)="\/([^"]*)"/g,(match,attr,raw)=>{
    const [,sub,rest]=raw.match(/^([^?#]*)([\s\S]*)$/);
    const file=sub.startsWith('pyx-assets/')?path.join(publicDir,sub):pageFor(sub===''||sub.endsWith('/')?sub+'index.html':sub);
    return attr+'="'+relative(out,file)+rest+'"'
  }).replace('</head>', '<link rel="stylesheet" href="'+relative(out,fontCss)+'">\n</head>');
 fs.mkdirSync(path.dirname(out),{recursive:true});fs.writeFileSync(out,html);
}
