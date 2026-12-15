## MODIFIED Requirements

### Requirement: 확정 행사 정보 표시
메인 페이지는 행사 로고(윗줄 `ILPAK Year-End Party 2026`, 아랫줄 픽셀 글자 `Re:LIVE`)를 표시하고, 행사명 `ILPAK Re:LIVE 2026`을 `<h1>`과 `<title>`의 텍스트로 가져야 한다(MUST). 메인 페이지는 날짜 `2026.12.27 SUN`, 시작 시각 `19:00 KST`, 장소 `ONLINE ON DISCORD`를 HTML 텍스트로 표시해야 한다(MUST). 모든 페이지의 푸터는 `2026.12.27 SUN // 19:00 KST // DISCORD`를 표시해야 한다(MUST).

#### Scenario: 날짜·시간·장소 확인
- **WHEN** 동창이 메인 페이지를 연다
- **THEN** 화면에 `2026.12.27 SUN`, `19:00 KST`, `ONLINE ON DISCORD`가 보인다

#### Scenario: 행사명의 텍스트 제공
- **WHEN** 화면 낭독기나 텍스트 검사로 메인 페이지를 읽는다
- **THEN** `<h1>`과 `<title>`에서 `ILPAK Re:LIVE 2026`이 읽힌다

#### Scenario: JavaScript 없이도 정보 표시
- **WHEN** JavaScript가 꺼진 브라우저로 세 페이지를 연다
- **THEN** 각 페이지의 모든 텍스트가 그대로 보인다

#### Scenario: 새 행사 로고 표시
- **WHEN** 동창이 메인 페이지를 연다
- **THEN** `<h1>` 자리에 윗줄 `ILPAK Year-End Party 2026`과 아랫줄 픽셀 글자 `Re:LIVE`로 된 로고가 보이고, 템플릿의 세 줄 워드마크(`ILPAK` / `RE:LIVE` / `2026`)는 보이지 않는다
