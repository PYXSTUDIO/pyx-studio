// Run from project/ after render.mjs. The output is the complete gh-pages branch.
import { readFileSync, writeFileSync, mkdirSync, globSync, copyFileSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import assert from 'node:assert/strict';

const dest = resolve('..', 'pages-build');
const origin = 'https://pyxstudio.github.io/pyx-studio/';
mkdirSync(dest, {recursive:true});
const files = globSync('**/*', {cwd:'dist'}).filter(f => f !== '_headers' && statSync(join('dist',f)).isFile());
const targets = new Set(files);
let checked = 0;
for (const name of files) {
  const path = join(dest,name);
  mkdirSync(dirname(path), {recursive:true});
  if (!name.endsWith('.html')) {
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
  const page = readFileSync(join('dist',name),'utf8')
    .replace(/\b(href|src|poster|data-zoom|data-wide|data-portrait)="(\/[^"]*)"/g,
      (_,attr,value)=>attr+'="'+link(value)+'"')
    .replace(/\bsrcset="([^"]+)"/g,(_,list)=>'srcset="'+list.replace(/\/pyx-assets\/[^,\s]+/g,link)+'"')
    .replace(/(<link rel="(?:canonical|alternate)"[^>]*?href="|<meta property="og:image" content=")https:\/\/pyxstudio\.ru\//g, '$1'+origin);
  writeFileSync(path,page);
}
writeFileSync(join(dest,'.nojekyll'),'');
console.log(files.length+' files plus .nojekyll, '+checked+' references verified under '+origin);
