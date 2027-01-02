import {mkdirSync,writeFileSync,copyFileSync,existsSync} from 'node:fs';
import {dirname,join,resolve,sep} from 'node:path';
import {root,check} from './content.mjs';
import {publicFiles} from './public-files.mjs';
import {makeStore} from './store.mjs';
import {staticAliases} from '../migration.mjs';
import {legacy,primary} from '../seo.mjs';

// Always export a new directory. Neither the database nor any drafts are public assets.
export function exportSite(db,directory,{direct=false}={}){
 const dest=resolve(directory);
 check(!existsSync(dest)&&!dest.startsWith(root+sep),'Укажите новую папку вне dist.');
 const {site,file}=makeStore(db,{direct});
 mkdirSync(dest,{recursive:true});
 const save=(name,data)=>{
  if(data===null)return;
  const path=join(dest,name);
  mkdirSync(dirname(path),{recursive:true});
  if(data===undefined)copyFileSync(join(root,name),path);
  else writeFileSync(path,data);
 };
 for(const key of publicFiles()){
  if(!site.pages.has(key)&&!staticAliases.has(key))save(key);
 }
 save('_headers');
 for(const [key,value] of site.pages)save(key,value);
 for(const key of site.assets)save('pyx-assets/'+key,file(key));
 for(const [key,route] of staticAliases){
  const target=site.pages.get(route+'/index.html');
  if(target!==null)save(key,target?legacy(target,route,primary):undefined);
 }
 return dest;
}
