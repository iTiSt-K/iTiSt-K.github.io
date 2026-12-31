# iTiSt 개발 노트

[블로그](https://itist-k.github.io/) · [게시글 폴더](src/content/posts/) · [시리즈 설정](src/series.ts) · [빌드와 배포 기록](https://github.com/iTiSt-K/iTiSt-K.github.io/actions/workflows/ci.yml)

**일반 글은 Markdown 파일 하나로 발행합니다.** 카테고리는 글 상단에 쓰고, 연재 순서만 별도 파일에서 관리합니다.

| 할 일 | 수정할 위치 |
| --- | --- |
| [새 글 작성](#새-글-작성) | `src/content/posts/글-id.md` |
| [카테고리와 태그 지정](#카테고리와-태그) | 글 상단의 `category`, `tags` |
| [시리즈에 추가](#시리즈-지정) | `src/series.ts`의 `tracks` |
| [이미지 첨부](#이미지-첨부) | `public/assets/img/posts/`에 저장하고 본문에서 참조 |
| [Mermaid 도식 작성](#mermaid-도식) | 본문의 `mermaid` 코드 블록 |
| [미리보기와 발행](#미리보기와-발행) | 로컬에서 확인 후 `master`에 반영 |

## 새 글 작성

1. [게시글 폴더](src/content/posts/) 바로 아래에 `redis-cache-aside.md`를 만듭니다. GitHub 웹에서는 **Add file → Create new file**을 선택합니다.
2. 아래 예시를 첫 줄의 `---`부터 복사합니다. 예시 이미지는 저장소에 이미 있어 바로 사용할 수 있습니다.
3. 제목, 요약, 날짜와 본문을 수정합니다. [미리보기와 발행](#미리보기와-발행) 단계에서 `draft`를 변경합니다.

````markdown
---
title: "Spring Boot와 Redis로 상품 조회 결과 캐싱하기"
summary: "캐시에 상품이 있을 때와 없을 때 요청이 어떻게 처리되는지 비교합니다."
date: "2026-12-31"
category: "백엔드"
tags: ["springboot", "redis", "cache"]
draft: true
---

## 어떤 값을 캐시할까?

상품 상세 화면에서 반복해서 읽는 상품명을 예로 들어 보겠습니다.
상품 ID가 42라면 캐시 키는 `product:42`로 정합니다.

![Redis가 지원하는 자료구조](/assets/img/posts/redis-data-structures.png)

## 캐시 조회 흐름

```mermaid
flowchart TD
  A["상품 조회"] --> B{"Redis에 값이 있나요?"}
  B -->|예| C["캐시 값 반환"]
  B -->|아니요| D["DB에서 상품 조회"]
  D --> E["Redis에 저장"]
  E --> F["조회 결과 반환"]
```

## 확인 방법

테스트 환경에서 같은 상품을 두 번 조회합니다.
첫 요청에서 DB를 읽고, 다음 요청에서 캐시를 사용하는지 로그로 확인합니다.

```shell
redis-cli GET product:42
redis-cli TTL product:42
```

[Spring Boot와 Redis 연동 글 읽기](/posts/spring-boot-redis/)
````

### 파일명과 주소

| 항목 | 예시 |
| --- | --- |
| 저장소 경로 | `src/content/posts/redis-cache-aside.md` |
| 글 ID | `redis-cache-aside` |
| 발행 후 주소 | `https://itist-k.github.io/posts/redis-cache-aside/` |
| 공유 이미지 | `/og/redis-cache-aside.png` |

영문 소문자, 숫자, 하이픈으로 짧게 이름을 짓습니다. 현재 상세 페이지와 이미지 생성 코드는 한 단계짜리 ID를 사용하므로 **카테고리별 하위 폴더를 만들지 않습니다.** 발행 후 파일명을 바꾸면 URL과 Giscus 댓글 연결 키가 함께 바뀝니다. 제목은 파일명을 유지한 채 수정할 수 있습니다.

### 글 상단 설정

두 `---` 사이의 YAML을 프런트매터라고 합니다. 실제 검증 규칙은 [src/content.config.ts](src/content.config.ts)에 있습니다.

| 필드 | 필수 여부 | 작성 방법 |
| --- | --- | --- |
| `title` | 필수 | 글 제목. 페이지 상단에 자동으로 표시됩니다. |
| `summary` | 필수 | 목록과 공유 설명에 쓸 한두 문장입니다. |
| `date` | 필수 | `"YYYY-MM-DD"` 형식의 문자열입니다. 따옴표를 포함합니다. |
| `category` | 필수 | 분류 한 개를 문자열로 지정합니다. |
| `tags` | 선택 | 문자열 배열입니다. 생략하면 `[]`입니다. |
| `draft` | 선택 | 생략하면 `false`로 공개됩니다. 초안은 한 줄에 `draft: true`로 적습니다. |
| `author` | 선택 | 기본값은 `iTiSt`입니다. |
| `originalTitle` | 선택 | 이전 블로그의 원래 제목을 보관하는 필드입니다. 새 글에서는 생략합니다. |

본문은 `##`부터 시작합니다. `##` 제목이 PC 우측 목차와 모바일 접이식 목차에 들어갑니다. 하위 항목은 `###`로 작성합니다. 코드 블록에는 `java`, `yaml`, `sql`처럼 언어를 적으면 구문 강조와 복사 기능을 사용할 수 있습니다.

## 카테고리와 태그

```yaml
category: "백엔드"
tags: ["springboot", "redis", "cache"]
```

- 기존 분류는 **백엔드**, **인증**, **스마트홈**입니다. 철자와 띄어쓰기를 맞춰야 같은 필터에 표시됩니다.
- 새 분류는 `category: "DevOps"`처럼 적습니다. 해당 분류의 공개 글이 한 편 이상이면 홈 필터에 자동으로 나타납니다. `전체`는 필터에서 사용하는 이름이므로 피합니다.
- 새 분류에는 기본 백엔드 아이콘이 표시됩니다. 전용 아이콘은 [홈의 icons](src/pages/index.astro), 색상은 [스타일시트](src/styles.css)의 `.tile[data-topic="DevOps"]`에서 지정합니다.
- 관련 글은 동일 카테고리에 3점, 공통 태그마다 1점을 부여합니다. 태그는 대소문자를 구분하지 않고 `ChatGPT`는 점수에서 제외합니다. 동점은 최신 글 순이며, 이전 편과 다음 편은 중복 표시하지 않습니다.

## 시리즈 지정

단독 글은 추가 작업이 없습니다. 연재 글은 [src/series.ts](src/series.ts)의 `tracks` 배열을 수정합니다. 글 상단에 `series`를 적어도 이 프로젝트에서는 연재에 등록되지 않습니다.

| 시리즈 ID | 표시 이름 |
| --- | --- |
| `spring-data` | Spring Boot 데이터 계층 |
| `web-security` | Spring 웹 보안 |
| `home-lab` | 라즈베리파이 홈 서버 |

### 기존 시리즈에 3편 추가하기

위 샘플을 **Spring Boot 데이터 계층**의 3편으로 넣으려면 `id`가 `spring-data`인 객체의 `posts`만 다음과 같이 바꿉니다.

```ts
"posts": [
  "spring-boot-hikaricp",
  "spring-boot-redis",
  "redis-cache-aside"
]
```

`.md`와 경로를 뺀 글 ID를 사용합니다. **배열 순서**가 시리즈의 읽기 순서와 이전 편·다음 편 링크를 결정합니다. 순서를 바꾸려면 배열 항목을 옮깁니다.

### 새 시리즈 만들기

대신 캐시만 따로 연재하려면 `tracks`의 마지막 객체 뒤에 쉼표를 넣고, 배열의 닫는 `]` 앞에 아래 객체를 추가합니다. 두 번째 글의 파일명은 `redis-cache-invalidation.md`로 가정합니다.

```ts
{
  "id": "redis-cache",
  "title": "Redis 캐시 설계",
  "summary": "캐시 조회부터 변경된 데이터의 갱신까지 다룹니다.",
  "posts": [
    "redis-cache-aside",
    "redis-cache-invalidation"
  ]
}
```

- 두 예시는 **택일**합니다. 한 글이 여러 시리즈에 속하면 상세 화면에는 먼저 찾은 시리즈만 표시됩니다.
- 초안이나 존재하지 않는 ID는 건너뜁니다. 공개 글이 하나도 없는 시리즈는 숨겨집니다. 빌드가 성공해도 오타가 있을 수 있으니 [시리즈 화면](https://itist-k.github.io/series/)에서 순서와 편수를 확인합니다.

## 이미지 첨부

1. 예를 들어 `public/assets/img/posts/redis-cache-aside/` 폴더에 `cache-hit.png`를 저장합니다. GitHub 웹에서는 해당 경로에서 **Add file → Upload files**를 사용합니다.
2. 본문에서는 경로 앞의 **`public`을 빼고 `/`로 시작**합니다. 대괄호에는 그림을 보지 않아도 내용을 알 수 있는 설명을 씁니다.
3. 이미지와 글을 같은 변경에 포함합니다. 파일명의 대소문자까지 일치하는지 확인합니다.

```markdown
![두 번째 상품 조회에서 DB 호출이 사라진 로그](/assets/img/posts/redis-cache-aside/cache-hit.png)

*같은 상품을 연속으로 두 번 조회한 결과*
```

기존 예시는 [Redis 글 원본](src/content/posts/spring-boot-redis.md)과 [이미지 파일](public/assets/img/posts/redis-data-structures.png)에서 확인할 수 있습니다.

본문 이미지와 별개로 빌드 시 각 글의 제목, 분류, 날짜를 이용해 **1200 × 630 PNG** 공유 이미지를 만듭니다. 디자인은 [scripts/card.html](scripts/card.html)에서 관리합니다.

## Mermaid 도식

코드 블록 첫 줄에 `mermaid`를 지정합니다. 위 샘플의 `flowchart TD`는 조건에 따른 분기를 보여 줍니다. 서비스 간 요청 순서를 설명할 때는 아래처럼 시퀀스 다이어그램을 사용합니다.

````markdown
```mermaid
sequenceDiagram
    participant API as 상품 API
    participant Cache as Redis
    participant DB as 상품 DB
    API->>Cache: GET product:42
    alt 캐시에 값이 있음
        Cache-->>API: 상품 정보
    else 캐시에 값이 없음
        Cache-->>API: 값 없음
        API->>DB: 상품 42 조회
        DB-->>API: 상품 정보
        API->>Cache: 상품 정보 저장
    end
```
````

- 별도 스크립트를 넣을 필요가 없습니다. [빌드 스크립트](scripts/media.mjs)가 Mermaid 블록을 SVG로 변환합니다.
- 괄호나 콜론이 있는 노드는 `A["요청 처리 (API)"]`처럼 문구를 큰따옴표로 감쌉니다.
- `npm run dev`에서는 도식 소스를 볼 수 있습니다. 최종 SVG는 **`npm run build` 후 `npm run preview`**로 확인합니다.
- 실제 예제는 [HikariCP](src/content/posts/spring-boot-hikaricp.md)와 [CORS](src/content/posts/spring-cors-options.md) 글에 있습니다.

## 미리보기와 발행

### 로컬에서 확인하기

Node.js 24와 npm을 사용합니다. 최종 빌드에는 Chrome과 한글 글꼴도 필요합니다. 저장소 루트에서 실행합니다.

```bash
npm install
npm run dev
```

[공개 글 조회 코드](src/posts.ts)는 개발 서버에서도 `draft: true`인 글을 제외합니다. **내 컴퓨터에서만** `draft: false`로 바꾸고 터미널에 표시되는 주소에서 `/posts/redis-cache-aside/`를 엽니다. 초안으로 커밋하려면 먼저 `draft: true`로 되돌립니다.

개발 서버를 종료한 뒤 다음 명령을 순서대로 실행합니다.

```bash
npm run build
npm test
npm run preview
```

미리보기 주소에서 본문, 이미지, 목차, 시리즈 순서, 검색과 도식을 확인합니다. 공유 이미지는 `dist/og/redis-cache-aside.png`에서 볼 수 있습니다. 빌드 후 `node scripts/offline.mjs`를 실행하면 `offline/index.html`과 `offline/review.html`도 생성됩니다.

### GitHub에 반영하기

1. 공개할 글은 `draft: false`로 설정합니다. **미래 날짜도 즉시 공개**되므로 예약 발행 용도로 `date`를 사용하지 않습니다.
2. 최신 `master`에서 작업 브랜치를 만들고 글, 이미지, 필요한 경우 `src/series.ts`를 함께 커밋합니다. GitHub 웹에서 여러 파일을 편집할 때도 같은 브랜치를 선택합니다.
3. 운영 반영 전 GitHub에서 확인하려면 [Actions](https://github.com/iTiSt-K/iTiSt-K.github.io/actions/workflows/ci.yml)에서 **Run workflow**를 선택하고 **작업 브랜치**를 지정합니다. 결과의 `astro-preview`를 내려받아 `offline/index.html`로 둘러봅니다. `offline/review.html`은 화면 캡처와 공유 이미지, `screens/`는 PC·모바일 캡처입니다.
4. 검토가 끝나면 `master`로 PR을 병합합니다. `master`에 직접 커밋해도 자동 배포됩니다. [워크플로](.github/workflows/ci.yml)에서 `build → deploy → verify`의 성공 여부를 확인하고 운영 주소에서 새 글을 엽니다.

> `master`를 선택해 수동 실행하면 운영 배포까지 진행됩니다. `feature/astro-renewal`은 푸시할 때 미리보기가 자동 생성됩니다. 다른 작업 브랜치는 수동 실행합니다. 공개 저장소에서는 초안의 원문과 첨부 파일도 누구나 볼 수 있습니다.

### 발행 전 확인 목록

- [ ] 제목과 요약이 중복되지 않고 날짜와 공개 여부가 맞습니다.
- [ ] 글 ID, 이미지 경로, 시리즈 순서가 맞고 본문 링크가 열립니다.
- [ ] 최종 빌드에서 표와 코드, Mermaid 도식, 공유 이미지를 확인했습니다.
- [ ] 스크린샷과 예제에서 실제 토큰, 개인정보, 내부 주소를 제거했습니다.

## 운영 참고

- **자동 생성** · 공개 글은 날짜순으로 정렬됩니다. 아카이브, RSS, 사이트맵과 Pagefind 검색 인덱스는 빌드할 때 갱신됩니다. 읽기 시간은 공백 제외 분당 500자로 추정합니다.
- **댓글** · Giscus 앱을 통해 GitHub Discussions의 `Announcements` 카테고리를 사용합니다. 빌드 시작 시 연결 정보를 조회하므로 설정 변경 후 다시 빌드합니다. 오프라인에서는 댓글 요청을 보내지 않습니다.
- **화면 관리** · [대표 글](src/pages/index.astro)과 [About](src/pages/about.astro)은 각각 해당 페이지에서 수정합니다. [과학눈높이](public/science-eye/index.html)는 별도 정적 페이지입니다.
- **배포 검증** · GitHub Actions가 Chrome에서 1440px 및 390px 화면을 검사합니다. 운영에는 `dist/`만 배포하며 배포 후 주요 URL의 응답을 확인합니다.
