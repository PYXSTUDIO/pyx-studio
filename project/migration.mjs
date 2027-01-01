// Source paths are *external requests*, never internal DirectoryIndex rewrites.
// This manifest belongs next to the source files, outside the document root.
import {globSync} from 'node:fs';
import {services} from './content.mjs';
import {retained} from './seo.mjs';

export function redirectList(root){
 const rules=new Map();
 function add(from,to){
  if(!/^\/[a-z0-9._/-]+$/.test(from)||rules.has(from))throw Error('Invalid or duplicate alias: '+from);
  rules.set(from,to);
 }
 for(const file of globSync('**/index.html',{cwd:root}).sort()){
  const target='/'+file.slice(0,-10);
  add('/'+file,target);
  if(target!=='/')add(target.slice(0,-1),target);
 }
 for(const key of Object.keys(services)){
  for(const prefix of ['/','/services/','/pages/services/'])add(prefix+key+'.html','/'+key+'/');
 }
 add('/articles/articles.html','/articles/');
 add('/privacy.html','/privacy/');
 add('/en/privacy.html','/en/privacy/');
 for(const slug of retained)add('/'+slug+'.html','/'+slug);
 return ['from,to,status',...[...rules].sort(([a],[b])=>a<b?-1:1).map(([from,to])=>[from,to,301].join(',')),''].join('\n');
}
