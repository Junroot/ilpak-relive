# Tasks

## 1. 파비콘 연결

- [x] 1.1 `tests/site.test.mjs`에 실패하는 테스트를 먼저 더한다. (a) 세 페이지 각각에 `<link rel="icon" type="image/svg+xml" href="…">`가 정확히 하나 있고, href가 메인은 `assets/favicon.svg`, 라인업·타임테이블은 `../assets/favicon.svg`다. (b) 그 href를 각 페이지 파일 위치 기준으로 풀어 빌드 결과물에서 찾으면 모두 같은 파일 `assets/favicon.svg`가 있다. (c) `assets/favicon.svg`의 바이트가 `src/icons/mascot.svg`와 같다. `node --test tests/`로 세 검사가 실패하는 것을 확인한다
- [x] 1.2 `tools/build.mjs`의 `ASSETS`에 `{ from: "src/icons/mascot.svg", to: "assets/favicon.svg" }`를 더하고, `src/render.mjs`의 `head()`에서 `og:image` 메타 태그 뒤에 `<link rel="icon" type="image/svg+xml" href="${esc(`${ctx.root}assets/favicon.svg`)}">`를 넣는다. `src/icons/mascot.svg`는 고치지 않는다. 1.1의 테스트가 통과하는 것을 `node --test tests/`로 확인한다

## 2. 기존 동작 유지 확인

- [x] 2.1 `node --test tests/` 전체가 통과하는지 확인한다. 이 실행으로 바뀌지 않는다고 표시한 호출자를 확인한다: 메인 CRT 바탕화면의 `CHIIKAWA.BMP` 인라인 아이콘, `og:*`·robots 메타 태그, 글꼴 링크, 기존 자산 `assets/styles.css`·`assets/og-image.png`, `tests/validate.test.mjs`의 잘못된 입력 처리
- [x] 2.2 `node tools/build.mjs`로 `dist/`를 만들고 `git diff --stat -- src/icons/mascot.svg`가 비어 있는지 확인한다. 브라우저로 `dist/index.html`과 `dist/lineup/index.html`을 열어 탭에 아이콘이 보이는지 눈으로 확인한다
