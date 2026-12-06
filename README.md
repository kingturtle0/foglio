# foglio

개인 포트폴리오와 글을 모아 두는 사이트입니다. Next.js 정적 export로 빌드해 GitHub Pages에 배포합니다.

- 공개 주소: https://kingturtle0.github.io/foglio/

## 로컬에서 실행하기

Node.js 24를 권장합니다 (배포 환경과 같은 버전).

```bash
git clone https://github.com/kingturtle0/foglio.git
cd foglio
npm ci
npm run dev
```

브라우저에서 http://localhost:3000 을 엽니다. 다른 브랜치를 확인하려면 `git checkout <브랜치>` 뒤에 `npm ci`를 다시 실행합니다 (의존성이 바뀌었을 수 있습니다).

Mac과 Windows 모두 같은 명령으로 동작합니다.

### 배포 전 확인

```bash
npm run lint
npm run typecheck
npm run build      # out/ 폴더에 배포될 결과가 만들어집니다
```

## 콘텐츠 수정하기

| 내용 | 파일 |
|---|---|
| 소개, 연락처 | `content/site.ts` |
| 프로젝트 | `content/projects.ts` |
| 경력 | `content/experience.ts` |
| 글 | `content/posts/*.md` |

### 글 쓰기

`content/posts/`에 마크다운 파일을 하나 만들면 글 하나가 됩니다. 파일 이름이 주소가 됩니다. 예: `my-first-post.md` → `/writing/my-first-post/`

```markdown
---
title: 글 제목
date: 2026-12-02
summary: 목록과 미리보기에 보일 한두 문장
tags: [회고, 설계]
draft: true
---

본문은 마크다운으로 씁니다.
```

- `title`, `date`, `summary`는 필수입니다. 빠지거나 날짜 형식(`YYYY-MM-DD`)이 틀리면 빌드가 실패합니다.
- `draft: true`인 글은 `npm run dev`에서만 "초안" 표시와 함께 보이고, 배포에는 포함되지 않습니다. 공개할 때 이 줄을 지웁니다.

## 배포 규칙

`main` 브랜치에 push되면 GitHub Actions가 자동으로 빌드하고 배포합니다 (`.github/workflows/deploy-pages.yml`). 이 사이트는 채용 플랫폼과 연결되어 있으므로:

- **`main`에는 공개해도 되는 것만 들어갑니다.**
- 작업은 브랜치에서 하고, 로컬에서 확인이 끝나기 전의 PR은 Draft로 둡니다.
- 확인이 끝나면 PR을 Ready로 바꾸고 머지합니다.

결정 배경은 [ADR 0003](docs/adr/0003-deploy-policy.md)에 있습니다.

## 기록

설계 결정은 `docs/adr/`에 남깁니다. AI와 작업하는 방식은 `AGENTS.md`를 따릅니다 (`CLAUDE.md`는 이 파일을 불러옵니다).
