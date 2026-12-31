import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'

// Keep Mermaid source out of Shiki. The build converts each marker to static SVG.
function diagrams(){
  return function visit(node){
    if(node.type==='code' && node.lang==='mermaid'){
      node.type='html'
      const encoded=Buffer.from(node.value).toString('base64')
      const code=node.value.replaceAll('&','&amp;').replaceAll('<','&lt;')
      node.value='<figure class="diagram"><mermaid-chart data-source="'+encoded+'"></mermaid-chart><details><summary>Mermaid 소스</summary><pre><code>'+code+'</code></pre></details></figure>'
    } else node.children?.forEach(visit)
  }
}

export default defineConfig({
  site: 'https://itist-k.github.io',
  trailingSlash: 'always',
  integrations: [sitemap()],
  markdown: { remarkPlugins:[diagrams], shikiConfig: { theme: 'github-dark' } }
})
