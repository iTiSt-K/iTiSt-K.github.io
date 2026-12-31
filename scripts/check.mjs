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
