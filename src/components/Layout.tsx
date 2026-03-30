import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import { useResponsive } from '../hooks/useResponsive'
import { useEffect } from 'react'

export default function Layout() {
  const { isMobile } = useResponsive()

  // 移动端优化：防止内容被底部导航栏遮挡
  useEffect(() => {
    if (isMobile) {
      document.body.style.paddingBottom = '80px' // 为底部导航留出空间
    } else {
      document.body.style.paddingBottom = '0'
    }

    return () => {
      document.body.style.paddingBottom = '0'
    }
  }, [isMobile])

  return (
    <div className="min-h-screen flex flex-col relative">
      <Header />
      <main className={`flex-1 ${isMobile ? 'pb-20' : ''}`}>
        <div className="flex gap-6 px-4 max-w-7xl mx-auto">
          {/* 主内容 */}
          <div className="flex-1">
            <Outlet />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
