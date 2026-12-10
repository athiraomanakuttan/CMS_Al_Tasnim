import { createHash, randomUUID } from 'node:crypto';
export function validImageReference(value:string):boolean {
  if (/^\/uploads\/[a-f0-9-]+\.(png|jpg|webp|gif)$/.test(value)) return true;
  try { const u=new URL(value); const cloud=process.env.CLOUDINARY_CLOUD_NAME; return !!cloud && u.origin==='https://res.cloudinary.com' && !u.username && !u.password && !u.search && !u.hash && u.pathname.startsWith(`/${cloud}/image/upload/`) && /^\/v\d+\/al-tasnim\/[a-f0-9-]+\.(png|jpg|webp|gif)$/.test(u.pathname.slice(`/${cloud}/image/upload`.length)); } catch {return false;}
}
export function cloudConfig(){const cloud=process.env.CLOUDINARY_CLOUD_NAME,key=process.env.CLOUDINARY_API_KEY,secret=process.env.CLOUDINARY_API_SECRET;if(!cloud||!key||!secret||!/^[\w-]+$/.test(cloud))throw Error('Configure Cloudinary credentials');return {cloud,key,secret};}
export async function uploadImage(bytes:Buffer,ext:string):Promise<string>{
  const {cloud,key,secret}=cloudConfig();
  const params={overwrite:'false',public_id:'al-tasnim/'+randomUUID(),timestamp:String(Math.floor(Date.now()/1000))};
  const signature=createHash('sha256').update(Object.entries(params).sort(([a],[b])=>a.localeCompare(b)).map(([k,v])=>`${k}=${v}`).join('&')+secret).digest('hex');
  const form=new FormData(); for(const [k,v] of Object.entries(params))form.append(k,v);form.append('api_key',key);form.append('signature',signature);form.append('file',new Blob([new Uint8Array(bytes)],{type:ext==='jpg'?'image/jpeg':`image/${ext}`}),`image.${ext}`);
  const response=await fetch(`https://api.cloudinary.com/v1_1/${cloud}/image/upload`,{method:'POST',body:form,signal:AbortSignal.timeout(60000)});
  if(!response.ok)throw Error(`Cloudinary upload failed (${response.status})`);
  const result=await response.json() as {secure_url?:string};if(!result.secure_url||!validImageReference(result.secure_url))throw Error('Unexpected Cloudinary image URL');return result.secure_url;
}
