# Proposal

## Why

행사 로고가 새로 나왔다(`2026_b_logo.svg`: 윗줄 `ILPAK Year-End Party 2026`, 아랫줄 픽셀 글자 `Re:LIVE`). 사이트 메인과 링크 미리보기는 아직 템플릿에서 옮긴 세 줄 워드마크(`ILPAK` / `RE:LIVE` / `2026`)를 쓰고 있어서 행사 홍보물과 로고가 다르다. 같은 김에 날짜·배너·페이지 제목 같은 제목용 글자를 Space Mono Bold에서 픽셀 글꼴 갈무리7(Galmuri7)로 바꿔, 로고의 픽셀 느낌과 맞춘다.

## What Changes

- 메인 페이지 `<h1>`의 로고를 새 로고로 바꾼다. 화면 낭독기와 `<title>`이 읽는 행사명 `ILPAK RE:LIVE 2026`은 그대로 둔다.
- 새 로고의 색을 사이트 팔레트에 맞춘다. `Re:LIVE` 픽셀 글자 `#6FFF9D`는 `#70FF9D`로, 윗줄 민트색 `#8FE4C8`은 터미널 흰색 `#D5FFE0`으로 바꾼다. 팔레트 규칙은 바꾸지 않는다.
- 지금 Space Mono Bold로 쓰는 제목 글자를 모두 갈무리7로 바꾼다: 날짜, 시간·장소 줄, `MORE INFO COMING SOON` 배너, 잠금·공개 표시(`[???]`, `[N ACTS]`), 라인업·타임테이블 페이지 제목과 데스크톱 부제, 출연자 카드 이름. IBM Plex Mono 본문 글자는 그대로 둔다.
- 픽셀이 번지지 않도록 제목 글자 크기를 갈무리7의 기본 크기 8px의 배수로 맞춘다. 갈무리7은 Regular 한 굵기뿐이라 굵기는 400으로 둔다.
- Space Mono는 더 이상 쓰지 않으므로 불러오지 않는다. 갈무리7은 버전을 고정한 jsDelivr CDN에서 불러온다.
- 링크 미리보기 이미지(`src/og-image.png`)를 새 로고와 갈무리7로 다시 만든다.
- 비주얼 가이드의 로고·날짜 글꼴 설명을 새 로고와 갈무리7에 맞게 고친다.

## Capabilities

### New Capabilities

(없음)

### Modified Capabilities

- `event-info-page`: "확정 행사 정보 표시" 요구사항의 "픽셀 워드마크"를 새 행사 로고로 바꾸고, 제목 글자를 갈무리7로 표시하며 링크 미리보기 이미지도 같은 로고와 글꼴을 쓴다는 요구사항을 더한다.

## Impact

- 바뀌는 파일: `src/wordmark.svg`(새 로고), `src/styles.css`(제목 글꼴·크기·굵기), `src/render.mjs`(글꼴 불러오기), `tools/og-card.html`과 `src/og-image.png`(미리보기 카드), `visual/ILPAK_Visual_Guide.md`(로고·글꼴 설명), `tests/assets.test.mjs`와 `tests/site.test.mjs`(로고 출처·글꼴 검사). 새 로고 원본을 `visual/2026_b_logo.svg`로 저장소에 둔다.
- 바뀌지 않는 것: 카피와 페이지 구조, 잠금·공개 규칙, 빌드 스크립트, 배포 워크플로, 색 허용 목록.
- 의존성: 외부 글꼴 출처가 하나 늘어난다(jsDelivr의 `galmuri` 패키지, SIL OFL 1.1). Google Fonts 요청에서 Space Mono가 빠진다.
- 사용자 영향: 갈무리7 woff2 파일이 약 316KB라 첫 방문 때 내려받는 양이 늘어난다. 글꼴이 늦게 오면 대체 고정폭 글꼴로 먼저 보였다가 바뀐다.
