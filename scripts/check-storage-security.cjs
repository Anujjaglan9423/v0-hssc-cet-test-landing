const assert=require('node:assert/strict')
const fs=require('node:fs')
const vm=require('node:vm')
const ts=require('typescript')
const sharp=require('sharp')
const {NextResponse}=require('next/server')
const s3=require('@aws-sdk/client-s3')
const {getSignedUrl}=require('@aws-sdk/s3-request-presigner')
const {randomUUID}=require('node:crypto')
const z=require('zod')
function load(file,deps={}) {
  const code=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}}).outputText
  const module={exports:{}}
  vm.runInNewContext(code,{module,exports:module.exports,require:name=>{
    if(Object.hasOwn(deps,name))return deps[name]
    throw Error('Unexpected dependency: '+name)
  }, Buffer,File,FormData,URL,console,crypto:{randomUUID},Date,Set,process:{env:{CF_R2_ACCOUNT_ID:"fixture",CF_R2_ACCESS_KEY_ID:"fixture",CF_R2_SECRET_ACCESS_KEY:"fixture-secret",CF_R2_BUCKET_NAME:"fixture-bucket"}}})
  return module.exports
}
const image=load('lib/upload-image.ts',{'server-only':{},sharp})
const paths=load('lib/community-image.ts',{'server-only':{}})
const userId='00000000-0000-4000-8000-000000000001'
let user=null,puts=[],inserted=[],linked=false,blobReads=0
const host='https://fixture.public.blob.vercel-storage.com/'
const mockBlob={
  async put(key,bytes,opts){puts.push({key,bytes,opts});return {pathname:key,url:host+key}},
  async head(key){blobReads++;return {pathname:key,url:host+key,size:100,contentType:'image/png'}},
  async get(){blobReads++;return {statusCode:200,stream:new ReadableStream({start(c){c.enqueue(new Uint8Array([1]));c.close()}}),blob:{contentType:'image/png',etag:'fixture'}}}
}
const db={from(){return {select(){return this},eq(){return this},limit(){return Promise.resolve({data:linked?[{id:'fixture'}]:[]})},insert(value){inserted.push(value);return this},single(){return Promise.resolve({data:{id:'fixture'},error:null})}}}}
const deps={'@vercel/blob':mockBlob,'next/server':{NextResponse},'@/lib/auth':{getCurrentUser:async()=>user},'@/lib/upload-image':image,'@/lib/community-image':paths,'@/lib/supabase/server':{createAdminClient:()=>db}}
const question=load('app/api/upload-question-image/route.ts',deps)
const community=load('app/api/community/upload/route.ts',deps)
const post=load('app/api/community/route.ts',deps)
const file=load('app/api/community/file/route.ts',deps)
const r2Config=load('lib/r2-storage.ts',{'server-only':{},'@aws-sdk/client-s3':s3})
const r2=load('app/api/previous-year-papers/upload-url/route.ts',{'@aws-sdk/client-s3':s3,'@aws-sdk/s3-request-presigner':{getSignedUrl},'next/server':{NextResponse},zod:z,'@/lib/auth':deps['@/lib/auth'],'@/lib/r2-storage':r2Config})
const req=f=>({formData:async()=>{const form=new FormData();form.append('file',f);return form}})
const json=body=>({json:async()=>body})
const check=async(fn,status)=>assert.equal((await fn()).status,status)
async function main(){
  const png=await sharp({create:{width:20,height:20,channels:3,background:'white'}}).png().toBuffer()
  const valid=new File([png],'photo.png',{type:'image/png'})
  await check(()=>question.POST(req(valid)),401)
  await check(()=>community.POST(req(valid)),401)
  assert.equal(puts.length,0)
  user={id:userId,role:'student'}
  await check(()=>question.POST(req(valid)),401)
  await check(()=>community.POST(req(new File(['<svg/>'],'x.svg',{type:'image/svg+xml'}))),400)
  await check(()=>community.POST(req(new File(['not an image'],'x.png',{type:'image/png'}))),400)
  await check(()=>community.POST(req(new File([png.subarray(0,25)],'x.png',{type:'image/png'}))),400)
  await check(()=>community.POST(req(new File([],'x.png',{type:'image/png'}))),413)
  await check(()=>community.POST(req(new File([Buffer.alloc(4*1024*1024+1)],'x.png',{type:'image/png'}))),413)
  await check(()=>community.POST(req(valid)),200)
  const key=puts[0].key
  assert.ok(key.startsWith('community/'+userId+'/'))
  assert.equal(puts[0].opts.contentType,'image/png')
  assert.equal((await sharp(puts[0].bytes).metadata()).format,'png')
  await check(()=>post.POST(json({text:'fixture',imagePath:'https://evil.example/.blob.vercel-storage.com/'+key})),400)
  await check(()=>post.POST(json({text:'fixture',imageData:'data:image/svg+xml;base64,aaaa'})),400)
  await check(()=>post.POST(json({text:'fixture',imagePath:host+key.replace(userId,'00000000-0000-4000-8000-000000000002')})),400)
  assert.equal(blobReads,0)
  await check(()=>post.POST(json({text:'fixture',imagePath:host+key})),201)
  assert.equal(inserted[0].image_url,host+key)
  const readReq={url:'http://localhost/api/community/file?pathname='+encodeURIComponent(key)}
  await check(()=>file.GET(readReq),404)
  linked=true
  const read=await file.GET(readReq)
  assert.equal(read.status,200)
  assert.equal(read.headers.get('x-content-type-options'),'nosniff')
  await check(()=>file.GET({url:'http://localhost/api/community/file?pathname=community/../secret'}),403)
  user={id:userId,role:'admin'}
  await check(()=>community.POST(req(valid)),401)
  await check(()=>question.POST(req(valid)),200)
  assert.ok(puts[1].key.startsWith('question-images/'))
  // Real AWS SDK presigner uses dummy credentials only, never sends a request.
  const signed=await r2.POST(json({fileName:'paper.pdf',fileSizeBytes:123}))
  assert.equal(signed.status,200)
  const out=await signed.json(), url=new URL(out.uploadUrl)
  const headers=url.searchParams.get('X-Amz-SignedHeaders').split(';')
  for(const h of ['content-length','content-type','if-none-match'])assert.ok(headers.includes(h),h)
  assert.equal(url.searchParams.get('X-Amz-Expires'),'600')
  assert.ok(!url.searchParams.has('x-amz-checksum-crc32'),'presigned PUT must not impose empty-body checksum')
  await check(()=>r2.POST(json({fileName:'paper.html',fileSizeBytes:123})),400)
  await check(()=>r2.POST(json({fileName:'paper.pdf',fileSizeBytes:51*1024*1024})),400)
  user={id:userId,role:'student'}
  await check(()=>r2.POST(json({fileName:'paper.pdf',fileSizeBytes:123})),401)
  let signature='%PDF-',commands=[],dbError=false
  const fakeClient={send:async command=>{commands.push(command);if(command instanceof s3.HeadObjectCommand)return {ContentType:'application/pdf',ContentLength:123,ETag:'"etag"'}
    if(command instanceof s3.GetObjectCommand)return {ContentLength:5,ContentRange:'bytes 0-4/123',Body:{transformToByteArray:async()=>Buffer.from(signature)}}
    throw Error('Unexpected storage command')}}
  const paperDb={from:()=>({insert:async()=>({error:dbError?{code:'23505'}:null})})}
  const actions=load('lib/actions/previous-year-papers.ts',{'@aws-sdk/client-s3':s3,'@aws-sdk/s3-request-presigner':{getSignedUrl},'next/cache':{revalidatePath(){}},zod:z,'@/lib/auth':deps['@/lib/auth'],'@/lib/r2-storage':{getR2Config:()=>({bucket:'fixture-bucket',client:fakeClient})},'@/lib/supabase/server':{createAdminClient:()=>paperDb}})
  const paper={title:'Fixture',exam_name:'Test',paper_type:'full',exam_year:2026,file_name:'paper.pdf',file_size_bytes:123}
  await assert.rejects(actions.savePreviousYearPaper(paper,out.storageKey),/Unauthorized/)
  user={id:userId,role:'admin'}
  signature='HELLO'
  await assert.rejects(actions.savePreviousYearPaper(paper,out.storageKey),/verified as a PDF/)
  signature='%PDF-'
  assert.equal((await actions.savePreviousYearPaper(paper,out.storageKey)).success,true)
  assert.ok(commands.some(c=>c instanceof s3.GetObjectCommand && c.input.IfMatch==='"etag"' && c.input.Range==='bytes=0-4'))
  dbError=true
  await assert.rejects(actions.savePreviousYearPaper(paper,out.storageKey),/Could not save/)
  assert.equal((await actions.cleanupUnlinkedPreviousYearPaperUploads([out.storageKey])).deferred,true)
  assert.ok(commands.every(c=>!(c instanceof s3.DeleteObjectCommand)))
  console.log('PASS storage security: route role gates, real Sharp raster decode, spoofed/oversize/truncated files, community ownership and linked reads, actual AWS signed headers, PDF magic/ETag, no destructive cleanup on failed save.')
}
main().catch(e=>{console.error(e);process.exitCode=1})
