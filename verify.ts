import {readFileSync} from 'node:fs'
import {setTimeout as delay} from 'node:timers/promises'
import assert from 'node:assert/strict'
const origin='https://fusion.avsoftwareops.com'
const expected=readFileSync('dist/revision.txt','utf8').trim()
assert.match(expected,/^[a-f0-9]{40}$/)
async function check(path:string,file:string){
 const response=await fetch(origin+path+'?check='+expected,{redirect:'manual',signal:AbortSignal.timeout(10000)})
 assert.equal(response.status,200,path)
 assert(response.headers.get('content-security-policy')?.includes("frame-ancestors 'none'"))
 assert(Buffer.from(await response.arrayBuffer()).equals(readFileSync('dist/'+file)),path+' differs from build')
}
for(let attempt=1; ;attempt++){
 try{
  await check('/revision.txt','revision.txt')
  await check('/','index.html')
  await check('/privacy/','privacy/index.html')
  console.log('Production matches website revision',expected)
  break
 }catch(error){
  if(attempt>=24)throw error
  await delay(5000)
 }
}
