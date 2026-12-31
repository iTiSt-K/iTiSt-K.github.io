import {writeFileSync} from 'node:fs'
const repo='iTiSt-K/iTiSt-K.github.io'
const config={repo,ready:false}
async function get(url){
  const response=await fetch(url,{signal:AbortSignal.timeout(10000)})
  if(!response.ok) throw Error('HTTP '+response.status)
  return response.json()
}
try{
  const {has_discussions}=await get('https://api.github.com/repos/'+repo)
  console.log('GitHub Discussions:',has_discussions)
} catch(e){ console.warn('Discussions check:',e.message) }
try{
  const data=await get('https://giscus.app/api/discussions/categories?repo='+encodeURIComponent(repo))
  const category=data.categories?.find(c=>c.name==='Announcements')
  if(!data.repositoryId || !category?.id) throw Error(data.error || 'Announcements unavailable')
  Object.assign(config,{ready:true,repoId:data.repositoryId,category:category.name,categoryId:category.id})
} catch(e){console.warn('Giscus unavailable:',e.message)}
console.log('Giscus ready:',config.ready)
writeFileSync('src/giscus.generated.json',JSON.stringify(config))
