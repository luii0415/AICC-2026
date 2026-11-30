import { Navigate, Route, Routes } from 'react-router-dom'
import RootLayout from '@/layouts/RootLayout'
import AboutPage from '@/pages/AboutPage'
import HomePage from '@/pages/HomePage'
import NotFoundPage from '@/pages/NotFoundPage'

// 새 페이지 추가: src/pages 에 컴포넌트를 만들고 아래에 <Route> 한 줄 추가
export default function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        {/* /index.html 로 열어도 홈으로 이동 */}
        <Route path="index.html" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
