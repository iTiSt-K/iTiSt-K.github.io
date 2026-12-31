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
const archive=read('dist/archive/index.html','utf8')
const series=read('dist/series/index.html','utf8')
const links = html => [...html.matchAll(/href="(\/posts\/[^"]+\/)"/g)].map(m=>m[1])
assert.deepEqual(links(archive),links(home),'Archive order or membership')
assert.equal(new Set(links(archive)).size,links(home).length)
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
