import {mkdirSync,writeFileSync,copyFileSync,statSync,globSync,existsSync} from 'node:fs';
import {dirname,join,resolve,sep} from 'node:path';
import {root,check} from './content.mjs';
import {makeStore} from './store.mjs';
import {staticAliases} from '../migration.mjs';
import {legacy,primary} from '../seo.mjs';

// Always export a new directory. Neither the database nor any drafts are public assets.
export function exportSite(db,directory){
 const dest=resolve(directory);
 check(!existsSync(dest)&&!dest.startsWith(root+sep),'Укажите новую папку вне dist.');
 const {site,file}=makeStore(db);
 mkdirSync(dest,{recursive:true});
 const save=(name,data)=>{
  if(data===null)return;
  const path=join(dest,name);
  mkdirSync(dirname(path),{recursive:true});
  if(data===undefined)copyFileSync(join(root,name),path);
  else writeFileSync(path,data);
 };
 for(const name of globSync('**/*',{cwd:root})){
  const key=name.split(sep).join('/');
  if(site.pages.has(key)||staticAliases.has(key)||key==='pyx-assets/editor.js'||key.startsWith('pyx-assets/uploads/'))continue;
  if(statSync(join(root,name)).isFile())save(key);
 }
 for(const [key,value] of site.pages)save(key,value);
 for(const key of site.assets)save('pyx-assets/'+key,file(key));
 for(const [key,route] of staticAliases){
  const target=site.pages.get(route+'/index.html');
  if(target!==null)save(key,target?legacy(target,route,primary):undefined);
 }
 return dest;
}
