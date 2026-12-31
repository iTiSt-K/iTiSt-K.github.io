import {chromium} from 'playwright-core'
import {readFileSync as read,writeFileSync as write,mkdirSync,readdirSync} from 'node:fs'
import assert from 'node:assert/strict'

mkdirSync('dist/og',{recursive:true})
const browser=await chromium.launch({channel:process.env.CHROME_CHANNEL || 'chrome'})
try{
  const page=await browser.newPage({viewport:{width:1200,height:630}})
  const diagram=await browser.newPage()
  await diagram.setContent('<html lang="ko"><body></body></html>')
  await diagram.addScriptTag({path:'node_modules/mermaid/dist/mermaid.min.js'})
  await diagram.evaluate(()=>window.mermaid.initialize({
    startOnLoad:false,securityLevel:'strict',theme:'base',
    // Use native SVG text for both nodes and edges. Fixed HTML boxes clip fallback fonts.
    htmlLabels:false,
    flowchart:{curve:'basis',padding:20},
    themeVariables:{primaryColor:'#e1faf2',primaryTextColor:'#102c3b',primaryBorderColor:'#108572',lineColor:'#425d71',fontFamily:'Noto Sans CJK KR, sans-serif'}
  }))
  const template=read('scripts/card.html','utf8')
  let count=0, charts=0
  for(const id of readdirSync('dist/posts')){
    const file='dist/posts/'+id+'/index.html'
    let html=read(file,'utf8')
    for(const match of html.matchAll(/<mermaid-chart data-source="([^"]+)"><\/mermaid-chart>/g)){
      const source=Buffer.from(match[1],'base64').toString('utf8')
      console.log("Rendering diagram:",id)
      const svg=await diagram.evaluate(async ([text,n])=>{
        const result=await window.mermaid.render('chart'+n,text)
        if(result.diagramType?.startsWith('flowchart') && /<foreignObject\b/i.test(result.svg))
          throw Error('Flowchart '+n+' contains fixed-size HTML labels')
        return result.svg
      },[source,++charts])
      html=html.replace(match[0],()=>svg)
    }
    assert(!html.includes('<mermaid-chart'),file)
    write(file,html)
    await page.setContent(template)
    await page.evaluate((markup)=>{
      const doc=new DOMParser().parseFromString(markup,'text/html')
      const title=document.querySelector('h1')
      title.textContent=doc.querySelector('article h1').textContent
      document.querySelector('time').textContent=doc.querySelector('article time').textContent
      document.querySelector('b').textContent=doc.querySelector('article b').textContent
      for(let size=72;size>=32;size-=2){
        title.style.fontSize=size+'px'
        if(title.offsetHeight<=290 && title.scrollWidth<=title.offsetWidth) return
      }
      throw Error('OG title overflow')
    },html)
    await page.evaluate(()=>document.fonts.ready)
    await page.screenshot({path:'dist/og/'+id+'.png'})
    count++
  }
  console.log(count,'cards rendered, diagrams:',charts)
} finally { await browser.close() }
