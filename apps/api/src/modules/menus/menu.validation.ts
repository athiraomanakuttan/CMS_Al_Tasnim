import {validImageReference} from '../../utils/cloudinary.js';
export function validateMenu(body: unknown) {
  if (!body || typeof body !== 'object') throw new Error('Invalid menu');
  const b = body as Record<string,unknown>;
  const str = (v:unknown) => typeof v === 'string' ? v.trim() : '';
  const validUrl = (v:string) => /^\/(?!\/)[^\s\\]*$/.test(v) || /^#[\w-]+$/.test(v) || /^https?:\/\/[^\s\\]+$/i.test(v) && (()=>{try{return Boolean(new URL(v).hostname)}catch{return false}})();
  const name=str(b.name), description=str(b.description), url=str(b.url), type=b.type;
  if (!name) throw new Error('Menu name is required');
  if (type !== 'single' && type !== 'submenu') throw new Error('Select a menu type');
  if ((type==='single' || url) && !validUrl(url)) throw new Error('Enter a valid URL');
  const submenus = type==='submenu' && Array.isArray(b.submenus) ? b.submenus.map((c:unknown)=>{const x=(c && typeof c==='object'?c:{}) as Record<string,unknown>;const name=str(x.name),url=str(x.url);if(!name || !validUrl(url)) throw new Error('Every submenu needs a name and valid URL');const description=str(x.description),image=str(x.image);if(x.description!==undefined&&typeof x.description!=='string')throw new Error('Submenu description must be text');if(description.length>20000)throw new Error('Submenu description must be at most 20000 characters');if(x.image!==undefined&&typeof x.image!=='string')throw new Error('Invalid submenu image');if(image&&!validImageReference(image))throw new Error('Submenu requires an uploaded image');return {name,url,description,image};}) : [];
  return {name,description,url,type,submenus};
}
