# Youngseung Jeon — personal website

빌드 없이 GitHub Pages에서 바로 동작하는 정적 홈페이지입니다.

## 파일 구조

| 파일 | 내용 |
| --- | --- |
| `index.html` | 소개(about) 문구, 상단 메뉴, 프로필 링크 |
| `data.js` | 뉴스, 논문, 서비스 목록 — **대부분의 수정은 이 파일에서** |
| `style.css` | 색상·폰트·간격 (맨 위 `:root` 변수) |
| `main.js` | 화면을 그리는 코드 (수정할 필요 없음) |
| `favicon.svg` | 브라우저 탭 아이콘 |
| `images/` | `profile.jpg`, `pubs/` 논문 그림 |

## 처음 배포하기

1. GitHub에서 **New repository** → 이름을 정확히 `<GitHub아이디>.github.io` 로 → Public → Create.
2. 레포 화면에서 **Add file → Upload files** → 이 폴더를 열고 **안에 있는 파일들**(`index.html`, `data.js` 등)을 모두 끌어다 놓기 → **Commit changes**.
   바깥 폴더(`youngseung-homepage`)째 올리면 사이트 주소가 `/youngseung-homepage/`로 바뀌니 주의하세요.
3. **Settings → Pages** → Source: **Deploy from a branch** → Branch: **main**, 폴더 **/(root)** → Save.
4. 1–2분 뒤 `https://<GitHub아이디>.github.io` 에서 확인.

## 자주 하는 수정

- **프로필 사진**: 정사각형 사진을 `images/profile.jpg` 이름으로 올리면 자동으로 바뀝니다.
- **뉴스 추가**: `data.js`의 `NEWS`에 한 항목 추가 (`date: "2026-12"`, `type: "paper"` 등). 날짜순 정렬은 자동이고, 6개 이상이면 "Show all" 버튼이 생깁니다.
- **논문 추가**: `PUBLICATIONS`의 블록 하나를 복사해서 내용만 바꾸기. 연도순 정렬은 자동입니다.
- **논문 그림**: `images/pubs/halo.png`처럼 올리고 해당 논문의 `image: "images/pubs/halo.png"`로 바꾸기 (16:9 권장). 비워두면 자동 생성된 썸네일이 보입니다.
- **주제(필터) 바꾸기**: `TOPICS`에서 이름과 색을 바꾸고, 논문의 `topics`에 같은 이름을 쓰기.
- **Service / Leadership**: `SERVICE`에 항목을 넣으면 메뉴와 섹션이 자동으로 나타납니다.
- **소개 문구, 링크**: `index.html`의 `ABOUT` 부분.
- **색상**: `style.css` 맨 위의 `--teal`, `--indigo`.

GitHub 웹에서 파일을 열고 연필 아이콘(Edit)으로 고친 뒤 Commit하면 1분 안에 반영됩니다.

## 내 컴퓨터에서 미리보기

`index.html`을 더블클릭하거나, 이 폴더에서 `python3 -m http.server` 실행 후 http://localhost:8000 접속.

## 참고

- `.nojekyll`은 GitHub Pages가 파일을 그대로 쓰게 하는 빈 파일입니다. 지워져도 사이트는 동작합니다.
- 디자인은 [dayeonki.github.io](https://dayeonki.github.io/)를 참고했고, 코드는 새로 작성했습니다.
