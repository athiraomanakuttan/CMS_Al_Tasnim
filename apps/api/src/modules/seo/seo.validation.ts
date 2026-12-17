export const seoPages=[{slug:'home',name:'Home',path:'/home'},{slug:'about-us',name:'About Us',path:'/about-us'},...[1,2,3,4].map(n=>({slug:`services/service-${n}`,name:`Services ${n}`,path:`/services/service-${n}`})),{slug:'capabilities',name:'Capabilities',path:'/capabilities'},{slug:'projects',name:'Projects',path:'/projects'},{slug:'news',name:'News',path:'/news'},{slug:'contact',name:'Contact Us',path:'/contact'}].map(p=>({...p,slug:p.slug.replace('services/','')}));
export type MetaTag={type:'name'|'property';key:string;content:string};
export type SeoContent={title:string;keywords:string[];description:string;otherMetaTags:MetaTag[]};
export const emptySeo=():SeoContent=>({title:'',keywords:[],description:'',otherMetaTags:[]});
function text(x:unknown,max:number,field:string){if(typeof x!=='string'||x.length>max)throw Error(`${field} must be text (maximum ${max} characters)`);return x.trim();}
export function validateSeo(input:unknown):SeoContent{
 if(!input||typeof input!=='object'||Array.isArray(input))throw Error('Expected SEO object');
 const v=input as Record<string,unknown>;
 const title=text(v.title,200,'Title'),description=text(v.description,2000,'Description');
 if(!Array.isArray(v.keywords)||v.keywords.length>100)throw Error('Keywords must be an array (maximum 100)');
 const keywords=[...new Set(v.keywords.map(x=>text(x,120,'Keyword')).filter(Boolean))];
 if(!Array.isArray(v.otherMetaTags)||v.otherMetaTags.length>50)throw Error('Other meta tags must be an array (maximum 50)');
 const seen=new Set<string>();
 const otherMetaTags=v.otherMetaTags.map((item):MetaTag=>{
  if(!item||typeof item!=='object'||Array.isArray(item))throw Error('Invalid meta tag');
  const t=item as Record<string,unknown>;if(t.type!=='name'&&t.type!=='property')throw Error('Meta tag type must be name or property');
  const key=text(t.key,120,'Meta tag key').toLowerCase(),content=text(t.content,2000,'Meta tag content');
  // Only ordinary metadata identifiers; exclude document directives and duplicate core fields.
  if(!/^[a-z][a-z0-9_.:-]*$/.test(key)||['description','keywords','title','charset','http-equiv','refresh','content-security-policy','viewport','referrer','x-ua-compatible'].includes(key))throw Error('Unsupported or reserved meta tag key');
  if(!content||/[<>]/.test(content))throw Error('Meta tag content must be nonempty plain text, not HTML or scripts');
  const id=t.type+':'+key;if(seen.has(id))throw Error('Duplicate meta tag: '+key);seen.add(id);
  return {type:t.type,key,content};
 });
 return {title,keywords,description,otherMetaTags};
}
