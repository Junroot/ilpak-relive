## MODIFIED Requirements

### Requirement: 확정 행사 정보 표시
메인 페이지는 행사 로고(윗줄 `ILPAK Year-End Party 2026`, 아랫줄 픽셀 글자 `Re:LIVE`)를 표시하고, 행사명 `ILPAK RE:LIVE 2026`을 `<h1>`과 `<title>`의 텍스트로 가져야 한다(MUST). 메인 페이지는 날짜 `2026.12.27 SUN`, 시작 시각 `19:00 KST`, 장소 `ONLINE ON DISCORD`를 HTML 텍스트로 표시해야 한다(MUST). 모든 페이지의 푸터는 `2026.12.27 SUN // 19:00 KST // DISCORD`를 표시해야 한다(MUST).

#### Scenario: 날짜·시간·장소 확인
- **WHEN** 동창이 메인 페이지를 연다
- **THEN** 화면에 `2026.12.27 SUN`, `19:00 KST`, `ONLINE ON DISCORD`가 보인다

#### Scenario: 행사명의 텍스트 제공
- **WHEN** 화면 낭독기나 텍스트 검사로 메인 페이지를 읽는다
- **THEN** `<h1>`과 `<title>`에서 `ILPAK RE:LIVE 2026`이 읽힌다

#### Scenario: JavaScript 없이도 정보 표시
- **WHEN** JavaScript가 꺼진 브라우저로 세 페이지를 연다
- **THEN** 각 페이지의 모든 텍스트가 그대로 보인다

#### Scenario: 새 행사 로고 표시
- **WHEN** 동창이 메인 페이지를 연다
- **THEN** `<h1>` 자리에 윗줄 `ILPAK Year-End Party 2026`과 아랫줄 픽셀 글자 `Re:LIVE`로 된 로고가 보이고, 템플릿의 세 줄 워드마크(`ILPAK` / `RE:LIVE` / `2026`)는 보이지 않는다

## ADDED Requirements

### Requirement: 제목 글꼴
세 페이지의 제목 글자(날짜, 시간·장소 줄, 공지 배너, 잠금·공개 표시, 라인업·타임테이블 페이지의 제목, 너비 900px 이상에서의 페이지 부제, 출연자 카드 이름)는 픽셀 글꼴 갈무리7(Galmuri7)로 표시해야 한다(MUST). 제목 글자의 크기는 픽셀이 번지지 않도록 8px의 배수여야 한다(MUST). 그 밖의 글자는 지금 글꼴을 유지한다. 너비 900px 미만의 페이지 부제도 지금처럼 본문 글꼴로 둔다. 글꼴을 불러오지 못해도 제목 글자는 대체 고정폭 글꼴로 보여야 한다(MUST).

#### Scenario: 메인 제목 글자
- **WHEN** 동창이 메인 페이지를 연다
- **THEN** 날짜 `2026.12.27 SUN`, `19:00 KST // ONLINE ON DISCORD`, `MORE INFO COMING SOON`, `[???]`가 갈무리7로 보이고, 계산된 글자 크기가 모두 8px의 배수다

#### Scenario: 하위 페이지 제목 글자
- **WHEN** 동창이 라인업 페이지나 타임테이블 페이지를 연다
- **THEN** 페이지 제목(`ARTIST LINEUP`, `TIMETABLE`)과 잠금 표시 `[???]`가 갈무리7로 보이고, 너비 900px 이상에서는 페이지 부제(`2 DISCORD STAGES`, `2026.12.27 SUN // 19:00 KST // DISCORD`)도 갈무리7로 보인다. 너비 900px 미만에서 부제는 지금처럼 IBM Plex Mono로 보인다

#### Scenario: 본문 글자는 그대로
- **WHEN** 메인 페이지의 슬로건, 터미널 로그, 창 안 파일 목록, 푸터를 본다
- **THEN** 이 글자들은 갈무리7이 아닌 지금 글꼴(IBM Plex Mono)로 보인다

#### Scenario: 글꼴을 불러오지 못할 때
- **WHEN** 글꼴 서버 요청이 막힌 브라우저로 너비 360px과 1280px에서 세 페이지를 연다
- **THEN** 제목 글자가 대체 고정폭 글꼴로 모두 보이고, 가로 스크롤이 생기지 않는다

### Requirement: 링크 미리보기 이미지 구성
링크 미리보기 이미지는 메인 페이지와 같은 행사 로고, 날짜 `2026.12.27 SUN`, 시간·장소 `19:00 KST // ONLINE ON DISCORD`를 담아야 한다(MUST). 미리보기 이미지의 날짜와 시간·장소는 갈무리7로 그려야 한다(MUST).

#### Scenario: 미리보기 이미지의 로고와 글꼴
- **WHEN** 단톡방에 사이트 링크를 붙여 미리보기 이미지를 본다
- **THEN** 메인 페이지와 같은 로고, `2026.12.27 SUN`, `19:00 KST // ONLINE ON DISCORD`가 보이고, 날짜와 시간·장소가 갈무리7 픽셀 글꼴로 그려져 있다
