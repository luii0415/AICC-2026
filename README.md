# AICC-2026

AI in Content Creation (2026-2) 프로토타입 웹사이트.

## 구조

```
AICC-2026/
└─ frontend/          # React + Vite + TypeScript + Tailwind CSS
   └─ src/
      ├─ pages/       # 페이지 단위 컴포넌트 (라우트 1개 = 파일 1개)
      ├─ components/  # 재사용 UI 컴포넌트
      ├─ layouts/     # 공통 레이아웃 (헤더/네비)
      ├─ lib/         # 유틸, 목업 데이터
      ├─ router.tsx   # 라우트 정의 (여기서만 관리)
      └─ index.css    # Tailwind + 디자인 토큰(@theme)
```

## 시작하기

Node.js 20 이상 필요.

```bash
cd frontend
npm install
npm run dev      # http://localhost:5173
```

| 명령 | 설명 |
| --- | --- |
| `npm run dev` | 개발 서버 (저장 시 즉시 반영) |
| `npm run build` | 타입 체크 + 프로덕션 빌드 (`dist/`) |
| `npm run preview` | 빌드 결과 미리보기 |
| `npm run lint` | oxlint 검사 |
| `npm run format` | Prettier 정렬 (Tailwind 클래스 순서 포함) |

## 새 페이지 추가

1. `frontend/src/pages/MyPage.tsx` 생성
2. `frontend/src/router.tsx` 의 `children` 에 `{ path: 'my', Component: MyPage }` 추가
3. 필요하면 `layouts/RootLayout.tsx` 의 `navItems` 에 메뉴 추가

import 경로는 `@/` 가 `src/` 를 가리킵니다 (예: `import Button from '@/components/Button'`).
