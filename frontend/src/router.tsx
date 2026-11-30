import { createBrowserRouter } from 'react-router'
import RootLayout from '@/layouts/RootLayout'
import HomePage from '@/pages/HomePage'
import NotFoundPage from '@/pages/NotFoundPage'
import TestPage from '@/pages/TestPage'

/**
 * 라우트 정의는 이 파일에서만 관리합니다.
 * 새 페이지 추가: src/pages 에 컴포넌트를 만들고 children 에 { path, Component } 한 줄 추가
 */
export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: 'test', Component: TestPage },
      { path: '*', Component: NotFoundPage },
    ],
  },
])
