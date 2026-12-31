# iTiSt 개발 노트

Node.js 24 환경에서 npm install 후 npm run dev로 확인합니다.
빌드 검증은 npm run build && npm test, 결과 확인은 npm run preview를 사용합니다.
master에 반영되면 GitHub Actions가 빌드와 테스트를 거쳐 dist만 GitHub Pages에 배포하고 운영 URL을 확인합니다. feature/astro-renewal은 미리보기만 생성합니다.

## 글 작성

src/content/posts/ 아래에 영문 소문자와 하이픈으로 파일명을 작성합니다.
예를 들어 spring-boot-redis.md는 /posts/spring-boot-redis/로 생성됩니다.
기존 글의 YAML을 참고해 title, summary, date ("YYYY-MM-DD"), category와 tags를 작성합니다.
draft: true는 목록과 상세 페이지, RSS에서 제외합니다. 공개 저장소에 비밀은 작성하지 마세요.
이미지는 public/assets/img/posts/에 두고 /assets/img/posts/ 경로로 참조합니다.

과학눈높이는 public/science-eye/index.html로 그대로 유지합니다.

## 배포 전 확인

Actions의 Astro preview 실행에서 astro-preview를 다운로드하고 압축을 푼 뒤 offline/index.html을 엽니다. dist는 웹 서버용 원본입니다. 로컬에서는 빌드 후 node scripts/offline.mjs로 같은 사본을 만듭니다.

## 탐색 구조

시리즈는 src/series.ts의 tracks에서 글 ID를 읽을 순서대로 등록합니다. 글 ID는 확장자를 뺀 Markdown 파일명입니다. 단독 글은 등록하지 않아도 됩니다. 아카이브는 공개 글을 연도별로 묶습니다. 관련 글은 같은 분류에 3점, 공통 태그 하나에 1점을 주고 ChatGPT 태그를 제외합니다. 동점일 때 최신 글을 우선합니다.

## 미리보기 검증

npm run build는 글 전용 Pagefind 인덱스도 생성합니다. GitHub Actions에서 Chrome으로 1440px 및 390px 화면의 글 탐색, 테마, 검색과 오프라인 소개 페이지를 검사합니다. 결과물의 screens 폴더에서 화면을 확인할 수 있습니다. 소개 내용은 src/pages/about.astro, 대표 글은 src/pages/index.astro에서 수정합니다. 읽기 시간은 공백 제외 분당 500자로 추산합니다.

## 도식, 공유 이미지, 댓글

- npm run build에는 Chrome과 한글 글꼴이 필요합니다. Linux CI는 Noto CJK를 사용합니다. Markdown에서 mermaid 코드 블록을 작성하면 빌드 시 SVG로 변환합니다. 개발 서버에서는 소스를 확인하고 최종 도식은 npm run build 후 npm run preview로 확인합니다.
- scripts/card.html에서 OG 디자인을 관리합니다. 각 글의 제목, 날짜, 분류를 이용해 dist/og 폴더에 1200×630 PNG를 만듭니다.
- Discussions와 Giscus GitHub 앱을 활성화하고 Announcements 카테고리를 유지하세요. npm run build가 시작될 때 공개된 카테고리 ID를 확인합니다. 누락 시 댓글 영역에 안내만 표시합니다. 연결 후 다시 빌드하세요. 게시글 경로를 고정 키로 사용하므로 파일명을 바꾸면 댓글 연결이 바뀝니다.
- 오프라인에서는 댓글 요청을 보내지 않습니다. 실제 확인은 연결 후 npm run preview로 진행하세요.
