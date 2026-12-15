# Tasks

## 1. 테스트로 새 철자 고정

- [x] 1.1 `tests/helpers.mjs`의 `GUIDE_COPY`에서 `"DR_HASHUM.PHD"`를 `"DR_HASSIUM.PHD"`로 바꾼다.
- [x] 1.2 `tests/site.test.mjs`의 메인 페이지 구간에 테스트를 하나 더한다. 메인 페이지의 `window-archive` 창 텍스트가 `2026_ARCHIVE × RAMGAK_ERR.LOG DR_HASSIUM.PHD ROOT_NOMAT.EXE 3 FILES // RESTRICTED`와 같고, 메인 페이지 어디에도 `HASHUM`이 없음을 확인한다.
- [x] 1.3 `node --test tests/*.test.mjs`를 돌려, 구현 전에는 새 테스트와 "guide section 7 copy is present verbatim" 테스트가 실패하는 것을 확인한다.

## 2. 파일명 수정

- [x] 2.1 `src/render.mjs`의 `ARCHIVE_FILES` 두 번째 항목을 `"DR_HASSIUM.PHD"`로 바꾼다.
- [x] 2.2 `visual/ILPAK_Visual_Guide.md` 7절 아카이브 팝업 줄의 `DR_HASHUM.PHD`를 `DR_HASSIUM.PHD`로 바꾼다.
- [x] 2.3 `visual/ILPAK_template.svg`의 아카이브 팝업 `<text>`에 든 `DR_HASHUM.PHD`를 `DR_HASSIUM.PHD`로 바꾼다. 좌표·글꼴·색 속성은 건드리지 않는다.

## 3. 확인

- [x] 3.1 `node --test tests/*.test.mjs` 전체가 통과한다. 라인업 공개 상태의 "rest of the guide copy" 테스트(`tests/unlock.test.mjs`)와 색 허용 목록 테스트(`tests/assets.test.mjs`)도 함께 통과해, 라인업·시간표 페이지와 색 규칙이 그대로임을 확인한다.
- [x] 3.2 `git grep -n DR_HASHUM -- src tests visual tools content`의 결과가 비어 있다. 1.2의 테스트가 "`HASHUM`이 없음"을 확인하려고 그 문자열을 담고 있어 파일명 전체로 찾는다. `design/stitch/`와 보관된 change 기록은 design.md의 Fix 절에 적은 대로 남긴다.
- [x] 3.3 `node tools/build.mjs` 뒤 `tools/layout-check.sh`를 돌려 360·390px를 포함한 모든 너비에서 가로 스크롤이 생기지 않음을 확인한다. 로컬 Chrome이 없어 돌리지 못하면 그 사실을 verification에 적는다.
