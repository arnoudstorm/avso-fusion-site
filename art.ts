import { chromium } from 'playwright'
import { writeFileSync } from 'node:fs'
const browser = await chromium.launch({channel:'chrome'})
const page = await browser.newPage()
const art=await page.evaluate(()=>{
 const canvas=document.createElement('canvas')
 canvas.width=1500;canvas.height=1320
 const ctx=canvas.getContext('2d')!
 ctx.scale(2.15,2.15);ctx.translate(350,337)
 const {sin,cos,PI}=Math
 // A continuous three-lobed braid, sampled as a twisted fluted metal ribbon.
 const path=(t:number)=>[118*sin(t)+134*sin(2*t), 112*cos(t)-134*cos(2*t),-80*sin(3*t)]
 function point(t:number,j:number){
  const [x,y,z]=path(t), [a,b]=path(t+.0001)
  const angle=Math.atan2(b-y,a-x)+PI/2
  const p=j/52-.5, roll=t*2+1.6
  const offset=p*111*(.72+.28*cos(roll))+17*sin(p*4+roll)
  return [x+cos(angle)*offset,y+sin(angle)*offset,z]
 }
 const n=1250
 for(const i of Array.from({length:n},(_,i)=>i).sort((a,b)=>path(a*2*PI/n)[2]-path(b*2*PI/n)[2])){
   const t=i*2*PI/n, u=t+2*PI/n*1.35
   const slice=(j:number,k:number)=>{
    const pts=[point(t,j),point(u,j),point(u,k),point(t,k)]
    ctx.beginPath();for(const [x,y] of pts)ctx.lineTo(x,y);ctx.closePath()
   }
   slice(-1,53);ctx.fillStyle=ctx.strokeStyle='#100f0d';ctx.lineWidth=1;ctx.stroke();ctx.fill()
   for(let j=0;j<=52;j++){
    const [x,y,z]=point(t,j),[a,b]=point(u,j)
    const v=t*3+j*.029+Math.atan2(b-y,a-x)
    const light=Math.max(.08,Math.min(1,(.75+.28*cos(v*2)+.32*sin(4*t-j*.048)+.06*cos(j*PI))*((z+120)/220+.28)))
    const f=j===0||j===52?1:light
    ctx.strokeStyle='rgb('+[264*f+6,214*f+2,134*f*f+26*f].join(',')+')'
    ctx.lineWidth=j%5===0?1.49:1.04;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b);ctx.stroke()
   }
 }
 return canvas.toDataURL('image/webp',.94).split(',')[1]
})
writeFileSync('assets/braid.webp',Buffer.from(art,'base64'))
await browser.close()
