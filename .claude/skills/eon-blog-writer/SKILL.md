---
name: eon-blog-writer
description: 경기대학교 전자공학과 학술 동아리 EoN 홈페이지(kyonggi-eon.github.io)의 블로그 글, 소식(공지·행사·수상), 프로젝트 카드를 EoN 편집 규칙과 마크다운/수식/임베드 규격에 맞게 작성·교정·검수하는 전용 에디터 스킬입니다.
---

# EoN 블로그 에디터 전용 스킬 (eon-blog-writer)

이 스킬은 **EoN Editor**와 **EoN MCP 서버**(`eon-editor-mcp`)를 통해 `Kyonggi-EoN/kyonggi-eon.github.io` 콘텐츠를 작성·수정·검수할 때 따르는 공식 가이드라인입니다.

## 1. 콘텐츠 위치와 파일 이름 규칙

| 종류 | 저장 폴더 | 파일 이름 규칙 | 생성 URL |
|---|---|---|---|
| 블로그 글 | `content/_posts/YYYY/` | `YYYY-MM-DD-영문-슬러그.md` | `/blog/YYYY/영문-슬러그/` |
| 소식 (공지·행사·수상) | `content/_news/YYYY/` | `YYYY-MM-DD-영문-슬러그.md` | `/news/YYYY/영문-슬러그/` |
| 프로젝트 카드 | `content/_projects/` | `영문-슬러그.md` | `/projects/영문-슬러그/` |
| 이미지 | 글마다 폴더 (아래) | `01.png`, 대표 이미지는 `cover.png` | `/content/images/...` |

- 슬러그는 소문자 영문, 숫자, 하이픈(`-`)만 사용합니다.
- 블로그 글과 소식은 반드시 날짜 연도(`YYYY/`) 하위 폴더에 저장합니다.
- 이미지는 그 글의 폴더에 둡니다 (EoN Editor의 `imagePostFolders`와 같은 규칙, `.eon-editor.json`):
  - 블로그 글 `content/_posts/2026/2026-11-20-yolo.md` → `content/images/posts/2026/yolo/`
  - 소식 `content/_news/2026/2026-11-20-fall-mt.md` → `content/images/news/_news/2026/fall-mt/`
  - 프로젝트 `content/_projects/igzo-tft.md` → `content/images/projects/_projects/igzo-tft/`

## 2. 머리말(YAML Front Matter) 규격

`content/_data/labels.yml`에 정의된 분류 코드만 사용합니다.

- **블로그 글 (`_posts`)**:
  - 필수: `title`, `author`, `category`, `tags`, `summary`
  - 허용 `category`: `guide` (가이드), `seminar` (세미나), `study` (스터디), `review` (논문 리뷰), `tech` (기술), `log` (활동 기록)
  - 선택: `date`, `image` (`/content/images/posts/YYYY/슬러그/cover.png`)
- **소식 (`_news`)**:
  - 필수: `title`, `date`, `category`
  - 허용 `category`: `notice` (공지), `event` (행사), `award` (수상), `seminar` (세미나), `recruit` (모집), `visit` (견학), `project` (프로젝트)
  - 선택: `image`, `link` (외부 링크 이동 시), `tags`, `summary`
- **프로젝트 (`_projects`)**:
  - 필수: `title`, `summary`, `tags`, `status`, `year`, `featured`, `order`
  - 허용 `status`: `active` (진행 중), `done` (완료), `archived` (보관)
  - 선택: `repo` (`Kyonggi-EoN/...`), `site` (`https://kyonggi-eon.github.io/.../`), `image`, `members`

## 3. EoN 문체와 마크다운/수식/임베드 규격

- **문체**: 명료하고 간결한 한국어 기술/활동 문체(`~했습니다`, `~합니다` 기본). 과장된 미사여구나 불필요한 이모지 남발을 피합니다.
- **제목 계층**: 본문 소제목은 `##`부터 시작합니다(`#`은 페이지 상단 `title`이 이미 사용).
- **수식 (KaTeX)**:
  - 인라인 수식: `$E = mc^2$`
  - 블록 수식: 앞뒤 빈 줄과 함께 `$$ ... $$`
- **강조·서식**:
  - 굵게 `**강조**`, 기울임 `*기울임*`, 밑줄 `<u>밑줄</u>`
  - 형광펜 배경색: `<mark style="background-color: #fef08a;">내용</mark>`
  - 정렬 블록: `<div class="align-center" markdown="1">\n\n내용\n\n</div>` (`align-left`, `align-center`, `align-right`)
- **이미지**: `![설명이 담긴 대체 텍스트](/content/images/posts/YYYY/슬러그/파일명.png)`
- **임베드 (유튜브 · 구글 드라이브 · 링크 카드)**:
  - 영상/슬라이드: `<div class="eon-embed"><iframe src="..." title="..." loading="lazy" allowfullscreen></iframe></div>`
  - 문서/PDF: `<div class="eon-embed eon-embed--doc"><iframe src="..." title="..." loading="lazy"></iframe></div>`
  - 링크 카드: `<a class="eon-link-card" href="..." target="_blank" rel="noopener noreferrer">...</a>`
  - MCP `format_embed` 도구가 있으면 직접 HTML을 조립하지 말고 도구를 호출합니다.

## 4. MCP 도구 활용 & 보안 원칙

- 기존 글 구조와 태그 스타일을 참고할 때 `list_posts`, `list_tags_and_categories`, `read_post`를 먼저 조회합니다.
- 새 글 작성 후 반드시 `validate_post`로 YAML 오류·잘못된 분류 코드·깨진 이미지 경로·수식 괄호 짝을 점검합니다.
- **보안 원칙**: 어떤 토큰·API 키·비밀번호도 글이나 설정 파일에 기록하지 않습니다. Git 커밋·푸시는 반드시 사용자가 EoN Editor의 **올리기** 버튼이나 본인의 Git 권한으로 직접 실행합니다.
