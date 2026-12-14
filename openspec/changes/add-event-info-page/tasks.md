# Tasks

## Global Constraints

- 모든 명령은 저장소 루트에서 실행한다. 테스트 명령은 `node --test tests/*.test.mjs`이다.
- JavaScript는 ES 모듈(`.mjs`)로 쓰고, Node 내장 모듈(`node:fs/promises`, `node:path`, `node:url`, `node:test`, `node:assert`)만 쓴다. `package.json`과 npm 의존성은 만들지 않는다.
- Node 18(로컬 v18.17.1)에 있는 API만 쓴다. CI는 Node 22로 같은 테스트를 돌린다.
- 배포물 `dist/`에는 `<script>`가 없어야 한다. 스크립트는 테스트용 `tests/layout/harness.html`에만 둔다.
- 표시 텍스트는 영어만 쓰고, 문구는 design.md D8의 두 표에 있는 것만 쓴다.
- 색은 design.md D14의 허용 목록(16진수)만 쓴다. 반투명은 `opacity`로만 낸다.
- `content/`에서 온 문자열은 모두 `escapeHtml`을 거친다.
- 사이트 내부 링크와 자원 경로는 상대 경로만 쓴다.
- 임시 라인업·시간표 데이터는 어떤 파일에도 커밋하지 않는다.
- headless Chrome 경로는 `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`이다. 500px보다 좁은 화면은 iframe 안에서 렌더링한다.
- 저장소 생성, 커밋, push, Pages 설정은 사용자 확인 뒤에만 한다.

## 1. 저장소 준비와 콘텐츠

- [x] 1.1 `.gitignore`를 design.md D9 목록대로 만든다. `shasum -a 256 visual/*` 결과를 `/private/tmp/claude-501/s/656223238763/scratchpad/visual.sha256`에 기록해 둔다. `git status --short --ignored`에서 `design/stitch/export/`의 임시 데이터 화면 6개, `desktop`, `grid_layout`, `image_*.png`, `reference_*.png`가 무시 목록(`!!`)에 있고, 허용한 export 3개가 추적 후보(`??`)에 있는지 확인한다. (implements: D9)
- [x] 1.2 `content/event.json`을 만든다. `siteUrl`은 `gh api user --jq .login`으로 확인한 계정으로 채운 `https://<login>.github.io/ilpak-relive/`이고, 스테이지는 ROOT/CH_01, HASSIUM/CH_02다. `content/program.json`은 `{"lineup":[],"timetable":[]}`로 만든다. `content/README.md`에는 D2에 적은 세 가지(형식, "확정값만 커밋" 규칙, 잠금 해제 순서)와, 라인업 공개 전에는 세션 제목에 이름을 쓰지 않는다는 규칙을 적는다. 두 JSON이 `node -e "JSON.parse(require('fs').readFileSync(process.argv[1],'utf8'))" <파일>`로 파싱되는지 확인한다. (implements: D2, D3)

## 2. 데이터 검증

- [x] 2.1 `tests/validate.test.mjs`를 먼저 쓴다. 다음 경우가 `<파일> <경로>: <문제>` 형식 메시지를 내는지 검사한다. (implements: D4; pins: RF2)
  - D4의 각 오류: 없는 스테이지, `7:00` 같은 잘못된 시각, `start`보다 이른 `end`, 빈 `name`, 49자 `title`, 한글 문자열, 알 수 없는 키, 배열이 아닌 `lineup`
  - 라인업이 빈 상태에서 `name`이 든 시간표 항목
  - `siteUrl`에 `<login>`이 남은 경우, 없는 파일, 깨진 JSON
  - 반대로 `24:00+`와 `23:25`–`24:00`은 통과해야 한다
  - `build()`가 `ProgramError`(`errors` 배열)를 던지고 `outDir`을 만들지 않는지, CLI가 종료 코드 1을 내는지도 검사한다

  구현 전이므로 `node --test tests/*.test.mjs`가 실패하는 것을 확인한다.
- [x] 2.2 `src/validate.mjs`에 `validateProgram(program, event): string[]`와 `validateEvent(event): string[]`를 구현한다. `tools/build.mjs`의 파일 읽기 단계에서 없는 파일과 JSON 파싱 오류를 같은 메시지 형식으로 바꾼다. `tests/validate.test.mjs`가 통과하는 것으로 확인한다. (implements: D3, D4; pins: RF2)

## 3. 그래픽 자산

- [x] 3.1 `visual/ILPAK_template.svg`에서 좌표를 그대로 옮겨 다섯 SVG를 만든다. `src/wordmark.svg`(`viewBox="0 0 660 321"`)와 `src/icons/file.svg`, `src/icons/mascot.svg`, `src/icons/cursor.svg`, `src/icons/grid.svg`이며, viewBox와 색은 D7 표를 따른다. `tests/assets.test.mjs`로 세 가지를 검사한다. 각 파일의 viewBox가 D7 표와 같은지, 워드마크의 `<rect>` 수가 템플릿 `#pixel_wordmark`의 `<rect>` 수와 같은지, 다섯 파일의 색이 허용 목록 안에 있는지다. (implements: D7)
- [x] 3.2 `tools/og-card.html`(D10 구성, 워드마크 인라인, Google Fonts)과 `tools/render-og.sh`를 만들고 실행해 `src/og-image.png`를 만든다. `tests/assets.test.mjs`에 PNG 서명과 IHDR 1200×630 검사를 더해 통과하는지 확인하고, 이미지를 직접 열어 워드마크·날짜·시간 줄이 잘리지 않았는지 본다. (implements: D10)

## 4. 페이지 생성

- [x] 4.1 `tests/site.test.mjs`를 먼저 쓴다. 실제 `content/event.json`과 `tests/fixtures/program-locked.json`으로 임시 폴더에 빌드한 뒤, D14의 `site.test` 항목을 모두 검사한다. 같은 파일에 실제 `content/program.json`이 `validateProgram`을 통과하는지 확인하는 테스트도 둔다. 빌드 구현 전이므로 실패하는 것을 확인한다. (implements: D14; pins: RF4)
- [x] 4.2 `tests/unlock.test.mjs`와 D14의 픽스처를 먼저 쓴다. 픽스처는 `tests/fixtures/event.json`, `program-lineup-only.json`, `program-timetable-only.json`, `program-full.json`, `program-escape.json`이다. 검사 항목은 다음과 같다. (implements: D14; pins: RF1, RF5)
  - 라인업만 공개: 메인 창 `[3 ACTS]`·`ACCESS GRANTED`, 타임테이블 잠금, 세션 제목·시간대 부재
  - 시간표만 공개: 시간대·제목 표시, 라인업과 메인 창 잠금
  - 둘 다 공개: `start`순 행, `23:25–24:00+` 표기
  - 이스케이프: `&lt;b&gt;A&amp;B &quot;Q&quot;&lt;/b&gt;`로 나오는지

  실패하는 것을 확인한다.
- [x] 4.3 `src/render.mjs`에 `escapeHtml`, 공통 머리(robots·OG·폰트·CSS 링크), 헤더, 내비게이션(`aria-current`), 푸터, `renderMain(ctx)`를 구현한다. `tools/build.mjs`에는 `build({ eventPath, programPath, outDir })`, `ProgramError`, CLI를 구현한다. (implements: D1, D2, D5, D7, D8, D9, D10, D11, D12; pins: RF4)
  - 메인 마크업은 Stitch `mobile`과 `split_layout`의 요소 트리를 D5 방법으로 옮긴다
  - 시간·장소 줄은 `<span data-check="time">19:00 KST //</span>`와 `<span data-check="venue">ONLINE ON DISCORD</span>`로 나누고, 날짜 요소에 `data-check="date"`를 붙인다
  - 링크 접두사는 `ctx.root`로 붙인다(D12)
  - 터미널 일곱 줄과 진행률 막대에 순차 등장 클래스를 붙인다(D11)

  `tests/site.test.mjs`의 메인 페이지 검사와 `tests/validate.test.mjs`가 통과하고, `node tools/build.mjs`가 종료 코드 0으로 `dist/`를 만드는 것을 확인한다.
- [x] 4.4 `src/render.mjs`에 `renderLineup(ctx)`와 `renderTimetable(ctx)`를 구현하고, 메인 `LINEUP.EXE` 창의 잠금·공개 분기를 더한다. 잠금 화면, 라인업 카드, 시간표 행 모델(같은 `start`끼리 한 행, 칸 안에서는 파일 순서), 900px 미만 목록은 D3·D6을 따른다. `tests/unlock.test.mjs`와 `tests/site.test.mjs`가 모두 통과하는 것으로 확인한다. (implements: D3, D6, D8; pins: RF1, RF5)
- [x] 4.5 `src/styles.css`를 작성한다. (implements: D5, D6, D7, D11)
  - Stitch 디자인 시스템의 간격·글자 토큰을 CSS 변수로 옮긴다
  - 메인을 900px 기준 두 레이아웃(한 열 / 12칸 5:7)으로 만든다
  - 하위 페이지 틀, 창·카드·표 컴포넌트를 만든다
  - 시간·장소 줄의 `span`에는 `white-space: nowrap`을 준다
  - 배경 그라디언트·도트·격자와 모서리 프레임을 만든다
  - 터미널 순차 등장 애니메이션(`animation-fill-mode: backwards`)과 `prefers-reduced-motion: reduce`에서의 `animation: none`을 넣는다

  `node --test tests/*.test.mjs` 전체가 통과하는 것으로 확인한다.

## 5. 레이아웃과 시각 검사

- [x] 5.1 `tests/layout/harness.html`과 `tools/layout-check.sh`를 D14대로 만든다. 360·390·1280px 너비에서 세 페이지를 띄워 `scrollWidth <= clientWidth`인지 보고, 360px 메인의 `data-check` 세 요소가 16px 이상인지 본다. `node tools/build.mjs && tools/layout-check.sh`가 종료 코드 0으로 끝나는 것을 확인한다. 실패하면 CSS를 고치고, 실패 사례(가장 긴 파일명, 시간·장소 줄의 줄바꿈 위치)를 확인한 뒤 다시 실행한다. (implements: D5, D14; pins: RF3)
- [x] 5.2 iframe 래퍼로 같은 너비의 스크린숏을 찍어 나란히 비교한다. 390px에서는 `dist/index.html`과 Stitch `mobile`을, 1280px에서는 `dist/index.html`과 Stitch `split_layout`을 비교한다. 라인업·타임테이블 페이지는 잠금 상태와 `program-full.json` 공개 상태를 390·1280px로 찍는다. 배치·간격·글자 크기의 차이를 고치고, 시간·장소 줄이 `//` 뒤에서만 줄바꿈되는지 눈으로 확인한다. (implements: D5, D6, D7; pins: RF3)

## 6. 배포

- [x] 6.1 `.github/workflows/pages.yml`을 D13대로 작성한다. `main` push와 `workflow_dispatch`로 돌고, `build` job(checkout, setup-node 22, 테스트, 빌드, `upload-pages-artifact` `path: dist`)과 `deploy` job(`needs: build`, `deploy-pages`, `pages: write`, `id-token: write`, `concurrency: pages`)으로 이루어진다. `ruby -ryaml -e 'YAML.load_file(ARGV[0])' .github/workflows/pages.yml`로 YAML 문법을 확인한다. (implements: D13)
- [x] 6.2 `shasum -a 256 -c /private/tmp/claude-501/s/656223238763/scratchpad/visual.sha256`으로 `visual/` 세 파일이 바뀌지 않았음을 확인한다. (implements: D9)
- [ ] 6.3 D15 순서대로 진행한다. (implements: D13, D15; pins: RF4)
  1. `git status --short --ignored`로 올라갈 파일 목록을 사용자에게 보여 확인을 받는다.
  2. 커밋한다.
  3. `gh repo create ilpak-relive --public --source . --push`를 실행한다.
  4. `gh api -X POST repos/<login>/ilpak-relive/pages -f build_type=workflow`로 Pages 소스를 설정하고 워크플로를 실행한다.

  배포 결과를 다음으로 확인한다.
  - `gh run watch`로 워크플로 성공 여부
  - `curl -sI`로 `/ilpak-relive/`, `/ilpak-relive/lineup/`, `/ilpak-relive/timetable/`, `/ilpak-relive/assets/styles.css`가 200인지, `/ilpak-relive/assets/og-image.png`가 200 `image/png`인지
  - 각 페이지의 `og:url`이 자기 주소인지
