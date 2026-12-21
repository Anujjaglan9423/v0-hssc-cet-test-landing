// Actual SDK byte transport against a purpose-built, loopback-only fixture.
// No production credentials, external hosts, or database writes.
const assert=require('node:assert/strict')
const fs=require('node:fs')
const vm=require('node:vm')
const http=require('node:http')
const net=require('node:net')
const crypto=require('node:crypto')
const ts=require('typescript')
const sharp=require('sharp')
const s3=require('@aws-sdk/client-s3')
const {getSignedUrl}=require('@aws-sdk/s3-request-presigner')
const {NextResponse}=require('next/server')
const zod=require('zod')
const realFetch=global.fetch
const env={CET_PASSWORD_RESET_ENABLED:'true',CETTEST_GMAIL_CLIENT_ID:'fixture-client',CETTEST_GMAIL_CLIENT_SECRET:'fixture-secret',CETTEST_GMAIL_REFRESH_TOKEN:'fixture-refresh'}
function load(path,deps,extra={}){
  const code=ts.transpileModule(fs.readFileSync(path,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}}).outputText
  const module={exports:{}}
  vm.runInNewContext(code,{module,exports:module.exports,require:n=>{if(Object.hasOwn(deps,n))return deps[n];throw Error('Unexpected module '+n)},Buffer,File,FormData,URL,URLSearchParams,AbortSignal,console,Date,Set,process:{env},crypto,setTimeout,...extra})
  return module.exports
}
const keyId='fixture-access',secret='fixture-secret',bucket='fixture-bucket'
const hash=x=>crypto.createHash('sha256').update(x).digest('hex')
const hmac=(key,x)=>crypto.createHmac('sha256',key).update(x).digest()
const enc=s=>encodeURIComponent(s).replace(/[!'()*]/g,c=>'%'+c.charCodeAt(0).toString(16).toUpperCase())
function signatureOk(req,url){
  const q=url.searchParams
  const sig=q.get('X-Amz-Signature'),date=q.get('X-Amz-Date'),cred=q.get('X-Amz-Credential'),signed=q.get('X-Amz-SignedHeaders')
  if(!sig||!date||!cred||!signed||!cred.startsWith(keyId+'/'))return false
  const scope=cred.slice(keyId.length+1)
  const parts=scope.split('/')
  if(parts.length!==4||parts[1]!=='auto'||parts[2]!=='s3'||parts[3]!=='aws4_request')return false
  const stamp=Date.parse(date.replace(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})Z$/,'$1-$2-$3T$4:$5:$6Z'))
  const ttl=Number(q.get('X-Amz-Expires'))
  if(!Number.isFinite(stamp)||!Number.isFinite(ttl)||Date.now()>stamp+ttl*1000||Date.now()<stamp-60000)return false
  const pairs=[...q].filter(([k])=>k!=='X-Amz-Signature').map(([k,v])=>[enc(k),enc(v)]).sort((a,b)=>a[0]===b[0]?(a[1]<b[1]?-1:a[1]>b[1]?1:0):(a[0]<b[0]?-1:1))
  const canonicalHeaders=signed.split(';').map(k=>k+':'+(req.headers[k]??'').trim().replace(/\s+/g,' ')+'\n').join('')
  const canonical=[req.method,url.pathname,pairs.map(x=>x.join('=')).join('&'),canonicalHeaders,signed,q.get('X-Amz-Content-Sha256')||'UNSIGNED-PAYLOAD'].join('\n')
  const k=parts.reduce((prev,p)=>hmac(prev,p),Buffer.from('AWS4'+secret))
  return hmac(k,['AWS4-HMAC-SHA256',date,scope,hash(canonical)].join('\n')).toString('hex')===sig
}
const read=async req=>{const chunks=[];for await(const c of req)chunks.push(c);return Buffer.concat(chunks)}
const objects=new Map(),blobs=new Map(),mail=[]
let origin,mailStatus=200
const blobHost='https://fixture.public.blob.vercel-storage.com/'
const response=(res,status,data)=>{res.writeHead(status,{'content-type':'application/json'});res.end(JSON.stringify(data))}
function blobMeta(key,o){return {pathname:key,url:blobHost+key,downloadUrl:blobHost+key+'?download=1',size:o.bytes.length,contentType:o.type,contentDisposition:'inline',cacheControl:'public, max-age=60',uploadedAt:new Date().toISOString(),etag:o.etag}}
const server=http.createServer(async(req,res)=>{
  try{
    const url=new URL(req.url,origin)
    if(url.pathname==='/oauth'){
      assert.equal(req.method,'POST');assert.equal(new URLSearchParams((await read(req)).toString()).get('refresh_token'),'fixture-refresh')
      return response(res,200,{access_token:'fixture-token'})
    }
    if(url.pathname==='/gmail'){
      assert.equal(req.headers.authorization,'Bearer fixture-token')
      const raw=Buffer.from(JSON.parse((await read(req)).toString()).raw,'base64url').toString()
      if(mailStatus===200)mail.push(raw)
      return response(res,mailStatus,{id:'fixture-message'})
    }
    if(url.pathname==='/'&&req.method==='PUT'){
      const pathname=url.searchParams.get('pathname'),bytes=await read(req),type=req.headers['x-content-type']
      assert.equal(req.headers['x-vercel-blob-access'],'public')
      assert.equal(req.headers.authorization,'Bearer vercel_blob_rw_fixture_fixture')
      assert.ok(pathname&&type)
      const o={bytes,type,etag:'"'+hash(bytes)+'"'};blobs.set(pathname,o);return response(res,200,blobMeta(pathname,o))
    }
    if(url.pathname==='/'&&url.searchParams.has('url')){
      const key=url.searchParams.get('url'),o=blobs.get(key)
      assert.equal(req.headers.authorization,'Bearer vercel_blob_rw_fixture_fixture')
      return response(res,o?200:404,o?blobMeta(key,o):{error:{code:'not_found',message:'not found'}})
    }
    if(url.pathname.startsWith('/blob/')){
      const key=url.pathname.slice(6),o=blobs.get(key)
      if(!o)return response(res,404,{})
      assert.equal(req.headers.authorization,'Bearer vercel_blob_rw_fixture_fixture')
      res.writeHead(200,{'content-type':o.type,'content-length':o.bytes.length,etag:o.etag});return res.end(o.bytes)
    }
    if(url.pathname.startsWith('/'+bucket+'/')){
      const key=url.pathname.slice(bucket.length+2),isSigned=url.searchParams.has('X-Amz-Signature')
      if(isSigned?!signatureOk(req,url):!req.headers.authorization?.startsWith('AWS4-HMAC-SHA256 ')){res.writeHead(403);return res.end()}
      const o=objects.get(key)
      if(req.method==='PUT'){
        if(req.headers['if-none-match']!=='*'||o){res.writeHead(412);return res.end()}
        const bytes=await read(req);assert.equal(bytes.length,Number(req.headers['content-length']))
        objects.set(key,{bytes,type:req.headers['content-type'],etag:'"'+hash(bytes)+'"'})
        res.writeHead(200);return res.end()
      }
      if(!o){res.writeHead(404);return res.end()}
      if(req.headers['if-match']&&req.headers['if-match']!==o.etag){res.writeHead(412);return res.end()}
      const headers={'content-type':o.type,'content-length':o.bytes.length,etag:o.etag}
      if(req.method==='HEAD'){res.writeHead(200,headers);return res.end()}
      if(req.method==='GET'&&req.headers.range==='bytes=0-4'){res.writeHead(206,{...headers,'content-length':5,'content-range':'bytes 0-4/'+o.bytes.length});return res.end(o.bytes.subarray(0,5))}
      if(req.method==='GET'){res.writeHead(200,{...headers,'content-disposition':url.searchParams.get('response-content-disposition')||'inline'});return res.end(o.bytes)}
    }
    response(res,404,{})
  }catch(e){console.error('Fixture request failed:',e.message);response(res,500,{})}
})
async function main(){
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  origin='http://127.0.0.1:'+server.address().port
  // Force SDK API operations to the disposable loopback server.
  for(const key of ['BLOB_READ_WRITE_TOKEN','VERCEL_BLOB_API_URL','NEXT_PUBLIC_VERCEL_BLOB_API_URL','VERCEL_OIDC_TOKEN'])delete process.env[key]
  process.env.BLOB_READ_WRITE_TOKEN='vercel_blob_rw_fixture_fixture'
  process.env.VERCEL_BLOB_API_URL=origin
  const blob=require('@vercel/blob')
  const userId='00000000-0000-4000-8000-000000000001'
  let user={id:userId,role:'student'},linked=false,postData,storedPaper
  const image=load('lib/upload-image.ts',{'server-only':{},sharp})
  const paths=load('lib/community-image.ts',{'server-only':{}})
  const db={from(){return {select(){return this},eq(){return this},limit(){return Promise.resolve({data:linked?[{id:'fixture'}]:[]})},insert(v){postData=v;return this},single(){return Promise.resolve({data:{id:'fixture'},error:null})}}}}
  const deps={'@vercel/blob':{...blob,get:(pathname,opts)=>blob.get(origin+'/blob/'+pathname,opts)},'next/server':{NextResponse},'@/lib/auth':{getCurrentUser:async()=>user},'@/lib/upload-image':image,'@/lib/community-image':paths,'@/lib/supabase/server':{createAdminClient:()=>db}}
  const upload=load('app/api/community/upload/route.ts',deps),post=load('app/api/community/route.ts',deps),file=load('app/api/community/file/route.ts',deps),question=load('app/api/upload-question-image/route.ts',deps)
  const png=await sharp({create:{width:12,height:12,channels:3,background:'blue'}}).png().toBuffer()
  const form=()=>{const f=new FormData();f.append('file',new File([png],'fixture.png',{type:'image/png'}));return {formData:async()=>f}}
  const reply=await upload.POST(form());assert.equal(reply.status,200)
  const b=await reply.json(),o=blobs.get(b.pathname)
  assert.ok(o&&o.bytes.length);assert.equal((await sharp(o.bytes).metadata()).format,'png')
  assert.equal((await post.POST({json:async()=>({text:'fixture',imagePath:b.url})})).status,201);assert.equal(postData.image_url,b.url)
  const request={url:origin+'/api/community/file?pathname='+encodeURIComponent(b.pathname)}
  assert.equal((await file.GET(request)).status,404)
  linked=true
  const r=await file.GET(request);assert.equal(r.status,200);assert.deepEqual(Buffer.from(await r.arrayBuffer()),o.bytes)
  user={id:userId,role:'admin'}
  const q=await question.POST(form());assert.equal(q.status,200);assert.ok([...blobs.keys()].some(k=>k.startsWith('question-images/')))
  console.log('PASS Vercel Blob SDK loopback PUT/HEAD/GET, community linked-file byte round trip, admin question image')
  // Use actual S3 client/presigner with independent verification of query signatures.
  const client=new s3.S3Client({endpoint:origin,region:'auto',forcePathStyle:true,requestChecksumCalculation:'WHEN_REQUIRED',credentials:{accessKeyId:keyId,secretAccessKey:secret}})
  const config={getR2Config:()=>({bucket,client})}
  const s3deps={'@aws-sdk/client-s3':s3,'@aws-sdk/s3-request-presigner':{getSignedUrl},'next/server':{NextResponse},zod,'@/lib/auth':deps['@/lib/auth'],'@/lib/r2-storage':config}
  const sign=load('app/api/previous-year-papers/upload-url/route.ts',s3deps)
  const paperDb={from:()=>({insert:async v=>{storedPaper=v;return {error:null}},select(){return this},eq(){return this},maybeSingle:async()=>({data:storedPaper,error:null})}),rpc:async()=>({error:null})}
  const actions=load('lib/actions/previous-year-papers.ts',{...s3deps,'next/cache':{revalidatePath(){}},'@/lib/supabase/server':{createAdminClient:()=>paperDb}})
  const pdf=Buffer.from('%PDF-1.4\n% synthetic fixture bytes only\n%%EOF\n')
  const signed=await sign.POST({json:async()=>({fileName:'fixture.pdf',fileSizeBytes:pdf.length})})
  assert.equal(signed.status,200)
  const {uploadUrl,storageKey}=await signed.json()
  assert.equal(new URL(uploadUrl).origin,origin)
  const put=(url,body=pdf,contentType='application/pdf')=>realFetch(url,{method:'PUT',headers:{'content-type':contentType,'if-none-match':'*'},body})
  assert.equal((await put(uploadUrl,pdf,'text/plain')).status,403)
  assert.equal((await put(uploadUrl,Buffer.concat([pdf,Buffer.from('x')]))).status,403)
  assert.equal((await put(uploadUrl)).status,200)
  assert.equal((await put(uploadUrl)).status,412)
  assert.deepEqual(objects.get(storageKey).bytes,pdf)
  const paper={title:'Fixture',exam_name:'Test',paper_type:'full',exam_year:2026,file_name:'fixture.pdf',file_size_bytes:pdf.length}
  assert.equal((await actions.savePreviousYearPaper(paper,storageKey)).success,true)
  assert.equal(storedPaper.storage_key,storageKey)
  const {url}=await actions.getPreviousYearPaperUrl(crypto.randomUUID(),'attachment')
  assert.equal(new URL(url).origin,origin)
  const tampered=new URL(url);tampered.searchParams.set('response-content-disposition','inline')
  assert.equal((await realFetch(tampered)).status,403)
  const download=await realFetch(url);assert.equal(download.status,200);assert.match(download.headers.get('content-disposition'),/^attachment/)
  assert.deepEqual(Buffer.from(await download.arrayBuffer()),pdf)
  client.destroy()
  console.log('PASS S3 SDK presigned PUT and GET, independent query-signature tamper checks, overwrite rejection, real HEAD/range and PDF byte equality')
  // Actual mail submission code goes through local HTTP OAuth/Gmail endpoints only.
  const localFetch=(url,opts)=>{
    const u=new URL(url)
    if(u.href==='https://oauth2.googleapis.com/token')return realFetch(origin+'/oauth',opts)
    if(u.origin==='https://gmail.googleapis.com'&&u.pathname.endsWith('/messages/send'))return realFetch(origin+'/gmail',opts)
    throw Error('Non-fixture fetch denied')
  }
  const mailer=load('lib/student-communication-mail.ts',{}, {fetch:localFetch})
  const identity=load('lib/auth-identity.ts',{})
  const authCrypto=load('lib/auth-crypto.ts',{'node:crypto':crypto})
  let digest,callback,eligible=true
  const recovery=load('lib/password-reset.ts',{
    '@/lib/supabase/server':{createAdminClient:()=>({rpc:async(n,args)=>{assert.equal(n,'cet_request_password_reset');if(eligible)digest=args.p_token_digest;return {data:eligible,error:null}}})},
    '@/lib/auth-rate-limit':{checkAuthRateLimit:async()=>'allowed'},'@/lib/auth-identity':identity,'@/lib/auth-crypto':authCrypto,
    'next/server':{after:fn=>{callback=fn}},'@/lib/student-communication-mail':mailer
  })
  const recipient='recovery@example.test'
  const good=await recovery.requestPasswordReset(recipient);assert.equal(mail.length,0);await callback()
  assert.equal(mail.length,1)
  const raw=mail[0],code=raw.match(/r1\.[A-Za-z0-9_-]{43}/)?.[0]
  assert.ok(code);assert.equal(authCrypto.passwordResetDigest(code),digest)
  assert.match(raw,/To: recovery@example\.test\r\n/);assert.match(raw,/15 minutes/)
  assert.ok(!good.message.includes(code)&&!raw.includes('reset-password?'))
  eligible=false;callback=null
  assert.deepEqual(await recovery.requestPasswordReset('unknown@example.test'),good);assert.equal(callback,null)
  eligible=true;mailStatus=503
  assert.deepEqual(await recovery.requestPasswordReset(recipient),good);await callback();assert.equal(mail.length,1)
  console.log('PASS actual recovery mail rendering and local HTTP submission, digest matches delivered code, generic ineligible and failed-delivery responses')
  // Real Nodemailer SMTP serialization/transport, with only endpoint and TLS
  // replaced by a local sink; provider Gmail TLS/auth and inbox are not tested.
  const received=[],sockets=new Set()
  const smtp=net.createServer(socket=>{
    sockets.add(socket);socket.on('close',()=>sockets.delete(socket));socket.setEncoding('utf8')
    socket.write('220 fixture ESMTP\r\n')
    let pending='',data=false,lines=[]
    socket.on('data',chunk=>{
      pending+=chunk
      while(pending.includes('\r\n')){
        const i=pending.indexOf('\r\n'),line=pending.slice(0,i);pending=pending.slice(i+2)
        if(data){if(line==='.'){received.push(lines.join('\r\n'));lines=[];data=false;socket.write('250 accepted\r\n')}else lines.push(line.replace(/^\.\./,'.'));continue}
        if(/^EHLO/i.test(line))socket.write('250-fixture\r\n250 AUTH PLAIN\r\n')
        else if(/^AUTH PLAIN /i.test(line))socket.write('235 authenticated\r\n')
        else if(/^MAIL FROM:/i.test(line)||/^RCPT TO:/i.test(line))socket.write('250 OK\r\n')
        else if(line==='DATA'){data=true;socket.write('354 end with dot\r\n')}
        else if(line==='QUIT'){socket.end('221 goodbye\r\n')}
        else socket.write('500 unsupported\r\n')
      }
    })
  })
  await new Promise(resolve=>smtp.listen(0,'127.0.0.1',resolve))
  try{
    delete env.CETTEST_GMAIL_CLIENT_ID;delete env.CETTEST_GMAIL_CLIENT_SECRET;delete env.CETTEST_GMAIL_REFRESH_TOKEN
    env.CETTEST_GMAIL_APP_PASSWORD='fixture-password'
    const nodemailer=require('nodemailer')
    const smtpMailer=load('lib/student-communication-mail.ts',{nodemailer:{createTransport(options){
      assert.equal(options.host,'smtp.gmail.com');assert.equal(options.secure,true);assert.equal(options.port,465)
      assert.equal(options.disableFileAccess,true);assert.equal(options.disableUrlAccess,true)
      return nodemailer.createTransport({...options,host:'127.0.0.1',port:smtp.address().port,secure:false,ignoreTLS:true})
    }}})
    assert.ok(smtpMailer.hasConfirmationMailer())
    await smtpMailer.sendCETTestEmail({to:recipient,subject:'CET TEST fixture SMTP',text:'Synthetic recovery mail body'})
    assert.equal(received.length,1);assert.match(received[0],/To: recovery@example\.test/);assert.match(received[0],/Synthetic recovery mail body/)
    console.log('PASS real Nodemailer SMTP transport to local sink, message bytes and recipient verified')
  }finally{for(const socket of sockets)socket.destroy();await new Promise(resolve=>smtp.close(resolve))}

}
main().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>{server.closeAllConnections();server.close()})
