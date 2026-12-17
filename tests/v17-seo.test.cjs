// Runs source-level API handlers using in-memory mocks, not a live database.
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const ts=require('typescript');
const routes=()=>({get(p,f){this['GET '+p]=f;},put(p,f){this['PUT '+p]=f;},use(){},post(p,...f){this['POST '+p]=f.at(-1);}});
const db={HomeSection:[{key:'banners',content:{items:[{title:'Existing',image:'/uploads/abc.jpg',link1:{name:'One',url:'/one'},link2:{name:'Two',url:'/two'}}]}}],ServiceSection:[],AboutUsSection:[],ProjectsSection:[],CapabilitiesSection:[],SeoPage:[]};
class Schema{index(){}} Schema.Types={Mixed:Symbol()};
const mongoose={Schema,model(name){const rows=db[name];const matches=(r,q)=>Object.entries(q).every(([k,v])=>typeof v==='object'?v.$in.includes(r[k]):r[k]===v);return {find(q){return {lean:async()=>rows.filter(r=>matches(r,q))};},findOne(q){return {lean:async()=>rows.find(r=>matches(r,q))};},async findOneAndUpdate(q,{$set}){let row=rows.find(r=>matches(r,q));if(!row){row={...q};rows.push(row);}Object.assign(row,$set);return row;}};}};
const cache={};function load(file){file=path.resolve(file);if(cache[file])return cache[file].exports;const mod={exports:{}};cache[file]=mod;const src=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}}).outputText;const req=id=>id==='express'?{Router:routes,raw:()=>()=>{}}:id==='mongoose'?mongoose:id.startsWith('.')?load(path.resolve(path.dirname(file),id.replace(/\.js$/,'.ts'))):require(id);vm.runInThisContext('(function(require,module,exports){'+src+'\n})',{filename:file})(req,mod,mod.exports);return mod.exports;}
async function call(router,route,params={},body={}){const res={code:200,status(n){this.code=n;return this;},json(v){this.body=v;}};await router[route]({params,body,query:{}},res);return res;}
(async()=>{
 const root=path.join(__dirname,'../apps/api/src');
 const {seoAdmin,seoPublic}=load(root+'/modules/seo/seo.routes.ts');
 const {seoPaths}=load(root+'/docs/seo.ts');
 let r=await call(seoAdmin,'GET /');assert.equal(r.body.data.length,10);assert.equal(new Set(r.body.data.map(p=>p.slug)).size,10);assert.ok(r.body.data.every(p=>!p.configured));
 r=await call(seoPublic,'GET /:slug',{slug:'home'});assert.deepEqual(r.body.data,{slug:'home',title:'',keywords:[],description:'',otherMetaTags:[]});
 const input={title:' Home ',keywords:[' mining ','mining','quarrying'],description:'Company description',otherMetaTags:[{type:'property',key:'og:title',content:'Home'},{type:'name',key:'robots',content:'index,follow'}]};
 r=await call(seoAdmin,'PUT /:slug',{slug:'home'},input);assert.equal(r.code,200);assert.equal(r.body.data.seo.title,'Home');assert.deepEqual(r.body.data.seo.keywords,['mining','quarrying']);
 r=await call(seoPublic,'GET /:slug',{slug:'home'});assert.equal(r.body.data.otherMetaTags.length,2);assert.equal(r.body.data.title,'Home');
 r=await call(seoAdmin,'GET /:slug',{slug:'home'});assert.equal(r.body.data.seo.description,'Company description');
 r=await call(seoPublic,'GET /:slug',{slug:'service-4'});assert.equal(r.body.data.title,'');
 r=await call(seoAdmin,'GET /');assert.equal(r.body.data.filter(p=>p.configured).length,1);
 for(const tag of [{type:'http-equiv',key:'refresh',content:'0;url=https://example.com'},{type:'name',key:'refresh',content:'0'},{type:'name',key:'author',content:'<script>alert(1)</script>'},{type:'name',key:'description',content:'duplicate'},{type:'property',key:'bad key',content:'x'}]){r=await call(seoAdmin,'PUT /:slug',{slug:'home'},{...input,otherMetaTags:[tag]});assert.equal(r.code,400);}
 r=await call(seoAdmin,'PUT /:slug',{slug:'home'},{...input,keywords:'invalid'});assert.equal(r.code,400);
 r=await call(seoAdmin,'PUT /:slug',{slug:'home'},{...input,otherMetaTags:[input.otherMetaTags[0],input.otherMetaTags[0]]});assert.equal(r.code,400);
 r=await call(seoPublic,'GET /:slug',{slug:'unknown'});assert.equal(r.code,404);
 r=await call(seoAdmin,'PUT /:slug',{slug:'unknown'},input);assert.equal(r.code,404);
 assert.equal(seoPaths['/seo/{slug}'].get.parameters[0].schema.enum.length,10);
 console.log('V17 mocked SEO routes, validation and documentation tests passed');
})().catch(e=>{console.error(e);process.exitCode=1;});
