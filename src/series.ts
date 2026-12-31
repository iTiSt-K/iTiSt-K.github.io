import type {CollectionEntry} from 'astro:content'

type Post = CollectionEntry<'posts'>
const tracks = [
  {
    "id": "spring-data",
    "title": "Spring Boot 데이터 계층",
    "summary": "관계형 데이터베이스의 커넥션 풀부터 Redis 자료구조까지 살펴봅니다.",
    "posts": [
      "spring-boot-hikaricp",
      "spring-boot-redis"
    ]
  },
  {
    "id": "web-security",
    "title": "Spring 웹 보안",
    "summary": "브라우저의 교차 출처 요청부터 인증 서버의 버전 전환까지 정리합니다.",
    "posts": [
      "spring-cors-options",
      "spring-security-authorization-server"
    ]
  },
  {
    "id": "home-lab",
    "title": "라즈베리파이 홈 서버",
    "summary": "Home Assistant OS를 설치하고 NAS와 미디어 센터로 확장합니다.",
    "posts": [
      "install-haos",
      "home-media-center"
    ]
  }
]

export function seriesFor(posts: Post[]) {
  const byId = new Map(posts.map(post => [post.id,post]))
  return tracks.map(track => ({
    ...track,
    posts: track.posts.map(id => byId.get(id)).filter((p): p is Post => !!p)
  })).filter(track => track.posts.length)
}

export function related(post: Post, posts: Post[]) {
  const tags = new Set(post.data.tags.map(tag=>tag.toLowerCase()))
  return posts.filter(p=>p.id!==post.id).map(p=>({
    p, score: (p.data.category===post.data.category ? 3 : 0) +
      p.data.tags.filter(tag=>tag.toLowerCase()!=='chatgpt' && tags.has(tag.toLowerCase())).length
  })).filter(item=>item.score>0).sort((a,b)=>b.score-a.score).slice(0,2).map(item=>item.p)
}
