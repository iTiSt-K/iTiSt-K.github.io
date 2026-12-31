import { chromium } from 'playwright-core'
import { mkdirSync } from 'node:fs'
import { spawn } from 'node:child_process'
import assert from 'node:assert/strict'

mkdirSync('screens',{recursive:true})
const host='http://127.0.0.1:4327'
const server=spawn('node_modules/.bin/astro',['preview','--host','127.0.0.1','--port','4327'],{stdio:'inherit'})
let browser
try {
  for(let i=0;i<60;i++){
    try{ if((await fetch(host)).ok) break } catch {}
    await new Promise(resolve=>setTimeout(resolve,500))
  }
  browser=await chromium.launch({channel:'chrome'})
  for(const width of [1440,390]){
    const page=await browser.newPage({viewport:{width,height:width===390?844:960}})
    page.setDefaultTimeout(8000)
    const check=async name=>{
      await page.evaluate(()=>document.fonts.ready)
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+' overflow')
      await page.screenshot({path:'screens/'+width+'-'+name+'.png',fullPage:name==='about'})
    }
    await page.goto(host)
    await check('home')
    await page.locator('#about').click()
    await page.locator('.identity').waitFor()
    await check('about')
    await page.locator('.role a').click()
    await page.locator('.prose').waitFor()
    await check('post')
    await page.locator('.diagram svg').waitFor()
    await page.locator('.diagram').screenshot({path:'screens/'+width+'-mermaid.png'})
    await page.locator('.discussion').screenshot({path:'screens/'+width+'-comments.png'})
    await page.evaluate(()=>scrollTo(0,0))
    await page.locator('#theme').click()
    await page.locator('#home').click()
    await page.locator('html.dark .spotlight').waitFor()
    await check('dark')
    await page.locator('#search-toggle').click()
    await page.locator('#q').fill('HikariCP')
    await page.locator('.spotlight').waitFor({state:'hidden'})
    await page.locator('.row[data-id="spring-boot-hikaricp"]:visible').waitFor()
    const results=await page.evaluate(async()=>{
      const engine=await import('/pagefind/pagefind.js')
      return (await engine.search('HikariCP')).results.length
    })
    assert(results>0)
    await page.goto('file://'+process.cwd()+'/offline/index.html')
    await page.locator('#about').click()
    await page.locator('.identity').waitFor()
    await page.locator('.role a').click()
    await page.locator('.diagram svg').waitFor()
    await page.locator('.discussion .state').filter({hasText:'오프라인'}).waitFor()
    await page.goto('file://'+process.cwd()+'/offline/review.html')
    await page.locator('section svg').waitFor()
    assert(await page.locator('main img').evaluateAll(imgs=>imgs.length>0 && imgs.every(i=>i.naturalWidth===1200 && i.naturalHeight===630)))
    await check('review')
    // Test the client contract without creating discussions or granting access.
    await page.route('https://giscus.app/client.js',route=>route.fulfill({
      contentType:'application/javascript',headers:{'Access-Control-Allow-Origin':'*'},
      body:'window.testGiscus = {...document.currentScript.dataset}'
    }))
    await page.goto(host)
    await page.evaluate(()=>{
      const section=document.createElement('section')
      section.innerHTML='<p class="state"></p><div class="giscus"></div>'
      section.dataset.config=JSON.stringify({ready:true,repo:'test/blog',repoId:'TEST',category:'Announcements',categoryId:'TEST'})
      section.dataset.term='/posts/test/'
      document.body.append(section)
      window.initComments(section)
    })
    await page.waitForFunction(()=>window.testGiscus?.term==='/posts/test/' && window.testGiscus?.lang==='ko')
    await page.close()
  }
} finally {
  server.kill()
  await browser?.close()
}
