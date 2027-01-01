// Source paths are *external requests*, never internal DirectoryIndex rewrites.
// This manifest belongs next to the source files, outside the document root.
import {globSync} from 'node:fs';
import {articles,services} from './content.mjs';

// These names need real files on static hosts that ignore redirects.csv.
// Paths are relative to the document root. Values name the canonical directories.
export const staticAliases=new Map([
 ['articles.html','articles'],['articles/articles.html','articles'],
 ['privacy.html','privacy'],['en/privacy.html','en/privacy']
]);
for(const key of Object.keys(services)){
 for(const prefix of ['','services/','pages/services/'])staticAliases.set(prefix+key+'.html',key);
}
for(const [,,slug] of articles){
 for(const prefix of ['','articles/'])staticAliases.set(prefix+slug+'.html',slug);
}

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
 for(const [file,target] of staticAliases)add('/'+file,'/'+target+'/');
 for(const [,,slug] of articles){
  for(const end of ['','/','/index.html'])add('/articles/'+slug+end,'/'+slug+'/');
 }
 return ['from,to,status',...[...rules].sort(([a],[b])=>a<b?-1:1).map(([from,to])=>[from,to,301].join(',')),''].join('\n');
}
