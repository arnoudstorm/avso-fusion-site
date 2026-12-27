import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {createServer} from 'node:http'
import {extname} from 'node:path'
const files = new Set(['/', ...['compatibility','development','docs','privacy','download'].map(x=>'/'+x+'/')])
const server=createServer((req,res)=>{
 const path = new URL(req.url!, 'http://localhost').pathname
 if (!files.has(path) && !/^\/(assets\/[\w.-]+|filter.js|style.css)$/.test(path))return res.writeHead(404).end()
 const file='dist'+path+(files.has(path)?'index.html':'')
 res.setHeader('content-type',({'.html':'text/html','.css':'text/css','.js':'text/javascript','.png':'image/png','.webp':'image/webp'}[extname(file)]||'text/html')+'; charset=utf-8')
 res.end(readFileSync(file))
})
await new Promise<void>(resolve=>server.listen(0,'127.0.0.1',resolve))
const base='http://127.0.0.1:'+server.address().port
const browser=await chromium.launch({channel:'chrome'})
try{
 const page=await browser.newPage({reducedMotion:'reduce'})
 for(const path of files){
  await page.goto(base+path)
  assert.equal(await page.locator('h1').count(),1)
  assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),'https://fusion.avsoftwareops.com'+path)
  await page.keyboard.press('Tab')
  assert(await page.locator('.skip:focus').count())
  for(const href of await page.locator('a').evaluateAll(as=>as.map(a=>a.href))){
   const u=new URL(href)
   if(u.origin===base) {
    assert(files.has(u.pathname)||existsSync('dist'+u.pathname),href)
    if(u.hash)assert(readFileSync("dist"+u.pathname+"index.html","utf8").includes(`id="${u.hash.slice(1)}"`),href)
   }else assert(['mailto:','https:'].includes(u.protocol))
  }
  await page.addScriptTag({path:'node_modules/axe-core/axe.min.js'})
  for(const width of [320,390,768,1440]){
   await page.setViewportSize({width,height:900})
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),path+width)
   if(process.env.PREVIEW && path==='/')await page.screenshot({path:process.env.PREVIEW+'/'+width+'.png'})
   if(width===390||width===1440){
    const errors=await page.evaluate(async()=> (await window.axe.run({runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa']})).violations.map(v=>[v.id,v.nodes[0].target]))
    assert.deepEqual(errors,[],path+width+JSON.stringify(errors))
   }
  }
  if(path==='/compatibility/'){
   await page.fill('#q','rocket dxmt')
   assert.equal(await page.locator('[data-test]:visible').count(),1)
   await page.fill('#q','unknown fixture')
   assert.equal(await page.locator('[data-test]:visible').count(),0)
  }
  console.log('Passed',path)
 }
}finally{await browser.close();server.close()}
import worker from './worker.js'
const redirected=await worker.fetch(new Request('http://fusion.avsoftwareops.com/privacy/?a=1'),{})
assert.equal(redirected.status,308)
assert.equal(redirected.headers.get('location'),'https://fusion.avsoftwareops.com/privacy/?a=1')
const privacy=readFileSync('dist/privacy/index.html','utf8')
assert(privacy.includes('id="security"'))
assert(privacy.includes('mailto:info@avsoftwareops.com'))
assert(!/@(gmail|hotmail|outlook)\.com/i.test(privacy))
