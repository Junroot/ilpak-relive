# Proposal

## Why

메인 페이지 `2026_ARCHIVE` 창의 두 번째 파일명 `DR_HASHUM.PHD`는 2번 스테이지 이름 하슘(`HASSIUM`)을 가리키는데, 철자가 틀렸다. 사이트는 이미 스테이지 라벨에 `HASSIUM // CH_02`라고 바른 철자를 쓰므로, 같은 페이지 안에서 한 대상이 두 가지 철자로 보인다. 파일명을 `DR_HASSIUM.PHD`로 고쳐 원래 의도한 철자로 되돌린다.

## What Changes

- 메인 페이지 아카이브 창의 파일명을 `DR_HASHUM.PHD`에서 `DR_HASSIUM.PHD`로 바꾼다. 파일 순서, 나머지 두 파일명, 창 제목과 `3 FILES // RESTRICTED`는 그대로 둔다.
- 이 카피의 원본인 비주얼 가이드 7절(`visual/ILPAK_Visual_Guide.md`)과 편집용 템플릿(`visual/ILPAK_template.svg`)의 같은 파일명도 함께 고친다. spec의 "1차 티저 확정 카피 유지" 요구사항이 가이드 7절을 기준으로 삼기 때문이다.
- 테스트가 쓰는 확정 카피 목록(`tests/helpers.mjs`의 `GUIDE_COPY`)을 새 철자로 고치고, 아카이브 창의 내용을 직접 확인하는 테스트를 하나 더한다.

## Capabilities

### New Capabilities

(없음)

### Modified Capabilities

(없음) `event-info-page` spec은 확정 카피를 가이드 7절로 가리킬 뿐 파일명을 직접 적지 않는다. 가이드와 페이지를 함께 고치므로 요구사항 문장과 시나리오는 그대로 성립한다.

## Impact

- 바뀌는 파일: `src/render.mjs`(`ARCHIVE_FILES` 상수), `visual/ILPAK_Visual_Guide.md`(7절), `visual/ILPAK_template.svg`(아카이브 팝업의 텍스트 한 줄), `tests/helpers.mjs`(`GUIDE_COPY`), `tests/site.test.mjs`(아카이브 창 테스트 추가).
- 확인한 호출자: `ARCHIVE_FILES`는 `archiveWindow()`만 읽고, `archiveWindow()`는 `renderMain()`만 부르며, `renderMain()`은 `tools/build.mjs`의 `build()`가 메인 페이지(`index.html`)를 만들 때만 부른다. 라인업·시간표 페이지와 링크 미리보기 이미지(`tools/og-card.html`, `src/og-image.png`)는 이 목록을 쓰지 않는다.
- 바뀌지 않는 것: `design/stitch/`의 Stitch 입력 키트와 내보낸 화면, 보관된 change 기록(`openspec/changes/archive/`, `.openspec-powers/reviews/`). 이유는 design.md의 Fix 절에 적었다.
