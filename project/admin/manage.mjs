import {exportSite} from './export.mjs';
import {backup} from 'node:sqlite';
import {join} from 'node:path';
import {database,provision,dataDir} from './store.mjs';
const action=process.argv[2];
if(!['init','reset','backup','export'].includes(action)){
 console.error('node admin/manage.mjs init | reset | backup | export <folder>');
 process.exit(1);
}
try{
 const db=database(dataDir(),action==='init');
 if(action==='export'){
  if(!process.argv[3])throw Error('Укажите новую папку для выгрузки.');
  console.log('Готовый сайт сохранён в '+exportSite(db,process.argv[3],{direct:process.env.PYX_CONTACT_PHP==='1'}));
 }else if(action==='backup'){
  const dest=join(dataDir(),'backup-'+Date.now()+'.sqlite');
  await backup(db,dest);console.log('Копия сохранена в '+dest);
 }else{
  const password=await provision(db,action==='init');
  console.log('Пароль владельца будет показан один раз. Сохраните его в менеджере паролей.\n'+password);
 }
 db.close();
}catch(e){console.error(e.message);process.exitCode=1}
