// Both HTML builds use the same content policy. Only the local preview needs file URLs.
const {createHash}=require('node:crypto');
const hash=text=>"'sha256-"+createHash('sha256').update(text).digest('base64')+"'";
const arrival=`
try{
 const key='pyx-arrival', local=location.protocol==='file:';
 const next=local?null:JSON.parse(sessionStorage.getItem(key));
 if(!local)sessionStorage.removeItem(key);
 if((local || (next && next.url===location.pathname+location.search && Date.now()-next.time<12000)) && !matchMedia('(prefers-reduced-motion: reduce)').matches)
  document.documentElement.dataset.travel='in';
}catch{}
`;
const briefFallback='#brief{display:none}';
const labFallback='.lab{display:none}';
function contentPolicy(offline){
 const local=offline?"'self' file:":"'self'";
 return [
   "default-src 'none'",
   "base-uri 'none'",
   "object-src 'none'",
   "frame-src 'none'",
   "form-action 'none'",
   "script-src "+local+" "+hash(arrival),
   "script-src-attr 'none'",
   "style-src "+local+" 'unsafe-inline'",
   "style-src-elem "+local+" "+hash(labFallback)+" "+hash(briefFallback),
   "img-src "+local+" data: blob:",
   "font-src "+local+" data:",
   "media-src "+local,
   offline?"connect-src 'none'":"connect-src 'self'"
 ].join('; ');
}
function meta(offline=false){
 return '<meta http-equiv="Content-Security-Policy" content="'+contentPolicy(offline)+'">\n'+
   '<meta name="referrer" content="no-referrer">';
}
const headers=[
 '/*',
 '  Content-Security-Policy: '+contentPolicy(false)+"; frame-ancestors 'self' https://chatgpt.com https://*.chatgpt.com",
 '  X-Content-Type-Options: nosniff',
 '  Referrer-Policy: no-referrer',
 '  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()',
 ''
].join('\n');
module.exports={arrival,labFallback,briefFallback,meta,headers};
