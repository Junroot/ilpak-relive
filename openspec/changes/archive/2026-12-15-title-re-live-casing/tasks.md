# Tasks

## 1. 테스트로 새 표기 고정

- [x] 1.1 고치기 전에 `node tools/build.mjs --out <scratchpad>/before`로 현재 결과물을 만들어 둔다(3.2의 비교 기준). `<scratchpad>`는 세션의 임시 폴더이고, 저장소 안 폴더는 쓰지 않는다.
- [x] 1.2 `tests/helpers.mjs`의 `EVENT_NAME`을 `"ILPAK Re:LIVE 2026"`으로, `TITLES`를 `main: "ILPAK Re:LIVE 2026"`, `lineup: "LINEUP // ILPAK Re:LIVE 2026"`, `timetable: "TIMETABLE // ILPAK Re:LIVE 2026"`으로 바꾼다.
- [x] 1.3 `node --test tests/*.test.mjs`를 돌려, 구현 전에는 "main: <h1> and <title> carry the event name"·"all pages: titles and Open Graph tags"·"all pages: every visible string comes from design D8" 세 테스트가 실패하고 나머지는 통과하는 것을 확인한다.

## 2. 행사명 표기 수정

- [x] 2.1 `src/render.mjs`의 `EVENT_NAME`을 `"ILPAK Re:LIVE 2026"`으로 바꾼다. 다른 줄은 건드리지 않는다. `node --test tests/*.test.mjs` 전체가 통과하는 것으로 확인한다.

## 3. 확인

- [x] 3.1 `node --test tests/*.test.mjs` 전체가 통과한다. `tests/validate.test.mjs`의 "build() and the CLI on bad input" 묶음도 함께 통과해, 잘못된 입력에서 빌드가 실패하는 동작이 그대로임을 확인한다.
- [x] 3.2 `node tools/build.mjs --out <scratchpad>/after`로 새 결과물을 만들고 `diff -r <scratchpad>/before <scratchpad>/after`를 돌린다. 차이가 `index.html`의 `<title>`·`og:title`·`<h1>` 숨김 텍스트 세 줄, `lineup/index.html`과 `timetable/index.html`의 `<title>`·`og:title` 두 줄씩뿐이고, 자산 파일(`assets/`)에는 차이가 없음을 확인한다.
- [x] 3.3 대소문자를 구분하는 `git grep -n "RE:LIVE" -- src tests tools content`의 결과가 `src/styles.css` 첫 줄 주석과 `tools/og-card.html`의 `<title>` 두 줄뿐인지 확인한다. 두 줄을 남기는 이유는 design.md의 Fix 절에 적었다.
