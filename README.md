# iTiSt 개발 노트

Node.js 24 환경에서 npm install 후 npm run dev로 확인합니다.
빌드 검증은 npm run build && npm test, 결과 확인은 npm run preview를 사용합니다.
이 브랜치는 운영 배포를 수행하지 않습니다. Pages 전환은 별도 작업입니다.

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
