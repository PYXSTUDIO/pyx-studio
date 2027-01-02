import {readdirSync} from 'node:fs';
import {join,extname} from 'node:path';
import {root} from './content.mjs';

export const types={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',svg:'image/svg+xml',webp:'image/webp',avif:'image/avif',jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',ttf:'font/ttf',woff2:'font/woff2',mp4:'video/mp4',ico:'image/x-icon',xml:'application/xml',txt:'text/plain; charset=utf-8',webm:'video/webm',pdf:'application/pdf'};

// Use the same public files for serving and export. Uploaded photos come only from published content.
export function publicFiles(directory=root){
 const files=new Set();
 function visit(prefix){
  for(const entry of readdirSync(join(directory,prefix),{withFileTypes:true})){
   const key=prefix+entry.name;
   if(entry.name.startsWith('.')||key==='pyx-assets/uploads'||key==='pyx-assets/editor.js')continue;
   if(entry.isDirectory())visit(key+'/');
   if(entry.isFile()&&Object.hasOwn(types,extname(key).slice(1)))files.add(key);
  }
 }
 visit('');
 return files;
}
