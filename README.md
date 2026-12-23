# Youngseung Jeon — personal website

빌드 없이 GitHub Pages에서 바로 동작하는 정적 홈페이지입니다.

## 파일 구조

| 파일 | 내용 |
| --- | --- |
| `index.html` | 홈: 소개(about), 뉴스, 대표 논문(AI / HCI), 상단 메뉴, 사진 아래 아이콘 |
| `research.html` | 전체 논문 페이지: 분야·도메인·연도로 골라 보기 |
| `data.js` | 뉴스, 논문, 서비스 목록 — **대부분의 수정은 이 파일에서** |
| `style.css` | 색상·폰트·간격 (맨 위 `:root` 변수) |
| `main.js` | 화면을 그리는 코드 (수정할 필요 없음) |
| `favicon.svg` | 브라우저 탭 아이콘 |
| `images/` | `profile.jpg`, `pubs/` 논문 그림 |

## 처음 배포하기

1. GitHub에서 **New repository** → 이름을 정확히 `<GitHub아이디>.github.io` 로 → Public → Create.
2. 레포 화면에서 **Add file → Upload files** → 이 폴더를 열고 **안에 있는 파일들**(`index.html`, `research.html`, `data.js` 등)을 모두 끌어다 놓기 → **Commit changes**.
   바깥 폴더(`youngseung-homepage`)째 올리면 사이트 주소가 `/youngseung-homepage/`로 바뀌니 주의하세요.
3. **Settings → Pages** → Source: **Deploy from a branch** → Branch: **main**, 폴더 **/(root)** → Save.
4. 1–2분 뒤 `https://<GitHub아이디>.github.io` 에서 확인.

## 논문 추가·수정 (`data.js`의 `PUBLICATIONS`)

블록 하나를 복사해서 내용만 바꾸면 됩니다. 각 항목의 뜻:

- `field`: 분야. `"ai"` 또는 `"hci"`
- `domain`: 도메인. `"science"`, `"design"`, `"politics"`, `"user-modeling"` 중 하나
- `year`: 연도. research 페이지의 연도 필터에 쓰입니다
- `topic`: 홈 화면 카드 오른쪽 위에 보이는 세부 분야 (예: `"drug discovery"`)
- `selected: true`: 홈 화면에도 보입니다. 없으면 research 페이지에만 보입니다
- `hidden: true`: 사이트 어디에도 보이지 않습니다 (파일에는 남겨 둠)
- `image`: 논문 그림 경로 (예: `"images/pubs/halo.png"`, 16:9에 가까울수록 보기 좋음). 비워두면 자동 생성된 썸네일이 보입니다

research 페이지는 연도 최신순으로 정렬하고, 같은 해에서는 출판된 논문을 Preprint·Under review보다 앞에 둡니다. 홈 화면은 `data.js`에 적힌 순서를 따릅니다.

## 자주 하는 수정

- **프로필 사진**: 정사각형 사진을 `images/profile.jpg` 이름으로 올리면 자동으로 바뀝니다.
- **CV**: 새 CV PDF의 이름을 `cv.pdf`로 바꿔서 올리면 기존 파일을 덮어씁니다. 상단 메뉴의 cv와 사진 아래 CV 아이콘이 이 파일을 엽니다 (주소: `https://<GitHub아이디>.github.io/cv.pdf`).
- **뉴스 추가**: `data.js`의 `NEWS`에 한 항목 추가 (`date: "2026-12"`, `type: "paper"` 등). 날짜순 정렬은 자동이고, 6개 이상이면 "Show all" 버튼이 생깁니다.
- **내 이름 강조**: 논문마다 이름 표기가 다르면(`Youngseung Jeon`, `Youngseung ‘Noah’ Jeon`) `data.js` 맨 위 `ME` 목록에 모두 넣으세요. 저자 목록에서 굵게 표시됩니다.
- **홈 화면 연구 소개**: `index.html`의 `ABOUT` 부분 (`Symbiotic Computing for Scientific Discovery`).
- **research 페이지 소개 문장**: `research.html`의 `INTRO` 부분.
- **분야·도메인 이름, 색, 아이콘**: `data.js`의 `FIELDS`, `DOMAINS`. 도메인 아이콘은 fontawesome.com의 무료 아이콘 이름(`fa-flask` 등)을 씁니다.
- **필터된 목록 공유**: `research.html?field=hci&domain=design&year=2024` 처럼 주소에 필터가 남으니 그대로 링크로 보낼 수 있습니다.
- **Service / Leadership**: `SERVICE`에 항목을 넣으면 메뉴와 섹션이 자동으로 나타납니다.
- **색상**: `style.css` 맨 위의 `--teal`, `--indigo`.

GitHub 웹에서 파일을 열고 연필 아이콘(Edit)으로 고친 뒤 Commit하면 1분 안에 반영됩니다.

**고친 내용이 바로 안 보일 때**: GitHub Pages는 브라우저가 파일을 최대 10분까지 저장해 두게 합니다. `data.js`, `main.js`, `style.css`를 고쳤다면 `index.html`과 `research.html` 아래쪽의 `?v=` 뒤 숫자를 아무 새 숫자로 바꿔 함께 올리세요. 그러면 방문자 브라우저가 새 파일을 바로 받아 옵니다. 내 화면에서 확인할 때는 Cmd+Shift+R(강력 새로고침)이나 시크릿 창을 쓰면 됩니다.

## 내 컴퓨터에서 미리보기

이 폴더에서 `python3 -m http.server` 실행 후 http://localhost:8000 접속. (`index.html`을 더블클릭해도 열리지만, research 페이지의 주소 필터는 서버로 열 때 가장 잘 동작합니다.)

## 참고

- `.nojekyll`은 GitHub Pages가 파일을 그대로 쓰게 하는 빈 파일입니다. 지워져도 사이트는 동작합니다.
