## ADDED Requirements

### Requirement: 파비콘
세 페이지는 메인 CRT 바탕화면의 `CHIIKAWA.BMP` 아이콘과 같은 그림을 파비콘으로 가져야 한다(MUST). 파비콘 링크는 상대 경로여서, 사이트가 하위 경로(예: `/ilpak-relive/`)에 배포되어도 아이콘 요청이 404 없이 응답해야 한다(MUST).

#### Scenario: 탭 아이콘
- **WHEN** 동창이 메인, 라인업, 타임테이블 페이지 중 하나를 브라우저에서 연다
- **THEN** 브라우저 탭에 메인 CRT 바탕화면의 `CHIIKAWA.BMP` 아이콘과 같은 그림이 보인다

#### Scenario: 하위 경로 배포에서 파비콘
- **WHEN** 사이트가 `https://<계정>.github.io/ilpak-relive/` 아래에 배포된 상태에서 세 페이지의 파비콘 링크를 요청한다
- **THEN** 세 페이지의 링크가 모두 같은 SVG 파일을 가리키고, 요청이 404 없이 응답한다
