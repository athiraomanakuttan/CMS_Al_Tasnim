const assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
(async()=>{
const {validImageReference,uploadImage}=await import('../apps/api/dist/utils/cloudinary.js');
Object.assign(process.env,{CLOUDINARY_CLOUD_NAME:'testcloud',CLOUDINARY_API_KEY:'fake-key',CLOUDINARY_API_SECRET:'fake-secret'});
const url='https://res.cloudinary.com/testcloud/image/upload/v123/al-tasnim/123abc.jpg';
assert(validImageReference(url));assert(validImageReference('/uploads/abc-123.png'));assert(!validImageReference(url.replace('testcloud','other')));assert(!validImageReference(url.replace('https:','http:')));assert(!validImageReference(url+'?x=1'));assert(!validImageReference(url.replace('/v123/','/q_auto/v123/')));
global.fetch=async (endpoint,opts)=>{assert.equal(endpoint,'https://api.cloudinary.com/v1_1/testcloud/image/upload');const f=opts.body;assert.equal(f.get('transformation'),null);assert.equal(f.get('overwrite'),'false');const signed=`overwrite=false&public_id=${f.get('public_id')}&timestamp=${f.get('timestamp')}fake-secret`;assert.equal(f.get('signature'),createHash('sha256').update(signed).digest('hex'));assert.deepEqual(Buffer.from(await f.get('file').arrayBuffer()),Buffer.from([1,2,3]));return new Response(JSON.stringify({secure_url:url}));};
assert.equal(await uploadImage(Buffer.from([1,2,3]),'jpg'),url);console.log('Cloudinary reference and mocked upload checks passed');
})().catch(e=>{console.error(e);process.exitCode=1});
