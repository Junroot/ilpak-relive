# Design

## Context

세 페이지의 제목은 `src/render.mjs:13`의 `EVENT_NAME = "ILPAK RE:LIVE 2026"` 하나에서 나온다. `renderMain`은 이 값을 그대로, `renderLineup`·`renderTimetable`은 `LINEUP // `·`TIMETABLE // `을 앞에 붙여 `page()`에 넘기고, `head()`(`src/render.mjs:60`)가 같은 값을 `<title>`과 `og:title`에 넣는다. `renderMain`은 `<h1 class="wordmark">`의 숨김 텍스트(`src/render.mjs:273`)에도 `EVENT_NAME`을 쓴다.

`replace-logo-and-title-font` change로 로고가 `Re:LIVE`로 바뀌었지만, 그때 설계는 `<title>`과 숨김 텍스트를 spec이 정한 `ILPAK RE:LIVE 2026`으로 남겨 두었다. 그래서 지금은 화면 로고(`Re:LIVE`)와 제목 표시줄(`RE:LIVE`)의 표기가 다르다. 페이지 안의 OS 창 제목 표시줄(`2026_ARCHIVE`, `LINEUP.EXE` 등)에는 행사명이 없으므로, 요청의 "제목 표시줄"은 브라우저 탭과 창 제목, 곧 `<title>`을 가리킨다.

## Fix

`src/render.mjs`의 `EVENT_NAME`을 `"ILPAK Re:LIVE 2026"`으로 바꾼다. 테스트 기준값인 `tests/helpers.mjs`의 `EVENT_NAME`과 `TITLES` 세 값도 같은 표기로 바꾼다. 다른 코드는 고치지 않는다.

| 페이지 | `<title>`·`og:title` (전) | `<title>`·`og:title` (후) |
|---|---|---|
| 메인 | `ILPAK RE:LIVE 2026` | `ILPAK Re:LIVE 2026` |
| 라인업 | `LINEUP // ILPAK RE:LIVE 2026` | `LINEUP // ILPAK Re:LIVE 2026` |
| 타임테이블 | `TIMETABLE // ILPAK RE:LIVE 2026` | `TIMETABLE // ILPAK Re:LIVE 2026` |

새 값에는 HTML 이스케이프 대상 문자(`& < > " '`)가 없으므로 `escapeHtml`을 거친 결과도 위 표와 같다.

답이 없는 질문에 대해 정한 것:

- **`<h1>` 숨김 텍스트와 `og:title`도 함께 바꾼다.** 요청은 제목 표시줄만 말했지만, spec의 "확정 행사 정보 표시" 요구사항은 `<h1>`과 `<title>`에 같은 행사명을 요구하고, `og:title`은 `head()`가 `<title>`과 같은 값으로 만든다. 제목만 따로 바꾸려면 상수를 둘로 나눠야 하고, 그러면 화면 낭독기가 읽는 `<h1>`은 `RE:LIVE`, 탭은 `Re:LIVE`로 다시 어긋난다. 화면 로고가 이미 `Re:LIVE`이므로 셋을 모두 맞추는 편이 일관된다.
- **비주얼 가이드 7절의 1차 티저 카피(`ILPAK` / `RE:LIVE` / `2026`)는 고치지 않는다.** 이 세 줄은 1차 티저 포스터의 옛 워드마크를 적은 기록이고, 사이트는 이 세 줄을 텍스트로 쓰지 않는다(`tests/helpers.mjs`의 `GUIDE_COPY`에도 없다). spec의 "새 행사 로고 표시" 시나리오도 이 옛 워드마크를 `RE:LIVE`로 가리키므로 그대로 둔다.
- **`tools/og-card.html`의 `<title>`은 고치지 않는다.** 이 파일은 `tools/render-og.sh`가 헤드리스 Chrome으로 찍어 `src/og-image.png`를 만드는 입력일 뿐이고, 그 `<title>`은 어디에도 보이지 않으며 이미지에도 그려지지 않는다. 링크 미리보기 이미지는 다시 만들지 않는다.
- **`design/stitch/`, `src/styles.css` 첫 줄 주석, 보관된 change 기록(`openspec/changes/archive/`, `.openspec-powers/reviews/`)은 고치지 않는다.** 빌드 결과물에 나오지 않는 당시 기록이거나 주석이다.
- **main spec의 Purpose 문단에 있는 `ILPAK RE:LIVE 2026`은 이 change의 delta로 바뀌지 않는다.** OpenSpec delta는 요구사항 단위로만 반영되기 때문이다. 산문 표기라 동작에는 영향이 없고, 맞추고 싶으면 보관할 때 손으로 고친다.

알아 둘 점: 카카오톡 같은 메신저는 링크 미리보기를 캐시하므로, 이미 공유한 링크는 캐시가 갱신될 때까지 옛 제목으로 보일 수 있다.

## Callers checked

- `renderMain()` (`src/render.mjs:269`, 메인 페이지 `index.html`), direct: changes, `<title>`·`og:title`·`<h1>` 숨김 텍스트가 `ILPAK Re:LIVE 2026`이 된다. 로고 SVG와 나머지 마크업은 그대로다.
- `renderLineup()` (`src/render.mjs:304`, `lineup/index.html`), direct: changes, `<title>`·`og:title`이 `LINEUP // ILPAK Re:LIVE 2026`이 된다. 본문은 그대로다.
- `renderTimetable()` (`timetable/index.html`), direct: changes, `<title>`·`og:title`이 `TIMETABLE // ILPAK Re:LIVE 2026`이 된다. 본문은 그대로다.
- `page()`·`head()` (`src/render.mjs:103`·`:60`, 세 페이지 공통), through `renderMain`·`renderLineup`·`renderTimetable`: changes, 받은 제목 문자열만 달라지고 태그 구성과 순서는 그대로다.
- `build()` (`tools/build.mjs:94`, CLI `node tools/build.mjs`와 배포 워크플로 `.github/workflows/pages.yml`), through `renderMain`·`renderLineup`·`renderTimetable`: changes, `dist/`의 세 HTML에서 위 문구만 바뀐다. 복사하는 자산과 파일 구성은 그대로다.
- `build()` (테스트 `tests/helpers.mjs`의 `buildInto`, `tests/validate.test.mjs`), direct: unchanged, 잘못된 입력에서 실패하는 동작과 세 페이지 생성은 그대로다.
- `EVENT_NAME`·`TITLES` (`tests/helpers.mjs:52`·`:54`, 테스트 기준값), direct: changes, `tests/site.test.mjs`의 "main: <h1> and <title> carry the event name"·"all pages: titles and Open Graph tags"·"all pages: every visible string comes from design D8" 테스트가 새 표기를 기대하게 된다. `TITLES`의 키 목록으로 만드는 `PAGES`(`tests/site.test.mjs:46`)는 키가 그대로라 바뀌지 않는다.
- `tools/layout-check.sh`·`tests/layout/harness.html` (레이아웃 점검 도구): unchanged, 행사명이나 `<title>`을 읽지 않는다. 숨김 텍스트는 화면 배치에 영향이 없다.
