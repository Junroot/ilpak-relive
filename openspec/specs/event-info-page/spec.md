# event-info-page Specification

## Purpose

ILPAK 동창들이 단톡방 링크 하나로 ILPAK RE:LIVE 2026 송년회의 확정 정보(날짜·시간·장소·스테이지)를 확인하는 공개 안내 사이트다. 행사 비주얼 시스템(`visual/ILPAK_Visual_Guide.md`)을 지키고, 확정되지 않은 라인업·시간표는 잠가 두었다가 확정되면 공개한다.

## Requirements

### Requirement: 세 페이지 구성과 이동
안내 사이트는 메인(`/`), 라인업(`/lineup/`), 타임테이블(`/timetable/`) 세 페이지로 이루어져야 한다(MUST). 모든 페이지는 세 페이지로 가는 내비게이션 `00_MAIN`, `01_LINEUP`, `02_TIMETABLE`을 가지고, 지금 보고 있는 페이지를 표시해야 한다(MUST). 사이트가 하위 경로(예: `/ilpak-relive/`)에 배포되어도 링크와 이미지가 깨지지 않아야 한다(MUST).

#### Scenario: 내비게이션으로 이동
- **WHEN** 동창이 메인 페이지에서 `01_LINEUP`을 누른다
- **THEN** 라인업 페이지가 열리고, 그 페이지의 내비게이션에서 `01_LINEUP`이 현재 페이지로 표시된다

#### Scenario: 하위 경로 배포
- **WHEN** 사이트가 `https://<계정>.github.io/ilpak-relive/` 아래에 배포된 상태에서 세 페이지를 차례로 연다
- **THEN** 모든 내비게이션 링크, CSS, 이미지 요청이 404 없이 응답한다

### Requirement: 확정 행사 정보 표시
메인 페이지는 행사명 `ILPAK RE:LIVE 2026`을 픽셀 워드마크로 표시하고, 같은 이름을 `<h1>`과 `<title>`의 텍스트로 가져야 한다(MUST). 메인 페이지는 날짜 `2026.12.27 SUN`, 시작 시각 `19:00 KST`, 장소 `ONLINE ON DISCORD`를 HTML 텍스트로 표시해야 한다(MUST). 모든 페이지의 푸터는 `2026.12.27 SUN // 19:00 KST // DISCORD`를 표시해야 한다(MUST).

#### Scenario: 날짜·시간·장소 확인
- **WHEN** 동창이 메인 페이지를 연다
- **THEN** 화면에 `2026.12.27 SUN`, `19:00 KST`, `ONLINE ON DISCORD`가 보인다

#### Scenario: 행사명의 텍스트 제공
- **WHEN** 화면 낭독기나 텍스트 검사로 메인 페이지를 읽는다
- **THEN** `<h1>`과 `<title>`에서 `ILPAK RE:LIVE 2026`이 읽힌다

#### Scenario: JavaScript 없이도 정보 표시
- **WHEN** JavaScript가 꺼진 브라우저로 세 페이지를 연다
- **THEN** 각 페이지의 모든 텍스트가 그대로 보인다

### Requirement: 확정 스테이지 표시
라인업 페이지와 타임테이블 페이지는 확정된 Discord 스테이지 두 개를 `ROOT // CH_01`, `HASSIUM // CH_02`로 표시해야 한다(MUST).

#### Scenario: 스테이지 확인
- **WHEN** 동창이 라인업 페이지나 타임테이블 페이지를 연다
- **THEN** `ROOT // CH_01`과 `HASSIUM // CH_02`가 보인다

### Requirement: 라인업·시간표 잠금과 공개
라인업과 시간표는 각각 독립적으로 잠금 상태를 가져야 한다(MUST). 확정 데이터가 없는 항목은 잠금 상태다. 잠금 상태에서는 해당 페이지가 본문 자리에 `[???]`와 `ACCESS LOCKED`를 표시해야 한다(MUST). 라인업이 잠긴 동안에는 출연자 이름이, 시간표가 잠긴 동안에는 세션 제목과 시간대가 사이트 어디에도 나타나지 않아야 한다(MUST). 저장소가 공개되므로, 라인업이 잠긴 동안 시간표 데이터에 출연자 이름이 들어 있으면 빌드가 실패해야 한다(MUST). 확정 데이터가 들어오면 다시 빌드·배포하는 것만으로 그 항목이 공개되어야 한다(MUST).

#### Scenario: 둘 다 잠금
- **WHEN** 라인업·시간표 데이터가 모두 비어 있는 상태로 사이트를 빌드한다
- **THEN** 라인업·타임테이블 페이지에 `[???]`와 `ACCESS LOCKED`가 보이고, 세 페이지 어디에도 출연자 이름이나 세션 시간대가 없다

#### Scenario: 라인업만 공개
- **WHEN** 라인업 데이터만 채우고 시간표 데이터는 비운 채로 빌드한다
- **THEN** 라인업 페이지에는 각 출연자의 이름과 스테이지가 보이고, 타임테이블 페이지는 계속 `[???]`와 `ACCESS LOCKED`를 표시하며, 세션 제목과 시간대는 사이트 어디에도 없다

#### Scenario: 시간표만 공개
- **WHEN** 라인업 데이터는 비우고, 출연자 이름 없이 시각·스테이지·세션 제목만 담은 시간표 데이터를 채워 빌드한다
- **THEN** 타임테이블 페이지에는 각 세션의 시간대와 제목이 보이고, 라인업 페이지는 계속 `[???]`와 `ACCESS LOCKED`를 표시한다

#### Scenario: 잘못된 데이터
- **WHEN** 라인업·시간표 데이터에 존재하지 않는 스테이지, 형식이 틀린 시각, 빈 이름, 한글이 들어간 항목, 또는 라인업이 비어 있는데 출연자 이름이 든 시간표 항목이 있는 상태로 빌드한다
- **THEN** 빌드가 실패하고, 실패 메시지가 문제 항목의 위치와 필드를 알려 주며, 배포가 진행되지 않는다

### Requirement: 1차 티저 확정 카피 유지
메인 페이지는 비주얼 가이드 7절의 1차 티저 확정 카피(헤더, 슬로건, 부제, 터미널 로그, 진행률 `70%`, 팝업 제목과 파일명, 보조 파일명, 공지 배너, 엔딩 카피)를 철자·대소문자·밑줄·마침표까지 그대로 표시해야 한다(MUST). 예외는 하나다. 라인업이 공개된 상태에서는 `LINEUP.EXE` 창이 `[???]`와 `ACCESS LOCKED` 대신 `[N ACTS]`(N은 공개된 출연자 수)와 `ACCESS GRANTED`를 표시해야 한다(MUST). 사이트의 모든 표시 텍스트는 영어여야 한다(MUST).

#### Scenario: 카피 철자 일치
- **WHEN** 라인업이 잠긴 상태에서 메인 페이지의 텍스트를 가이드 7절 목록과 대조한다
- **THEN** 목록의 모든 문자열이 한 글자도 다르지 않게 페이지에 있다

#### Scenario: 라인업 공개 후 메인 창
- **WHEN** 출연자 3명이 든 라인업 데이터로 빌드한 메인 페이지를 읽는다
- **THEN** `LINEUP.EXE` 창에 `[3 ACTS]`와 `ACCESS GRANTED`가 보이고, 나머지 7절 카피는 그대로 있다

#### Scenario: 영어 전용
- **WHEN** 세 페이지의 표시 텍스트와 `<title>`, 링크 미리보기 문구를 검사한다
- **THEN** 한글 문자가 하나도 없다

### Requirement: Discord 초대 링크 비공개
사이트는 Discord 초대 URL을 담지 않아야 한다(MUST). 메인 페이지는 참여 방법으로 `INVITE LINK: CHECK THE GROUP CHAT`을 표시한다.

#### Scenario: 초대 URL 없음
- **WHEN** 사이트의 모든 파일을 검사한다
- **THEN** `discord.gg` 또는 `discord.com/invite`를 포함한 문자열이 없다

#### Scenario: 참여 방법 안내
- **WHEN** 동창이 메인 페이지의 날짜·장소 근처를 읽는다
- **THEN** `INVITE LINK: CHECK THE GROUP CHAT`이 보인다

### Requirement: 휴대폰 가독성
세 페이지는 화면 너비 360px부터 1440px까지 가로 스크롤 없이 표시되어야 한다(MUST). 너비 360px에서 메인 페이지의 날짜·시작 시각·장소 텍스트의 글자 크기는 16px 이상이어야 한다(MUST).

#### Scenario: 360px 휴대폰
- **WHEN** 너비 360px 화면에서 세 페이지를 연다
- **THEN** 가로 스크롤이 생기지 않고, 메인 페이지의 날짜·시작 시각·장소의 계산된 글자 크기가 16px 이상이다

#### Scenario: 데스크톱 메인
- **WHEN** 너비 1280px 화면에서 메인 페이지를 연다
- **THEN** 가로 스크롤이 생기지 않고, 왼쪽 열에 워드마크와 날짜 블록이, 오른쪽 열에 CRT·두 창·파일 아이콘이 놓인다

### Requirement: 녹색 모노크롬 팔레트
사이트의 모든 색은 비주얼 가이드의 다섯 디자인 토큰(`#030E0A`, `#103924`, `#70FF9D`, `#38754D`, `#D5FFE0`)이거나 `visual/ILPAK_template.svg`에 이미 쓰인 녹색 계열 값이어야 한다(MUST).

#### Scenario: 허용 색상만 사용
- **WHEN** 사이트의 HTML·CSS·SVG에 쓰인 색상 값을 모두 뽑는다
- **THEN** 모든 값이 허용 목록 안에 있다

### Requirement: 링크 미리보기
세 페이지는 단톡방에 링크를 붙였을 때 미리보기가 뜨도록 `og:title`, `og:description`, `og:image`, `og:url` 메타 태그를 가져야 한다(MUST). `og:image`는 절대 URL의 PNG 이미지여야 하고(MUST), `og:url`은 그 페이지 자신의 절대 URL이어야 한다(MUST).

#### Scenario: 메타 태그 존재
- **WHEN** 각 페이지의 `<head>`를 검사한다
- **THEN** 네 가지 Open Graph 메타 태그가 있고, `og:image` 값이 `https://`로 시작해 `.png`로 끝나며, `og:url`이 그 페이지의 주소다

#### Scenario: 미리보기 이미지 존재
- **WHEN** 배포된 사이트에서 `og:image` URL을 요청한다
- **THEN** PNG 이미지가 응답된다

### Requirement: 검색 엔진 비노출
세 페이지는 검색 엔진 색인을 막는 `<meta name="robots" content="noindex, nofollow">`를 가져야 한다(MUST).

#### Scenario: noindex 메타
- **WHEN** 각 페이지의 `<head>`를 검사한다
- **THEN** `noindex, nofollow` robots 메타 태그가 있다

### Requirement: 움직임 줄이기 존중
사이트의 애니메이션은 사용자가 운영체제에서 움직임 줄이기를 켰을 때 멈춰야 한다(MUST).

#### Scenario: prefers-reduced-motion
- **WHEN** `prefers-reduced-motion: reduce` 환경에서 메인 페이지를 연다
- **THEN** 애니메이션 없이 모든 텍스트가 처음부터 보인다
