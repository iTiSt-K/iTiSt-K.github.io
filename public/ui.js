const el = id => document.getElementById(id)
el('theme').onclick = () => {
  const dark = document.documentElement.classList.toggle('dark')
  try { localStorage.theme = dark ? 'dark' : 'light' } catch {}
}
const input = el('q')
el('search-toggle').onclick = () => {
  if (!input) {location.href='/?search#q'; return}
  input.hidden = !input.hidden
  if (!input.hidden) input.focus()
  else { input.value=''; input.dispatchEvent(new Event('input')) }
}
if (input) {
  const buttons = [...document.querySelectorAll('#filters button')]
  const rows = [...document.querySelectorAll('.row')]
  function filter(){
    const topic = buttons.find(b=>b.classList.contains('active')).textContent.trim()
    let n=0
    for(const row of rows){
      const hit = (topic==='전체'||topic===row.dataset.topic)
        && (row.textContent+' '+row.dataset.words).toLowerCase().includes(input.value.trim().toLowerCase())
      row.hidden=!hit
      if(hit) n++
    }
    el('count').textContent=n
    el('empty').hidden=n>0
  }
  for(const button of buttons) button.onclick=()=>{
    for(const item of buttons){
      item.classList.toggle('active',item===button)
      item.setAttribute('aria-pressed',String(item===button))
    }
    filter()
  }
  input.oninput=filter
  if(location.search.includes('search')) {input.hidden=false; input.focus()}
  filter()
}
function addCopy(root){
  for(const pre of root.querySelectorAll('.prose pre')){
    const copy=document.createElement('button')
    copy.className='copy'
    copy.textContent='코드 복사'
    copy.onclick=async()=>{
      try {await navigator.clipboard.writeText(pre.innerText); copy.textContent='복사 완료'}
      catch {copy.textContent='직접 선택해 복사하세요'}
      setTimeout(()=>copy.textContent='코드 복사',2000)
    }
    pre.before(copy)
  }
}
addCopy(document)
const current = document.querySelector('nav a:not(.logo)[href="'+location.pathname+'"]')
if(current) current.setAttribute('aria-current','page')

function followHeadings(root){
  const links=[...root.querySelectorAll('.toc a:not([href="#top"])')]
  const headings=[...root.querySelectorAll('.prose h2')]
  if(!links.length) return ()=>{}
  let active=-1
  function update(){
    let index=0
    headings.forEach((h,i)=>{if(h.getBoundingClientRect().top<=90) index=i})
    if(active===index) return
    active=index
    links.forEach((link,i)=>{
      if(i===index) link.setAttribute('aria-current','location')
      else link.removeAttribute('aria-current')
    })
  }
  update()
  window.addEventListener('scroll',update,{passive:true})
  return ()=>window.removeEventListener('scroll',update)
}
followHeadings(document)
