import {readFileSync as read, readdirSync} from 'node:fs'
import assert from 'node:assert/strict'
const home=read('dist/index.html','utf8')
for(const file of readdirSync('src/content/posts')){
  if(!file.endsWith('.md') || /^draft: true$/m.test(read('src/content/posts/'+file,'utf8').split('---')[1])) continue
  const url='/posts/'+file.slice(0,-3)+'/'
  assert(home.includes('href="'+url+'"'),url)
  assert(read('dist'+url+'index.html','utf8').includes('class="prose"'),url)
}
for(const path of ['feed.xml','science-eye/index.html','about/index.html','server.svg','sitemap-index.xml']) assert(read('dist/'+path).length)
assert(read('dist/pagefind/pagefind.js').length)
assert(read('dist/pool.svg').length)
const about=read('dist/about/index.html','utf8')
for(const term of ['호텔 IT','여행 플랫폼','과학 미디어','Kubernetes','Spring Boot']) assert(about.includes(term),term)
const archive=read('dist/archive/index.html','utf8')
const series=read('dist/series/index.html','utf8')
const links = html => [...html.matchAll(/href="(\/posts\/[^"]+\/)"/g)].map(m=>m[1])
const listing=home.slice(home.indexOf('id="filters"'))
assert.deepEqual(links(archive),links(listing),'Archive order or membership')
assert.equal(new Set(links(archive)).size,links(listing).length)
for(const url of links(series)){
  assert(links(home).includes(url))
  assert(read('dist'+url+'index.html','utf8').includes('class="part"'))
}
for(const url of links(home)){
  const html=read('dist'+url+'index.html','utf8')
  for(const dest of links(html)){
    assert.notEqual(dest,url,'Self recommendation')
    assert(links(home).includes(dest),dest)
  }
  if(html.includes('class="toc"')){
    const toc=html.split('class="toc"')[1].split('</aside>')[0]
    for(const [,fragment] of toc.matchAll(/href="#([^"]+)"/g)){
      assert(html.includes('id="'+decodeURIComponent(fragment)+'"'),fragment)
    }
  }
}

for(const url of links(archive)){
  const html=read('dist'+url+'index.html','utf8')
  const image='/og/'+url.split('/')[2]+'.png'
  const png=read('dist'+image)
  assert.equal(png.readUInt32BE(16),1200)
  assert.equal(png.readUInt32BE(20),630)
  assert(html.includes('https://itist-k.github.io'+image))
  assert(html.includes('data-term="'+url+'"'))
  assert(!html.includes('<mermaid-chart'))
}
assert.match(read('dist/posts/spring-boot-hikaricp/index.html','utf8'),/class="diagram">\s*<svg/)
assert.match(read('dist/posts/spring-cors-options/index.html','utf8'),/class="diagram">\s*<svg/)
