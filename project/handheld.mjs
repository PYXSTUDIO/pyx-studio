// Mobile illustrations reuse the studio's imagery. Only small viewports load them.
const formats={
  assistants:'lumo',chatbots:'conversation',integrations:'pulp',workflows:'pulpLog','business-ai':'lumoDesk',
  property:'villa',developer:'city',store:'fashion',landing:'terrace',corporate:'desk',
  logo:'bag',identity:'iceflow',brandbook:'sign',audit:'range',prototype:'phones',
  'design-system':'screens',product:'coffee',label:'label',range:'posters'
};
const directions={automation:"lumo",websites:'screens',style_logo:'iceflow',ux_ui:'range',packages:'coffee',
  projects:'desk',services:'posters',faq:'table',general:'table'};
const process={
  automation:["pulp","lumoDesk","pulpLog"],
  about:['table','posters','desk'],websites:['table','screens','desk'],
  style_logo:['table','iceflow','sign'],ux_ui:['range','product','phones'],
  packages:['table','posters','label']
};
const editorial=['table','screens','sign','fashion','search'];
const artwork=key=>`<span class="phone-only mobile-art art-${key}" aria-hidden="true"></span>`;
export const topicArt=slug=>artwork(formats[slug]);
export const articleArt=i=>artwork(editorial[i]);
export const questionArt=k=>artwork(directions[k]);
export function routeArt(path){
 const [category,slug]=path.split('/').filter(Boolean);
 return artwork(formats[slug]||directions[category]||'desk');
}
export function studioSteps(key,entries){
 return `<div class="step-list" data-rail="process">${entries.map(([h,c],i)=>`<div>${artwork(process[key][i])}<h3>${h}</h3><p>${c}</p></div>`).join('')}</div>`;
}
