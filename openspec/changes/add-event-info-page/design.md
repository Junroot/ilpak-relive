# Design

## Context

저장소에는 아직 코드가 없다(`git ls-files` 결과 0개). 있는 것은 세 가지다.

- 비주얼 시스템: `visual/ILPAK_Visual_Guide.md`, `visual/Reusable_Prompt.txt`, `visual/ILPAK_template.svg`(1080×1350 1차 티저 포스터)
- Google Stitch 입력 키트: `design/stitch/DESIGN.md`, `design/stitch/prompt.md`, `design/stitch/reference.png`
- Stitch 결과: `design/stitch/export/`. 화면 10개가 각각 `code.html`로 들어 있다. 모든 화면은 Tailwind CDN `<script>`로 스타일을 입히고 Google Fonts(IBM Plex Mono, Space Mono)를 불러온다. 쓰인 색은 모두 허용 팔레트 안에 있다(가이드 5색과 템플릿 SVG 색으로 대조함).

Stitch 화면은 두 묶음이다. 첫째, 프롬프트 카피를 그대로 쓴 티저형 화면 `mobile`, `desktop`, `grid_layout`, `split_layout`이 있다. 둘째, 메뉴와 임시 데이터가 들어간 3페이지형 화면 `main_nav`, `mobile_main`, `lineup`, `mobile_lineup`, `timetable_entry`, `mobile_timetable`이 있다. 사용자가 정한 사항은 다음과 같다.

- 메인 페이지는 모바일 `mobile`, 데스크톱 `split_layout` 화면을 따른다.
- 사이트는 메인·라인업·타임테이블 3페이지로 만든다.
- 확정 정보는 2026.12.27 SUN, 19:00 KST, Discord 온라인, 스테이지 두 개(ROOT // CH_01, HASSIUM // CH_02)다.
- 라인업과 시간표는 임시 데이터다. 잠가 두었다가 데이터 파일 하나만 바꾸면 공개되게 한다.

`design/stitch/export/`에는 실제 페스티벌 WONDERLIVET의 타임테이블 포스터 3장(`image_*.png`)도 있다. Stitch에 참고용으로 올린 이미지다.

로컬 Node는 v18.17.1이다. 로컬 headless Chrome(`/Applications/Google Chrome.app`)으로 렌더링할 수 있다. Chrome 창은 최소 너비(약 500px)가 있어서, 390px·360px 화면은 해당 너비의 iframe 안에 넣어야 정확히 렌더링된다.

## Goals / Non-Goals

**Goals:**
- 메인·라인업·타임테이블 세 정적 페이지를 만든다. 메인은 Stitch `mobile`/`split_layout` 디자인을, 나머지 두 페이지는 Stitch 3페이지형 화면의 틀을 따른다.
- 라인업과 시간표는 `content/program.json` 하나로 각각 잠그거나 공개한다. 잠금 상태에서는 임시 데이터가 사이트와 공개 저장소 어디에도 나타나지 않는다.
- 360px 휴대폰부터 데스크톱까지 가로 스크롤 없이 읽히게 한다.
- `main` push 한 번으로 테스트, 빌드, GitHub Pages 배포가 이어지게 한다.

**Non-Goals:**
- 라인업·시간표의 실제 내용 작성. 확정되면 사용자가 `content/program.json`에 넣는다.
- 입장 안내(입장 시각, 채널 이름, 마이크·카메라 안내). Stitch 타임테이블 화면의 `ENTRY_INFO.TXT` 내용은 확정되지 않아 넣지 않는다.
- 공개 상태에 맞춘 티저 시리즈 갱신(터미널 진행률 85%·100%, `TEASER_02` 표기). 별도 change로 다룬다.
- 참석 신청, 카운트다운, JavaScript 상호작용, 다국어.

## Decisions

### D1: 사이트 구조와 URL

빌드 결과물 `dist/`는 다음 구조다. 각 페이지는 폴더 안의 `index.html`이라서 주소가 `/lineup/`처럼 끝난다.

| 경로 | 페이지 |
|---|---|
| `dist/index.html` | 메인 (`/`) |
| `dist/lineup/index.html` | 라인업 (`/lineup/`) |
| `dist/timetable/index.html` | 타임테이블 (`/timetable/`) |
| `dist/assets/styles.css` | 공통 CSS |
| `dist/assets/og-image.png` | 링크 미리보기 이미지 |

모든 페이지 헤더 아래에 내비게이션 `00_MAIN`, `01_LINEUP`, `02_TIMETABLE`을 둔다. 현재 페이지 링크에는 `aria-current="page"`를 붙이고, 채운 녹색 칸(`#70FF9D` 배경, `#030E0A` 글자)으로 표시한다. 형태는 Stitch `main_nav` 헤더 오른쪽의 탭 모양을 따른다.

고르지 않은 안: 한 페이지에 앵커(`#lineup`)로 나누는 방식은 단톡방에서 특정 페이지 링크를 공유하기 어렵고, 페이지별 미리보기도 줄 수 없어 버렸다.

### D2: 정적 생성: content JSON과 의존성 없는 Node 빌드 스크립트

페이지는 손으로 쓴 HTML이 아니라 빌드 스크립트가 만든다.

| 파일 | 역할 |
|---|---|
| `content/event.json` | 확정 사실: `siteUrl`, 스테이지 목록 |
| `content/program.json` | 라인업·시간표 데이터. 지금은 둘 다 빈 배열 |
| `src/render.mjs` | 페이지 생성 함수: `renderMain(ctx)`, `renderLineup(ctx)`, `renderTimetable(ctx)`는 HTML 문자열을, `escapeHtml(text)`는 이스케이프한 문자열을 돌려준다 |
| `src/validate.mjs` | `validateProgram(program, event)`는 오류 메시지 배열을 돌려준다. 오류가 없으면 빈 배열이다 |
| `src/styles.css` | 공통 CSS |
| `src/wordmark.svg` | 템플릿에서 옮긴 워드마크 SVG |
| `src/og-image.png` | 미리보기 이미지 |
| `tools/build.mjs` | `build({ eventPath, programPath, outDir })`는 검증 후 `dist/`를 새로 만들고 `{ pages }`를 돌려준다. 검증 오류가 있으면 `ProgramError`(속성 `errors: string[]`)를 던진다. CLI는 `node tools/build.mjs [--program <path>] [--out <dir>]`이고, 오류가 있으면 한 줄에 하나씩 출력한 뒤 종료 코드 1로 끝난다 |

`content/event.json`의 처음 내용은 다음과 같다. `siteUrl`은 구현 때 `gh api user --jq .login`으로 계정을 확인해 채운다.

```json
{
  "siteUrl": "https://<login>.github.io/ilpak-relive/",
  "stages": [
    { "id": "ROOT", "channel": "CH_01" },
    { "id": "HASSIUM", "channel": "CH_02" }
  ]
}
```

날짜, 시각, 장소, 1차 티저 카피는 바뀌지 않는 확정 카피라서 `src/render.mjs`에 상수로 둔다(D8).

세부 규칙:
- `build()`의 기본값은 `eventPath: "content/event.json"`, `programPath: "content/program.json"`, `outDir: "dist"`이고, 경로는 저장소 루트 기준이다. 반환값 `pages`는 `["index.html", "lineup/index.html", "timetable/index.html"]`이다.
- `build()`는 `outDir`을 지우고 새로 만든다. `src/styles.css`는 `assets/styles.css`로, `src/og-image.png`는 `assets/og-image.png`로 복사한다. `src/wordmark.svg`와 아이콘 SVG(`src/icons/file.svg`, `src/icons/mascot.svg`, `src/icons/cursor.svg`, `src/icons/grid.svg`)는 파일을 읽어 HTML에 인라인으로 넣는다.
- `render*` 함수가 받는 `ctx`는 `{ root, pageUrl, siteUrl, stages, lineup, timetable, lineupLocked, timetableLocked, svgs }`이다. `root`는 `""` 또는 `"../"`, `pageUrl`은 그 페이지의 절대 URL, `svgs`는 인라인 SVG 문자열 묶음이다.
- `escapeHtml`은 `&`, `<`, `>`, `"`, `'`를 모두 바꾸며, 텍스트와 속성 값 양쪽에 쓴다. `content/`에서 온 문자열은 빠짐없이 이 함수를 거친다.
- Actions 배포는 Jekyll을 거치지 않으므로 `.nojekyll`은 만들지 않는다.
- `content/README.md`에는 세 가지를 적는다. `program.json` 형식(D3), "확정된 값만 넣는다, 커밋한 값은 곧 공개된다"는 규칙, 잠금을 푸는 순서(값 입력 → `node --test tests/*.test.mjs` → `main`에 push)다.

빌드와 테스트는 Node 내장 모듈(`node:fs/promises`, `node:path`, `node:url`, `node:test`, `node:assert`)만 쓴다. Node 18에 있는 API만 쓰므로 로컬 v18.17.1과 CI의 Node 22에서 모두 돈다.

고르지 않은 안:
- 페이지에서 JavaScript로 JSON을 불러오는 방식은 "JS 없이 표시" 요구와 맞지 않는다. 잠긴 데이터도 공개 JSON으로 노출된다.
- 세 HTML 파일을 손으로 쓰는 방식은 잠금을 풀 때 여러 파일을 고쳐야 하고, 데이터 검증도 할 수 없다.
- Eleventy·Astro 같은 정적 사이트 생성기는 페이지 3개에 비해 의존성이 크다.

### D3: 잠금·공개 규칙과 데이터 형식

`content/program.json`의 처음 내용은 다음과 같다.

```json
{ "lineup": [], "timetable": [] }
```

- `lineup`이 빈 배열이면 라인업이 잠기고, 항목이 하나라도 있으면 공개된다. `timetable`도 같은 규칙을 따르며, 두 잠금은 서로 독립이다.
- 라인업 항목: `{ "name": string, "stage": string, "file"?: string }`. 라인업에는 세션 제목이나 시각을 넣지 않는다. 그 정보는 시간표에 속하고, 라인업만 공개됐을 때 새어 나가면 안 된다.
- 시간표 항목: `{ "start": "HH:MM", "end": "HH:MM" | "HH:MM+", "stage": string, "title": string, "name"?: string }`. `name`(출연자)은 라인업이 공개된 뒤에만 넣을 수 있다. 라인업이 빈 배열인데 `name`이 있으면 검증이 실패한다(D4). 공개 저장소에서는 데이터 파일에 들어간 값이 곧 공개되므로, 화면에서 숨기는 대신 입력 단계에서 막는다.

잠금 상태의 렌더링은 다음과 같다.

| 위치 | 라인업 잠금 | 라인업 공개 |
|---|---|---|
| 메인 `LINEUP.EXE` 창 | `[???]` / `ACCESS LOCKED` (1차 티저 그대로) | `[N ACTS]` / `ACCESS GRANTED`. N은 항목 수이고, 창 전체가 `lineup/` 링크다 |
| 라인업 페이지 | `LINEUP.EXE` 창에 `[???]` / `ACCESS LOCKED` | 파일 순서대로 카드를 보여준다. 카드에는 제목 표시줄(`file`, 없으면 `name`), 이름, 스테이지 라벨(`ROOT // CH_01`)이 들어간다 |

| 위치 | 시간표 잠금 | 시간표 공개 |
|---|---|---|
| 타임테이블 페이지 | 스테이지 열 머리(`ROOT // CH_01`, `HASSIUM // CH_02`) 아래에 `TIMETABLE.SYS` 창 `[???]` / `ACCESS LOCKED` | `start` 순으로 정렬한 표. 시간 열과 스테이지 두 열로 이루어지고, 칸에는 `HH:MM–HH:MM`, `title`, `name`이 들어간다. 900px 미만에서는 시각순 목록으로 바뀌고 각 항목에 스테이지 라벨이 붙는다 |

렌더링 세부 규칙:
- 라인업 카드에서 `file`이 없으면 제목 표시줄에 `name`을 쓰고, 순서는 파일 순서다.
- 메인 `LINEUP.EXE` 창의 N은 `lineup` 항목 수이고, 1이어도 `[1 ACTS]`로 쓴다. 문구 형식을 하나로 고정하기 위해서다.
- 시간표 칸의 `name` 줄은 항목에 `name`이 있을 때만 그린다.
- 시간표 표는 서로 다른 `start` 값마다 한 행이고, `start` 오름차순이다(`HH:MM` 문자열 비교). 각 행의 스테이지 칸에는 그 시각·그 스테이지의 항목을 파일 순서대로 쌓는다. 여러 행에 걸치는 칸은 만들지 않는다.
- 시각 표기는 `start–end`(en dash)이고 `+`는 그대로 둔다(예: `23:25–24:00+`).
- 900px 미만 목록은 `start` 오름차순, 같은 시각이면 `event.json`의 스테이지 순서다.

임시 데이터는 `content/program.json`에 넣지 않는다. 확정된 값만 넣어 커밋한다. 저장소가 공개라서, 커밋된 값은 페이지가 잠겨 있어도 git 기록으로 노출된다. 이 규칙은 `content/README.md`에 적는다.

고르지 않은 안: `"locked": true` 같은 플래그를 따로 두는 방식은 데이터는 있는데 잠긴 상태를 만들 수 있다. 공개 저장소에서는 그 데이터가 그대로 보이므로 버렸다.

### D4: 데이터 검증과 빌드 실패

`validateProgram`은 다음을 검사하고, 오류마다 `program.json lineup[2].stage: "MAIN" is not one of ROOT, HASSIUM` 형식의 메시지를 만든다.

- 최상위 키는 `lineup`, `timetable`만 허용하고, 둘 다 배열이어야 한다.
- 항목의 키는 D3 형식에 있는 것만 허용한다. 오타를 잡기 위해서다.
- `stage`는 `event.json`의 스테이지 `id` 중 하나여야 한다.
- `start`는 `00:00`–`23:59` 범위의 `HH:MM`이어야 한다. `end`는 `00:00`–`24:00` 범위의 `HH:MM`이고, 뒤에 `+`가 붙을 수 있다. `end`는 `start`보다 늦어야 한다.
- `name`, `title`, `file`은 앞뒤 공백을 뺀 길이가 1–48자인 문자열이어야 한다.
- 모든 문자열에 한글(U+1100–U+11FF, U+3130–U+318F, U+AC00–U+D7AF)이 없어야 한다.
- `lineup`이 빈 배열이면 `timetable` 항목에 `name`이 없어야 한다. 메시지는 `program.json timetable[0].name: performer names need a published lineup (lineup is empty)`이다.

`event.json`도 검사한다. `siteUrl`은 `new URL()`로 파싱되어야 하고(자리표시자 `<login>`이 남아 있으면 여기서 실패한다), `https://`로 시작하고 `/`로 끝나야 한다. `stages`는 `id`와 `channel`을 가진 항목 하나 이상의 배열이어야 한다. 오류가 하나라도 있으면 `dist/`를 쓰지 않고 실패한다.

메시지 형식은 `<파일> <경로>: <문제>`다. 파일 이름은 `program.json` 또는 `event.json`이고, 경로는 `lineup[2].stage`, `timetable[0].end`, `stages[1].id`처럼 쓰며, 최상위 문제는 `(root)`로 쓴다.
- 파일이 없으면 `program.json: file not found at <path>`를 낸다.
- JSON 파싱에 실패하면 `program.json: invalid JSON (<파서 메시지>)`를 낸다.
- 길이 제한은 앞뒤 공백을 뺀 값에 적용하고, 렌더링에도 뺀 값을 쓴다.
- `24:00+`는 허용한다. `end` 비교는 `+`를 떼고 분으로 바꿔 한다(`24:00` = 1440).
- 중복 항목과 비어 있는 스테이지 열은 오류가 아니다. CI에서는 이 실패가 배포 단계 전에 일어난다(D13).

### D5: 메인 페이지 레이아웃

구조와 간격은 Stitch 화면을 따른다. 간격 토큰은 `design/stitch/export/ilpak_re_live_2026_design_system.md`의 값(4·8·16·24·32·48px)을 CSS 변수로 옮긴다.

- 900px 미만은 Stitch `mobile`을 따른다. 최대 너비 390px 한 열에 좌우 여백 16px이다. 순서는 헤더, 내비게이션, 슬로건, 워드마크, 부제, CRT와 키보드, 두 창(12칸 그리드 안에서 높이를 엇갈리게), 파일 아이콘 2열 그리드, 날짜 블록, 배너, 엔딩 카피다. 날짜는 36px, 시간·장소 줄은 18px, 초대 안내는 16px이다.
- 900px 이상은 Stitch `split_layout`을 따른다. 최대 너비 1080px 컨테이너 안의 12칸 그리드다. 왼쪽 5칸에 슬로건, 워드마크, 부제, 구분선, 날짜(64px), 시간·장소 줄(22px), 초대 안내, 배너를 두고, 오른쪽 7칸에 CRT, 두 창(2열), 파일 아이콘 박스를 둔다. 엔딩 카피는 전체 너비 푸터다.
- 시간·장소 줄은 `19:00 KST //` 뒤에서만 줄이 바뀌게 두 덩어리로 나눈다(`<span>` 두 개, 덩어리 안에서는 `white-space: nowrap`). Stitch 모바일 화면에서는 `ONLINE ON / DISCORD`처럼 단어 중간에서 바뀌었다.
- 배경은 `#030E0A` 위에 `#123921` 방사형 그라디언트, 2px 도트 패턴, 아래쪽 원근 격자 SVG, 뷰포트 네 모서리의 고정 프레임으로 이루어진다.
- 변환 방법: 구현자는 두 Stitch `code.html`의 요소 트리를 그대로 옮기고, 각 요소의 Tailwind 클래스를 같은 값의 CSS 규칙으로 바꾼다. 예를 들어 `gap-gutter-lg`는 `gap: var(--gutter-lg)`(24px)가 되고, `grid-cols-12`는 `grid-template-columns: repeat(12, 1fr)`가 된다. CRT 키 그리드, 두 창의 엇갈림, 파일 아이콘 박스, 내비게이션 탭의 수치도 이 방법으로 옮긴다. 완료 기준은 수치 목록이 아니라, 같은 너비에서 찍은 스크린숏을 Stitch 화면과 나란히 비교했을 때의 일치다(D14).

### D6: 라인업·타임테이블 페이지 레이아웃

두 페이지는 같은 틀을 쓴다. 틀은 헤더, 내비게이션, 페이지 제목, 부제, 본문 창, 스테이지 표시, 푸터 순서다. 틀은 Stitch `mobile_lineup`/`lineup`, `mobile_timetable`/`timetable_entry` 화면의 머리와 푸터 구성을 따르고, 본문에는 Stitch의 임시 데이터를 쓰지 않는다.

- 라인업: 제목 `ARTIST LINEUP`(Space Mono 700), 부제 `2 DISCORD STAGES`, 스테이지 라벨 두 개, 본문(D3)
- 타임테이블: 제목 `TIMETABLE`, 부제 `2026.12.27 SUN // 19:00 KST // DISCORD`, 스테이지 열 머리, 본문(D3)
- 페이지 제목은 모바일 36px, 데스크톱 64px이다. 본문 창은 메인의 창과 같은 컴포넌트를 키운 모양이다. 테두리는 `#65AD79`, 제목 표시줄은 `#65AD79` 배경에 `#030E0A` 글자, 본문은 `#071D10`이다.

### D7: Stitch 코드의 변환 방식과 그래픽 출처

Stitch HTML을 그대로 배포하지 않는다. 구조와 수치만 옮겨 `src/render.mjs` 템플릿과 `src/styles.css`로 다시 쓴다.

- Tailwind CDN을 제거하고 직접 쓴 CSS로 바꾼다. CDN은 브라우저에서 JavaScript로 CSS를 만들기 때문에 "JS 없이 표시" 요구와 맞지 않고, 처음 그릴 때 스타일 없는 화면이 잠깐 보인다. Tailwind CLI 빌드는 npm 의존성이 생겨 버렸다.
- 워드마크는 `visual/ILPAK_template.svg`의 `#pixel_wordmark` 그룹을 좌표 그대로 `src/wordmark.svg`(`viewBox="0 0 660 321"`)로 옮겨 `<h1>` 안에 인라인으로 넣는다. 같은 `<h1>`에 시각적으로 숨긴 텍스트 `ILPAK RE:LIVE 2026`을 둔다. 가이드의 커스텀 레터링을 정확히 지키기 위해서다. Stitch가 직접 만든 픽셀 글자는 쓰지 않는다.
- CRT와 키보드는 Stitch의 HTML/CSS 구조(테두리 상자와 키 그리드)를 따르고, 터미널 글자는 HTML 텍스트로 둔다. 템플릿의 SVG CRT를 쓰면 휴대폰에서 터미널 글자가 9px 정도로 줄어들어 읽을 수 없다.
- 파일 아이콘, 소형 캐릭터, 커서, 원근 격자는 템플릿 SVG 경로를 좌표 그대로 옮긴 파일로 만든다.

  | 파일 | 원본 | viewBox | 화면 크기 | 색 |
  |---|---|---|---|---|
  | `src/icons/file.svg` | `#file_dfs`의 `path` | `0 0 32 38` | 24×28px | 선 `#91C7A0`, 굵기 3 |
  | `src/icons/mascot.svg` | `#mascot_placeholder`의 두 `path` | `0 0 40 36` | 28×25px | `#C7F6D1`, `#173922` |
  | `src/icons/cursor.svg` | `#cursor`의 `path` | `-2 -2 50 56` | 24×28px | 면 `#D5FFE0`, 선 `#173922` |
  | `src/icons/grid.svg` | `#background` 격자 `path` 묶음을 y 810–1350 구간으로 옮긴 것 | `0 0 1080 540` | 페이지 아래쪽 전체 너비, `preserveAspectRatio="xMidYMin slice"` | 선 `#245437`, 굵기 2, `opacity: .8` |

  아이콘 위치는 Stitch 화면의 배치를 따른다(D5).

### D8: 카피

메인 페이지는 가이드 7절의 1차 티저 확정 카피를 그대로 쓴다. 전체 목록은 다음과 같다. 테스트는 HTML 엔티티를 풀어(`&gt;` → `>`) 대조한다.

| 위치 | 확정 카피 |
|---|---|
| 헤더 | `ILPAK PRESENTS`, `TEASER_01 // REBOOT` |
| 슬로건 | `BEYOND THE GROUP CHAT` |
| 워드마크 | `ILPAK` / `RE:LIVE` / `2026` (도형. 텍스트는 `<h1>`의 숨김 텍스트 `ILPAK RE:LIVE 2026`) |
| 부제 | `YEAR-END REUNION FESTIVAL` |
| CRT 터미널 | `ILPAK_OS v2026.12`, `> SYSTEM REBOOT...`, `> MOUNTING 2026 ARCHIVE...`, `> BRAINROT.DAT: LOADED`, `> POLITICAL_FILTER: DISABLED`, `> SANITY_CHECK: FAILED`, `RESTORING ANNUAL LORE...`, 10칸 중 7칸이 찬 진행률 막대, `70%` |
| 아카이브 창 | `2026_ARCHIVE`, `×`, `RAMGAK_ERR.LOG`, `DR_HASHUM.PHD`, `ROOT_NOMAT.EXE`, `3 FILES // RESTRICTED` |
| 잠긴 창 | `LINEUP.EXE`, `×`, `[???]`, `ACCESS LOCKED` |
| 보조 파일 | `dfs.exe`, `NCMBAE.DAT`, `JEUNGKAL.SYS`, `OSHI_LIST.JSON`, `GRADUATION_DENIED.LOG`, `XX_MIN_LATER.LOL`, `CHIIKAWA.BMP` |
| 날짜·공지·엔딩 | `2026.12.27 SUN`, `MORE INFO COMING SOON`, `NO GRADUATION FROM ILPAK.` |

새로 넣는 문자열은 아래 표가 전부다. 두 표에 없는 문구는 넣지 않는다.

| 위치 | 문자열 |
|---|---|
| 모든 페이지 내비게이션 | `00_MAIN`, `01_LINEUP`, `02_TIMETABLE` |
| 메인 날짜 아래 | `19:00 KST // ONLINE ON DISCORD`, `INVITE LINK: CHECK THE GROUP CHAT` |
| 모든 페이지 푸터 | `NO GRADUATION FROM ILPAK.`, `2026.12.27 SUN // 19:00 KST // DISCORD` |
| 라인업 페이지 | `ARTIST LINEUP`, `2 DISCORD STAGES`, `ROOT // CH_01`, `HASSIUM // CH_02`, `LINEUP.EXE`, `×`, `[???]`, `ACCESS LOCKED` |
| 타임테이블 페이지 | `TIMETABLE`, `2026.12.27 SUN // 19:00 KST // DISCORD`, `ROOT // CH_01`, `HASSIUM // CH_02`, `TIMETABLE.SYS`, `×`, `[???]`, `ACCESS LOCKED`, 공개 시 시간 열 머리 `TIME (KST)` |
| 메인 `LINEUP.EXE` 창(라인업 공개 시) | `[N ACTS]`, `ACCESS GRANTED` |
| `<title>` | `ILPAK RE:LIVE 2026`, `LINEUP // ILPAK RE:LIVE 2026`, `TIMETABLE // ILPAK RE:LIVE 2026` |
| `og:title` | 각 페이지의 `<title>`과 같다 |
| `og:description` | `2026.12.27 SUN 19:00 KST // ONLINE ON DISCORD` |

헤더는 모든 페이지에서 왼쪽 `ILPAK PRESENTS`, 오른쪽 `TEASER_01 // REBOOT`를 유지하고, 내비게이션은 헤더 선 아래 줄에 둔다. Stitch `main_nav`는 헤더 오른쪽을 내비게이션으로 바꿨지만, 그렇게 하면 확정 카피인 `TEASER_01 // REBOOT`가 사라진다.

### D9: 공개 범위 보호

- Discord 초대 URL은 페이지에 넣지 않는다. GitHub Pages는 누구나 열 수 있어서, 초대 URL을 올리면 동창이 아닌 사람도 서버에 들어올 수 있다.
- 모든 페이지에 `<meta name="robots" content="noindex, nofollow">`를 넣는다. 동창 내부 밈 파일명이 검색 결과에 노출되지 않게 하려는 것이다.
- `.gitignore`로 공개 저장소에서 제외할 것은 다음과 같다.
  ```
  dist/
  .DS_Store
  design/stitch/export/*
  !design/stitch/export/ilpak_re_live_2026_design_system.md
  !design/stitch/export/ilpak_re_live_2026_mobile/
  !design/stitch/export/ilpak_re_live_2026_split_layout/
  ```
  임시 라인업·시간표가 든 Stitch 화면 6개와 쓰지 않는 화면 2개(`desktop`, `grid_layout`)는 로컬에만 둔다. 제3자 포스터 이미지와 중복 참고 이미지도 로컬에만 둔다. 실제 페스티벌 포스터는 저작권이 있는 홍보물이고, 가이드 5절도 실제 원더리벳 로고 사용을 금지한다.

### D10: 링크 미리보기

- 세 페이지 모두 `og:title`, `og:description`, `og:image`, `og:url`, `og:type`(`website`)을 넣는다. `og:url`은 `siteUrl`에 페이지 경로(`""`, `lineup/`, `timetable/`)를 붙인 값이다. `og:image`는 `siteUrl + "assets/og-image.png"`이다.
- 미리보기 이미지는 세로 포스터(4:5)가 아니라 1200×630(1.91:1) 카드로 따로 만든다. 카카오톡 등은 미리보기를 가로형 비율로 잘라서, 세로 포스터를 쓰면 워드마크나 날짜가 잘린다.
- 카드는 배경, 워드마크, `2026.12.27 SUN`, `19:00 KST // ONLINE ON DISCORD`만 담는다.
- 카드 구성은 1200×630 한 장이다. 배경은 사이트와 같은 그라디언트와 도트에 네 모서리 프레임을 더한다. 가운데 한 열에 워드마크(너비 560px), 날짜(Space Mono 700, 64px, `#70FF9D`), 시간·장소 줄(Space Mono 700, 30px, `#D5FFE0`)을 세로로 놓는다.
- `tools/og-card.html`은 커밋하는 원본이다. 워드마크 SVG를 인라인으로 담고 Google Fonts를 불러온다(렌더링 때 네트워크 필요). `tools/render-og.sh`가 `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --virtual-time-budget=5000 --window-size=1200,630 --screenshot=src/og-image.png file://<repo>/tools/og-card.html`을 실행한다. 결과 `src/og-image.png`도 커밋한다.
- 카드는 Chrome 최소 창 너비(약 500px)보다 넓어서 iframe이 필요 없다. CI는 카드를 다시 렌더링하지 않는다. 테스트는 `src/og-image.png`의 PNG 서명과 IHDR 크기(1200×630)를 확인한다.

### D11: 폰트와 애니메이션

- Google Fonts에서 IBM Plex Mono(400, 500, 600, 700)와 Space Mono(700)를 `display=swap`으로 불러온다. Stitch 화면과 같은 조합이다. 대체 서체는 `"DejaVu Sans Mono", Menlo, monospace`다.
- 애니메이션은 메인 CRT 터미널에만 둔다. 일곱 줄(`ILPAK_OS v2026.12`부터 `RESTORING ANNUAL LORE...`까지)과 진행률 막대가 0.25초 간격으로 한 번씩 나타난다. 애니메이션 시작 전 상태만 투명하게 두는 방식(`animation-fill-mode: backwards`)이라, 애니메이션이 돌지 않는 환경에서는 처음부터 보인다. `@media (prefers-reduced-motion: reduce)`에서는 `animation: none`으로 끈다. 반복 애니메이션, 글리치, 깜빡임은 넣지 않는다.

### D12: 하위 경로에서도 깨지지 않는 링크

GitHub Pages 프로젝트 사이트는 `/ilpak-relive/` 아래에 놓이므로 사이트 내부 링크와 자원 경로는 모두 상대 경로로 만든다. 메인은 `./`, `lineup/`, `timetable/`, `assets/styles.css`를 쓰고, 하위 페이지는 `../`, `../lineup/`, `../timetable/`, `../assets/styles.css`를 쓴다. `render*` 함수가 `ctx.root`(`""` 또는 `"../"`)를 받아 이 접두사를 붙인다. `/`로 시작하는 절대 경로는 `/ilpak-relive/`를 빠뜨리게 되므로 쓰지 않는다.

### D13: 배포

`.github/workflows/pages.yml`은 `main` push와 수동 실행(`workflow_dispatch`)에서 돈다.

1. `build` job: `actions/checkout@v4`, `actions/setup-node@v4`(Node 22), `node --test tests/*.test.mjs`, `node tools/build.mjs`, `actions/upload-pages-artifact@v3`(`path: dist`)를 차례로 실행한다.
2. `deploy` job: `needs: build`, `actions/deploy-pages@v4`를 실행한다. 권한은 `pages: write`와 `id-token: write`이고, 동시 실행은 `concurrency: pages`로 하나만 허용한다.

테스트나 검증이 실패하면 `deploy` job이 돌지 않는다. 저장소는 사용자 GitHub 계정의 공개 저장소 `ilpak-relive`다. 무료 플랜의 GitHub Pages는 공개 저장소에서만 동작한다. 저장소 생성, 첫 push, Pages 소스를 GitHub Actions로 설정하는 일은 구현 단계에서 사용자 확인을 받은 뒤 한다.

### D14: 테스트 전략

`node --test tests/*.test.mjs`로 돈다. 각 테스트는 `build()`를 임시 폴더(`fs.mkdtemp`)에 실행하고 결과 HTML을 텍스트로 검사한다.

- `tests/site.test.mjs`는 실제 `content/event.json`과 잠긴 픽스처 `tests/fixtures/program-locked.json`(`{"lineup":[],"timetable":[]}`)으로 빌드한다. 실제 `content/program.json`을 쓰지 않으므로, 사용자가 라인업·시간표를 채워도 이 테스트의 결과는 바뀌지 않는다. 실제 `program.json`은 같은 파일의 별도 테스트가 `validateProgram`을 통과하는지만 확인하고, CI의 `node tools/build.mjs`가 실제 데이터로 빌드한다. 검사 항목은 가이드 7절 카피, D8 문자열, `<h1>`·`<title>`의 행사명, 한글 부재, `discord.gg`·`discord.com/invite` 부재, 세 페이지 모두 `<script>` 부재, 색 규칙(아래), 네 OG 태그와 페이지별 `og:url`, robots 메타, 내비게이션의 `aria-current`, `/`로 시작하는 내부 `href`·`src` 부재, 잠금 표시와 출연자 이름 부재, `prefers-reduced-motion` 블록, `src/og-image.png`의 PNG 서명과 1200×630 크기를 검사한다.
- 색 규칙은 `dist/`의 HTML·CSS(인라인 SVG 포함)에 적용한다.
  - 모든 16진수 색을 뽑는다. 3자리는 6자리로 펼치고 8자리는 앞 6자리만 비교한다. 대문자로 바꾼 값이 허용 목록에 있어야 한다.
  - 허용 목록은 가이드 5색과, 테스트 실행 때 `visual/ILPAK_template.svg`에서 뽑은 색의 합집합이다. 지금 기준으로 `#030E0A #103924 #70FF9D #38754D #D5FFE0 #123921 #10351D #071B10 #071D10 #173B26 #173922 #1B3C28 #244832 #245437 #254C33 #31513B #31573B #507E5E #527E60 #65AD79 #709A79 #91C7A0 #C7F6D1`이다.
  - `rgb(`, `rgba(`, `hsl(`, `hsla(`, `hwb(`, `lab(`, `lch(`, `oklch(`, `color(`는 없어야 한다.
  - 색 속성(`color`, `background`, `background-color`, `border`, `border-*-color`, `outline`, `fill`, `stroke`, `stop-color`)의 값에는 흔한 색 이름(`white`, `black`, `red`, `green`, `blue`, `gray`, `grey`, `purple`, `pink`, `orange`, `yellow`, `cyan`, `magenta`)이 없어야 한다.
  - `transparent`, `currentColor`, `none`, `inherit`는 허용한다. 반투명은 `opacity` 속성으로만 낸다.
- `tests/unlock.test.mjs`는 `tests/fixtures/` 데이터로 빌드한다. 라인업만 공개, 시간표만 공개, 둘 다 공개, HTML 특수문자가 든 이름의 이스케이프를 검사한다. 픽스처는 다음과 같다.
  - `tests/fixtures/event.json`: `siteUrl`이 `https://example.github.io/ilpak-relive/`이고, 스테이지는 실제와 같다
  - `program-lineup-only.json`: 출연자 3명. 메인 창은 `[3 ACTS]`·`ACCESS GRANTED`이고 `[???]`·`ACCESS LOCKED`가 없다. 나머지 7절 카피는 그대로 있다. 타임테이블 페이지는 잠긴 상태다
  - `program-timetable-only.json`: `name` 없는 세션 2개. 타임테이블 페이지에 시간대와 제목이 보이고, 라인업 페이지와 메인 창은 잠긴 상태다
  - `program-full.json`: `24:00+`를 담은 항목을 포함한다
  - `program-escape.json`: 이름이 `<b>A&B "Q"</b>`이다
  - 모든 픽스처 빌드에서, 잠긴 쪽 정보(라인업 잠금이면 출연자 이름, 시간표 잠금이면 세션 제목과 `HH:MM–` 시간대)가 세 페이지 어디에도 없는지 확인한다
- `tests/validate.test.mjs`: D4의 각 오류 경우가 `<파일> <경로>: <문제>` 형식의 메시지를 내는지, `build()`가 `ProgramError`를 던지고 `outDir`을 만들지 않는지 검사한다. 픽스처는 테스트 안에 객체로 둔다.
- 레이아웃 검사(로컬 전용, CI 제외)는 headless Chrome이 필요해서 CI에서 돌리지 않는다. 구현 작업의 완료 조건으로 로컬에서 실행한다.
  - `tools/layout-check.sh`는 저장소 루트에서 `python3 -m http.server 8765 --bind 127.0.0.1`을 띄운다. 그다음 headless Chrome `--dump-dom --virtual-time-budget=10000`으로 `http://127.0.0.1:8765/tests/layout/harness.html`을 연다.
  - harness는 `/dist/index.html`, `/dist/lineup/index.html`, `/dist/timetable/index.html`을 너비 360·390·1280px, 높이 2400px iframe에 띄운다. 그다음 `<pre id="result">`에 `{"results":[{"page","width","scrollWidth","clientWidth","fonts":{"date","time","venue"}}],"pass":bool}`를 쓴다.
  - `pass` 조건은 두 가지다. 모든 경우에 `scrollWidth <= clientWidth`이고, 360px 메인의 세 글자 크기가 모두 16 이상이어야 한다.
  - 스크립트는 결과를 `python3 -I`로 파싱해 `pass`이면 종료 코드 0, 아니면 1을 낸다.
  - `data-check="date"`는 날짜 요소에, `data-check="time"`은 `19:00 KST`를 감싼 `<span>`에, `data-check="venue"`는 `ONLINE ON DISCORD`를 감싼 `<span>`에 붙인다.
  - harness의 스크립트는 테스트 전용이고 배포되지 않는다.
- 시각 비교: 같은 너비의 iframe으로 `dist/` 페이지와 Stitch `mobile`/`split_layout` 화면을 찍어 나란히 보고 어긋난 곳을 고친다.

### D15: 공개 저장소에 올리는 범위와 첫 push 순서

공개 저장소에 올리는 것은 다음과 같다.
- 사이트 소스: `content/`, `src/`, `tools/`, `tests/`, `.github/`, `.gitignore`
- 원본 자료: `visual/` 세 파일. 페이지가 이미 같은 카피와 그래픽을 공개한다
- Stitch 키트: `design/stitch/`의 키트 파일과 D9에서 허용한 export 3개
- OpenSpec 문서: `openspec/`
- OpenSpec이 설치한 스킬: `.claude/skills/`, `.agents/skills/`

`.claude/settings.local.json`과 `.openspec-powers/`는 이미 `.git/info/exclude`로 빠져 있다.

순서는 다음과 같다.
1. 구현을 로컬에서 끝낸다.
2. `git status --ignored`로 제외 목록을 확인하고, 올라갈 파일 목록을 사용자에게 보여 확인을 받는다.
3. 커밋한다.
4. `gh repo create ilpak-relive --public --source . --push`로 저장소를 만들고 push한다.
5. `gh api -X POST repos/<login>/ilpak-relive/pages -f build_type=workflow`로 Pages 소스를 설정한다.
6. 워크플로를 실행한다.

2–5는 모두 사용자 확인 뒤에 한다.

## Impact Map

이 change 밖에서 같은 상태를 읽거나 쓰는 기존 코드는 없다(저장소에 코드가 없음). 아래 표는 이 change가 만드는 진입점과, 결과물을 읽는 외부 시스템이다.

| Entry point | State touched | Relation to this change | Action | Decisions |
|---|---|---|---|---|
| 사람이 직접 하는 `content/program.json` 편집과 push | `content/program.json` 쓰기 | 잠금 해제의 유일한 입력. 공개 저장소라서 커밋한 값은 곧 공개된다 | 확정값만 넣는다(`content/README.md`에 규칙 명시). 잘못된 값은 빌드에서 막는다 | D3, D4 |
| CLI `node tools/build.mjs` (이 change가 만듦) | `content/*.json`, `src/*` 읽기, `dist/` 쓰기 | 새 진입점 | 검증 후에만 `dist/`를 새로 쓴다 | D2, D3, D4, D12 |
| GitHub Actions `pages.yml` (`main` push, 수동 실행) | 테스트·빌드 실행, Pages 배포 | 새 진입점 | 테스트·검증 실패 시 배포 중단 | D4, D13 |
| HTTP GET `/`, `/lineup/`, `/timetable/` (GitHub Pages) | `dist/` 읽기 | 새 페이지 | 상대 경로, JS 없음 | D1, D5, D6, D7, D12 |
| 링크 미리보기 크롤러 (카카오톡 등, 외부) | OG 메타, `assets/og-image.png` 읽기 | 페이지별 미리보기 | 절대 URL 제공 | D10 |
| 검색 엔진 크롤러 (외부) | 세 페이지 읽기 | 색인 대상이 될 수 있음 | `noindex, nofollow` | D9 |
| `git push` (공개 저장소) | 저장소 파일 쓰기 | 임시 데이터와 제3자 이미지 노출 위험 | `.gitignore`로 제외하고, 첫 push 전에 올라갈 목록을 사용자에게 확인받는다 | D9, D15 |

How found: `git ls-files`(0개). `find . -type f -not -path './.git/*' -not -path './.claude/*' -not -path './.agents/*'`로 나온 파일은 `visual/` 3개, `design/stitch/` 키트와 export, `openspec/` 문서, `.openspec-powers/state.json`뿐이다. `grep -rIl --exclude-dir=.git --exclude-dir=openspec -e 'program\.json' -e 'event\.json' -e 'dist/' .`는 결과가 없었다. `*.js`, `*.mjs`, `*.ts`, `*.py`, `*.yml`, `package.json`을 찾으면 `openspec/` 설정 파일만 나온다.

## Reuse Map

| Existing code | How it is reused |
|---|---|
| `visual/ILPAK_template.svg` `#pixel_wordmark` | 좌표 그대로 `src/wordmark.svg`로 옮겨 워드마크로 쓴다(D7) |
| `visual/ILPAK_template.svg` `#file_dfs`, `#mascot_placeholder`, `#cursor`, `#background` 격자 | 파일 아이콘, 소형 캐릭터, 커서, 원근 격자 SVG 경로 |
| `visual/ILPAK_template.svg`의 색 값 | 테스트가 실행 때 뽑아 허용 색 목록으로 쓴다(D14) |
| `design/stitch/export/ilpak_re_live_2026_mobile/code.html` | 900px 미만 메인 구조, 간격, 글자 크기, CRT·창 HTML 구조(D5, D7) |
| `design/stitch/export/ilpak_re_live_2026_split_layout/code.html` | 900px 이상 메인의 12칸 그리드 구조(D5) |
| `design/stitch/export/ilpak_re_live_2026_main_nav/code.html` (로컬 전용) | 내비게이션 탭 모양(D1) |
| `design/stitch/export/ilpak_re_live_2026_{lineup,mobile_lineup,timetable_entry,mobile_timetable}/code.html` (로컬 전용) | 라인업·타임테이블 페이지의 머리·푸터 틀과 공개 상태 카드·표 모양. 데이터는 쓰지 않는다(D3, D6) |
| `design/stitch/export/ilpak_re_live_2026_design_system.md` | 간격·글자 크기 토큰(D5) |
| Node `node:test`, `node:assert`, `node:fs/promises` | 테스트와 빌드 |
| 로컬 headless Chrome | 미리보기 카드 렌더링, 레이아웃 검사, 시각 비교 |

## Risks / Trade-offs

- [Stitch HTML을 CSS로 옮기며 디자인이 어긋남] → 같은 너비 iframe 스크린숏을 Stitch 화면과 나란히 비교한다(D14).
- [임시 데이터가 `content/program.json`에 커밋되어 git 기록으로 노출됨] → 확정값만 넣는 규칙을 `content/README.md`에 적는다. 임시 데이터가 든 Stitch 화면은 `.gitignore`로 막는다(D9). 이미 푸시된 기록은 지울 수 없으므로 첫 push 전에 `git status`로 다시 확인한다.
- [라인업이 잠긴 동안 시간표 `title`에 출연자 이름을 직접 적으면 검증이 막지 못함] → 자유 문장 안의 이름은 기계적으로 가려낼 수 없다. 그래서 "라인업 공개 전에는 세션 제목에 이름을 쓰지 않는다"는 규칙을 `content/README.md`에 적고 받아들인다.
- [카카오톡이 미리보기를 캐시해 수정이 늦게 반영됨] → 이미지를 바꿀 때는 파일 이름을 바꾸거나 카카오 개발자 도구의 캐시 초기화를 쓴다.
- [Google Fonts를 못 불러오면 대체 서체로 글자 폭이 달라짐] → 레이아웃 검사를 대체 서체 기준으로도 통과하도록 긴 문자열에 줄바꿈 지점을 둔다(D5).
- [로컬 Node 18과 CI Node 22의 차이] → Node 18에 있는 내장 API만 쓰고, CI도 같은 테스트를 돌린다(D2, D13).
- [`siteUrl`의 계정 이름이 아직 정해지지 않음] → 구현 때 `gh api user --jq .login`으로 채우고, 형식은 빌드가 검사한다(D4).

## Review Focus

- RF1: 라인업만 채우고 시간표는 빈 배열로 빌드 → 라인업 페이지와 메인 `LINEUP.EXE` 창(`[N ACTS]`/`ACCESS GRANTED`)은 공개 상태가 되고, 타임테이블 페이지는 계속 `[???]`/`ACCESS LOCKED`이며, 세션 제목이나 시간대가 어디에도 나타나지 않는다. 반대로 시간표만 채우면 라인업 쪽은 잠긴 채 남는다.
- RF2: `program.json`에 `"stage": "MAIN"`, `"start": "7:00"`, `"end"`가 `start`보다 이른 값, 빈 `name`, 한글 `title`, 알 수 없는 키, 라인업이 빈 상태에서 `name`이 든 시간표 항목 중 하나가 있음 → 빌드가 종료 코드 1로 실패하고, 메시지가 `lineup[i].field` 형식으로 위치를 알려 주며, `dist/`가 만들어지지 않는다.
- RF3: 360px 너비에서 가장 긴 문자열(`GRADUATION_DENIED.LOG`, `19:00 KST // ONLINE ON DISCORD`, `2026.12.27 SUN // 19:00 KST // DISCORD`)이 들어간 세 페이지 → 가로 스크롤이 없고, 시간·장소 줄은 `//` 뒤에서만 줄이 바뀐다.
- RF4: 사이트가 `/ilpak-relive/` 하위 경로에 배포된 상태에서 하위 페이지의 내비게이션과 CSS 요청 → 모두 `/ilpak-relive/...`로 해석되어 404가 없다.
- RF5: 출연자 이름에 `<`, `&`, `"`가 들어간 데이터 → 페이지에 글자 그대로 보이고 HTML 구조가 깨지지 않는다.
