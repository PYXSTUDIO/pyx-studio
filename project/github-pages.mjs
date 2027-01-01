// Run from project/ after render.mjs. The output is the complete gh-pages branch.
import { readFileSync, writeFileSync, mkdirSync, globSync, copyFileSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import assert from 'node:assert/strict';
import {previewAliases,articleFolders} from './migration.mjs';
import {checkSEO} from './check-seo.mjs';
import {github as origin,indexGithub,localHead,crawlFiles,legacy,errorPage} from './seo.mjs';

const dest = resolve('..', 'pages-build');
mkdirSync(dest, {recursive:true});
const files = globSync('**/*', {cwd:'dist'}).filter(f => !['_headers','robots.txt','sitemap.xml'].includes(f) && statSync(join('dist',f)).isFile());
for(const file of articleFolders.keys()){
  assert(!files.includes(file),'Article alias would replace an existing page: '+file);
  files.push(file);
}
const targets = new Set(files);
let checked = 0;
for (const name of files) {
  const path = join(dest,name);
  mkdirSync(dirname(path), {recursive:true});
  if(name==='404.html'){
    writeFileSync(path,errorPage(origin));
    continue;
  }
  if (!name.endsWith('.html') || ['pyx-assets/skobki/demo.html','pyx-assets/medstandart/demo.html'].includes(name)) {
    copyFileSync(join('dist',name),path);
    continue;
  }
  // Directory-relative links also work on mirrors and keep query strings and anchors intact.
  const link = value => {
    if (!value.startsWith('/') || value.startsWith('//')) return value;
    const url = new URL(value,origin);
    const file = decodeURIComponent(url.pathname.slice(1));
    const directory = url.pathname.endsWith('/');
    assert(targets.has(directory ? file+'index.html' : file),name+' missing '+value);
    const local = relative(dirname(name),file || '.').replaceAll('\\','/') || '.';
    const result = local + (directory ? '/' : '') + url.search + url.hash;
    assert.equal(new URL(result,new URL(name,origin)).href, origin+value.slice(1));
    checked++;
    return result;
  };
  const old=previewAliases.get(name);
  const route=old?old.replace(/^en\//,''):name.replace(/^en\//,'').replace(/\/?index\.html$/,'');
  const raw=readFileSync(join('dist',old?old+'/index.html':name),'utf8');
  const translated=localHead(raw,route,name.startsWith('en/')?'en':'ru',origin,indexGithub);
  const page = (old?legacy(translated,old,origin):translated)
    .replace(/\b(href|src|poster|data-zoom|data-wide|data-portrait)="(\/[^"]*)"/g,
      (_,attr,value)=>attr+'="'+link(value)+'"')
    .replace(/\bsrcset="([^"]+)"/g,(_,list)=>'srcset="'+list.replace(/\/pyx-assets\/[^,\s]+/g,link)+'"');
  writeFileSync(path,page);
}
if(indexGithub)crawlFiles(dest,origin);
writeFileSync(join(dest,'.nojekyll'),'');
console.log(files.length+' files plus .nojekyll, '+checked+' references verified under '+origin);
checkSEO(dest,origin,indexGithub);
