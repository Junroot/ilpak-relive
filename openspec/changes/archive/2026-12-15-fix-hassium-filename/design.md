# Design

## Context

메인 페이지 아카이브 창의 파일명은 `src/render.mjs:43`의 `ARCHIVE_FILES = ["RAMGAK_ERR.LOG", "DR_HASHUM.PHD", "ROOT_NOMAT.EXE"]`에서 온다. 이 값은 비주얼 가이드 7절(`visual/ILPAK_Visual_Guide.md:78`)의 1차 티저 확정 카피를 그대로 옮긴 것이고, 가이드 자체에 `HASSIUM`의 오타가 들어 있었다. 같은 오타가 편집용 템플릿 `visual/ILPAK_template.svg`의 아카이브 팝업 텍스트에도 있다. 스테이지 데이터(`content/event.json`)와 스테이지 라벨은 처음부터 `HASSIUM`으로 바르게 적혀 있다.

## Fix

`DR_HASHUM.PHD`를 `DR_HASSIUM.PHD`로 바꾼다. 바꾸는 곳은 네 군데다.

| 파일 | 위치 | 역할 |
|---|---|---|
| `src/render.mjs` | `ARCHIVE_FILES`의 두 번째 항목 | 사이트에 실제로 보이는 값 |
| `visual/ILPAK_Visual_Guide.md` | 7절 아카이브 팝업 줄 | spec이 기준으로 삼는 확정 카피 |
| `visual/ILPAK_template.svg` | 아카이브 팝업의 `<text>` 한 줄 | 가이드 8절이 "확정 카피에 맞춘 편집용 템플릿"이라고 한 파일 |
| `tests/helpers.mjs` | `GUIDE_COPY`의 해당 항목 | 가이드 7절을 옮긴 테스트 기준 목록 |

새 파일명은 14글자로, 같은 창의 `RAMGAK_ERR.LOG`·`ROOT_NOMAT.EXE`(둘 다 14글자)와 길이가 같다. 창에서 가장 긴 줄의 길이가 그대로이므로 360px 휴대폰에서도 창 너비나 줄바꿈이 달라지지 않는다. 구현 후 레이아웃 검사로 확인한다.

답이 없는 질문에 대해 정한 것 하나:

- **`design/stitch/`는 고치지 않는다.** 이 폴더는 `add-event-info-page` change 때 Stitch에 넣은 입력(프롬프트, 템플릿을 렌더링한 `reference.png`)과 Stitch가 내보낸 화면을 남긴 기록이다. 사이트 빌드와 테스트는 이 폴더를 읽지 않는다. 텍스트만 고치면 함께 들어 있는 `reference.png`(템플릿을 래스터로 렌더링한 이미지)와 어긋나고, 이미지를 다시 만들면 당시 Stitch가 받은 입력이 아니게 된다. 보관된 change 기록과 같은 이유로 당시 상태 그대로 둔다. 원하면 따로 고칠 수 있다.

## Callers checked

- `archiveWindow()` (`src/render.mjs:229`, 메인 페이지 `index.html`), direct: changes, 아카이브 창의 두 번째 줄이 `DR_HASSIUM.PHD`가 된다.
- `renderMain()` (`src/render.mjs:269`, 메인 페이지 `index.html`), through `archiveWindow()`: changes, 위와 같은 한 줄만 바뀌고 나머지 마크업은 그대로다.
- `build()` (`tools/build.mjs:14`, CLI `node tools/build.mjs`와 배포 워크플로), through `renderMain()`: changes, 만들어지는 `dist/index.html`의 같은 한 줄만 바뀐다.
- `renderLineup()`·`renderTimetable()` (`lineup/`·`timetable/` 페이지): unchanged, `ARCHIVE_FILES`나 `archiveWindow()`를 부르지 않는다.
- 링크 미리보기 이미지 (`tools/og-card.html` → `src/og-image.png`): unchanged, 아카이브 창을 그리지 않으며 이 파일명이 들어 있지 않다.
- `GUIDE_COPY` (`tests/helpers.mjs:12`, 테스트 전용), direct: changes, `tests/site.test.mjs`의 "guide section 7 copy is present verbatim"·"every visible string comes from design D8" 테스트와 `tests/unlock.test.mjs`의 "rest of the guide copy" 테스트가 새 철자를 기대하게 된다. 부팅 줄 테스트가 쓰는 `GUIDE_COPY.slice(7, 14)`는 터미널 로그 구간이라 아카이브 항목(18번)과 겹치지 않는다.
- `visual/ILPAK_template.svg`를 읽는 `allowedColors()` (`tests/helpers.mjs:82`, 색 허용 목록): unchanged, 색 값만 읽고 바뀌는 것은 텍스트 내용뿐이다.
