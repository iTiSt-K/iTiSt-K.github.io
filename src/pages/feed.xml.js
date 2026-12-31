import rss from '@astrojs/rss'
import {published} from '../posts'
export async function GET({site}){
  return rss({site,title:'iTiSt 개발 노트',description:'백엔드와 스마트홈 개발 기록',
    items:(await published()).map(({id,data})=>({
      title:data.title,description:data.summary,pubDate:new Date(data.date),link:'/posts/'+id+'/'
    }))
  })
}
