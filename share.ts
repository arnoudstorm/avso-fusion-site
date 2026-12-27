import {chromium} from 'playwright'
import {readFileSync} from 'node:fs'
const image=(name:string)=>'data:image/webp;base64,'+readFileSync('assets/'+name+'.webp').toString('base64')
const browser=await chromium.launch({channel:'chrome'})
const p=await browser.newPage({viewport:{width:1200,height:630}})
await p.setContent(`<body style="margin:0;background:#0c0d0e;color:white;font:32px Helvetica"><img src="${image('braid')}" style="position:absolute;right:0;width:650px;top:24px;transform:rotate(13deg)"><div style="padding:155px 0 0 76px"><img width=90 src="${image('av')}"><h1 style="font-size:84px;letter-spacing:-5px;margin:34px 0 16px">AVSO <span style="color:#e4c185">Fusion</span></h1>Gaming on Apple silicon</div>`)
await p.screenshot({path:'assets/share.png'})
await browser.close()
