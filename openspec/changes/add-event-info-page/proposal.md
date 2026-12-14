# Proposal

## Why

ILPAK RE:LIVE 2026 송년회(2026.12.27 SUN)까지 12일이 남았지만, 동창들이 단톡방에서 열어볼 행사 안내 링크가 없다. 1차 티저 포스터(`visual/ILPAK_template.svg`)에는 날짜와 "MORE INFO COMING SOON"만 있고, 새로 확정된 시작 시각(19:00 KST), 장소(온라인, Discord), 스테이지 구성(ROOT, HASSIUM)을 담은 곳이 없다. 라인업과 시간표는 아직 임시 데이터라서, 확정되는 순간 바로 공개할 수 있는 자리가 필요하다.

## What Changes

- `visual/`의 녹색 CRT 비주얼 시스템과 Google Stitch 디자인(`design/stitch/export/`)을 따르는 정적 사이트를 만든다. 페이지는 메인(`/`), 라인업(`/lineup/`), 타임테이블(`/timetable/`) 세 개다.
- 메인 페이지는 1차 티저 확정 카피에 확정 정보(19:00 KST, Discord 온라인)를 더한다.
- 라인업·타임테이블 페이지는 확정된 스테이지 두 개(ROOT // CH_01, HASSIUM // CH_02)를 보여주고, 라인업과 시간표 자리는 잠근다(`[???]`, `ACCESS LOCKED`).
- 라인업·시간표 데이터는 파일 하나(`content/program.json`)에 둔다. 이 파일에 값을 넣고 다시 배포하면 잠금이 풀린다. 임시 데이터는 저장소에 넣지 않는다.
- 휴대폰(단톡방에서 링크를 여는 주 환경)을 기본으로 한 반응형 페이지로 만들고, 링크 미리보기(Open Graph)를 넣는다.
- 의존성 없는 Node 빌드 스크립트로 페이지를 생성하고, GitHub Actions로 GitHub Pages에 배포한다.
- 빌드 결과를 검사하는 테스트(`node --test`)를 더한다.

## Capabilities

### New Capabilities

- `event-info-page`: ILPAK 송년회 공개 안내 사이트(메인·라인업·타임테이블)가 보여주는 행사 정보, 잠금과 공개 규칙, 비주얼 규칙, 링크 미리보기, 공개 범위

### Modified Capabilities

(없음)

## Impact

- 새 파일: `content/`(행사 정보와 라인업·시간표 데이터), `src/`(페이지 템플릿, CSS, 이미지), `tools/`(빌드 스크립트, 미리보기 카드), `tests/`, `.github/workflows/pages.yml`, `.gitignore`
- 빌드 결과물 `dist/`는 git에 넣지 않고 배포 때 만든다.
- 기존 파일: `visual/`은 읽기만 한다. `design/stitch/export/` 중 임시 데이터가 든 화면과 제3자 포스터 이미지는 git에서 제외한다.
- 의존성: npm 패키지 없음. 웹폰트는 Google Fonts에서 불러온다. 빌드와 테스트는 Node 내장 모듈만 쓴다.
- 외부 시스템: GitHub 공개 저장소와 GitHub Pages. 저장소 생성과 push는 구현 단계에서 사용자 확인을 받고 진행한다.
