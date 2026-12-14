# Google Stitch 입력 키트

ILPAK RE:LIVE 2026 안내 페이지(OpenSpec change `add-event-info-page`)의 화면 디자인을 Google Stitch로 만들 때 쓰는 파일이다. Stitch에서 나온 화면은 레이아웃과 시각 디자인의 기준으로만 쓰고, 실제 코드는 change의 spec(`openspec/changes/add-event-info-page/specs/event-info-page/spec.md`)에 맞춰 다시 짠다.

| 파일 | 용도 |
|---|---|
| `DESIGN.md` | Stitch 프로젝트에 가져올 디자인 규칙. 색·폰트 토큰과 레이아웃·금지 사항. [DESIGN.md 공개 사양](https://github.com/google-labs-code/design.md) 형식 |
| `prompt.md` | Stitch에 붙여 넣을 프롬프트 두 개(모바일 390px, 데스크톱 1280px) |
| `reference.png` | `visual/ILPAK_template.svg`를 1080×1350으로 렌더링한 참고 이미지 |

## Stitch에서 하는 일

1. [Stitch](https://stitch.withgoogle.com)에서 새 프로젝트를 만든다.
2. (선택) 프로젝트의 디자인 시스템 패널에서 `DESIGN.md`를 가져온다. 메뉴를 못 찾으면 건너뛴다. 프롬프트 1에 색과 폰트 규칙이 들어 있다.
3. 모바일 화면으로 시작해 `reference.png`를 첨부하고 `prompt.md`의 프롬프트 1을 붙여 넣는다.
4. 결과를 아래 점검표로 확인하고, 어긋난 부분은 짧은 후속 프롬프트로 고친다. 예: "Remove the navigation bar", "Use only the listed text".
5. 모바일이 마음에 들면 같은 프로젝트에서 프롬프트 2로 데스크톱 화면을 만든다.

## 점검표

- 문구가 `prompt.md` 목록과 한 글자도 다르지 않다. 특히 밑줄(`RAMGAK_ERR.LOG`), 마침표(`2026.12.27`, `NO GRADUATION FROM ILPAK.`), `//` 구분자.
- 목록에 없는 문구·메뉴·버튼·사진이 없다.
- 녹색 계열 말고 다른 색이 없다.
- 모바일에서 날짜·시간·장소가 한눈에 읽힌다.
- CRT가 페이지 전체를 감싸는 테두리가 아니라 가운데 놓인 독립 오브젝트다.

워드마크(`ILPAK` / `RE:LIVE` / `2026`)와 CRT 그림은 구현 때 템플릿 SVG로 바꾸므로, Stitch 결과에서 픽셀 글자가 조금 깨져도 크기와 위치만 맞으면 된다.

## 결과 넘겨주기 (파일)

MCP는 쓰지 않는다. 화면마다 코드와 스크린숏을 `design/stitch/export/`에 아래 이름으로 저장한다.

| 파일 | 꺼내는 방법 |
|---|---|
| `mobile.html`, `desktop.html` | 캔버스에서 화면을 선택하고 코드 아이콘(`< >`)을 눌러 전체 코드를 복사한 뒤 새 파일로 저장한다 |
| `mobile.png`, `desktop.png` | Export 메뉴의 압축 파일에 든 스크린숏을 쓰거나, 화면을 직접 캡처한다 |
| `stitch-DESIGN.md` (있으면) | 압축 파일에 Stitch가 고친 DESIGN.md가 들어 있으면 이름을 바꿔 함께 넣는다 |

Export 압축 파일에는 HTML이 빠지고 스크린숏과 DESIGN.md만 들어 있는 경우가 있다고 알려져 있다. HTML은 코드 아이콘으로 꺼내는 방법이 확실하다. 디자인을 다시 고치면 같은 이름으로 덮어쓴다.
