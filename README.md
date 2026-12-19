# 박진영 | Cloud Infrastructure Engineer

[hwara-dev.kr](https://hwara-dev.kr) · React와 Vite로 만든 개인 포트폴리오입니다.

자기소개와 핵심 역량, 경력, 프로젝트별 설계 및 문제 해결 과정을 소개합니다. 홈에서 이력서와 포트폴리오 PDF를 내려받을 수 있습니다.

## 로컬 실행

```bash
npm ci
npm run dev
```

## 빌드 및 미리보기

```bash
npm run build
npm run preview
```

빌드 결과는 `dist/`에 생성됩니다. 사이트는 Amazon S3 정적 웹 사이트 호스팅과 Cloudflare를 사용합니다.

## 콘텐츠 수정

- `src/data/index.js` — 프로필, 핵심 역량, 경력 및 프로젝트 목록
- `src/data/projects/` — 프로젝트별 상세 본문
- `src/data/cases.js` — 상세 본문 파싱 및 관련 자료 링크
- `public/documents/` — 공개용 이력서와 포트폴리오 PDF
