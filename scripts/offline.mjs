// Make a separate, file:// friendly copy. Never change the production build.
import {cpSync, readFileSync, writeFileSync, existsSync, readdirSync} from 'node:fs'
import {dirname, relative, join, sep} from 'node:path'
import assert from 'node:assert/strict'

cpSync('dist','offline',{recursive:true})
for(const file of readdirSync('offline',{recursive:true})){
  if(!file.endsWith('.html') || file.startsWith('science-eye')) continue
  const output=join('offline',file)
  const local = (url) => {
    const target = join('offline',url,url.endsWith('/')?'index.html':'')
    assert(existsSync(target),target)
    return relative(dirname(output),target).split(sep).join('/')
  }
  const html=readFileSync(output,'utf8')
    .replace(/\b(href|src)="(\/(?!\/)[^"#?]*)"/g,(_,attr,url)=>attr+'="'+local(url)+'"')
    .replaceAll('/?search#q',local('/')+'?search#q')
  writeFileSync(output,html)
}
const js='offline/ui.js'
writeFileSync(js,readFileSync(js,'utf8').replace("location.href='/?search#q'", "location.href=document.getElementById('home').href+'?search#q'"))
