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

// A self-contained media review page, kept outside the deployable site.
const sample=readFileSync('dist/posts/spring-boot-hikaricp/index.html','utf8')
const diagram=sample.match(/<figure class="diagram">\s*(<svg[\s\S]+?<\/svg>)/)?.[1]
assert(diagram)
const cards=readdirSync('dist/og').filter(name=>name.endsWith('.png')).map(name=>{
  const slug=name.slice(0,-4)
  const bytes=readFileSync('dist/og/'+name).toString('base64')
  return '<a href="posts/'+slug+'/index.html"><img alt="'+slug+'" src="data:image/png;base64,'+bytes+'"></a>'
})
writeFileSync('offline/review.html',`<!doctype html>
<html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>iTiSt · 배포 전 검토</title>
<style>
*{box-sizing:border-box}body{margin:0 auto;padding:40px 5%;max-width:1160px;font:16px/1.7 system-ui;color:#10283a;background:#f3f7f9}
a{color:#007462;font-weight:bold;text-decoration:none}h1{letter-spacing:-.05em}h2{margin:40px 0 12px}p{color:#496577}
section,img{background:white;border-radius:16px}section{padding:24px}svg{display:block;margin:auto;width:100%;height:auto}
main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(380px,100%),1fr));gap:18px}img{display:block;width:100%}
</style>
<a href="index.html">iTiSt · Dev Notes ↗</a><h1>배포 전 미리보기</h1>
<h2>커넥션을 빌리는 과정</h2><section>${diagram}</section>
<h2>공유 이미지 · ${cards.length}편</h2><p>이미지를 선택하면 해당 글이 열립니다.</p>
<main>${cards.join('')}</main>
<h2>댓글</h2><section>오프라인에서는 GitHub에 연결하지 않습니다. <a href="posts/spring-boot-hikaricp/index.html#discussion">본문 하단의 댓글 영역 확인 →</a></section>
</html>`)
