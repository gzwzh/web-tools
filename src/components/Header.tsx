import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft, Menu, MessageSquare, X, Zap } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../hooks/useAuth'
import { useResponsive } from '../hooks/useResponsive'
import { getFeedbackUrl } from '../utils/auth'
import LanguageSwitcher from './LanguageSwitcher'
import { ResponsiveText } from './ResponsiveLayout'
import UserPanel from './UserPanel'

export default function Header() {
  const { t } = useTranslation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const { isMobile, isTablet } = useResponsive()
  const { isLoggedIn, userInfo, logout, login } = useAuth()

  const isHomePage = location.pathname === '/'

  const navItems = [
    { name: t('common.home'), category: 'all' },
    { name: t('common.websiteDetection'), category: 'detection' },
    { name: t('common.seoTools'), category: 'seo' },
    { name: t('common.devTools'), category: 'dev' },
    { name: t('common.encodingConversion'), category: 'encode' },
    { name: t('common.otherTools'), category: 'other' },
  ]

  const handleNavClick = (category: string) => {
    if (location.pathname !== '/') {
      navigate('/?category=' + category)
    } else {
      window.dispatchEvent(new CustomEvent('categoryChange', { detail: category }))
    }
    setMobileMenuOpen(false)
  }

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1)
    } else {
      navigate('/')
    }
  }

  const handleCustomization = async () => {
    try {
      const response = await fetch('https://api-web.kunqiongai.com/soft_desktop/get_custom_url', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      })
      const data = await response.json()
      if (data.code === 1 && data.data?.url) {
        if (window.electron?.openExternal) {
          window.electron.openExternal(data.data.url)
        } else {
          window.open(data.data.url, '_blank')
        }
      }
    } catch (error) {
      console.error(t('errors.fetchCustomUrlFailed'), error)
    }
  }

  const handleFeedback = async () => {
    try {
      const url = await getFeedbackUrl()
      if (!url) return

      const finalUrl = url + '10019'
      if (window.electron?.openExternal) {
        window.electron.openExternal(finalUrl)
      } else {
        window.open(finalUrl, '_blank')
      }
    } catch (error) {
      console.error(t('errors.fetchFeedbackUrlFailed'), error)
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur-md safe-area-top">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            {!isHomePage && (
              <button
                onClick={handleBack}
                className="rounded-lg p-2 text-gray-600 transition-colors hover:bg-indigo-50 hover:text-indigo-600"
                title={t('common.back')}
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
            )}

            <Link to="/" className="flex min-w-0 items-center gap-3">
              <img
                src="/站长工具.png"
                alt={t('common.appName')}
                className="h-9 w-9 rounded-xl sm:h-10 sm:w-10"
                onError={(event) => {
                  ;(event.target as HTMLImageElement).style.display = 'none'
                }}
              />
              <div className="min-w-0">
                <ResponsiveText
                  size={{ mobile: 'lg', tablet: 'xl', desktop: 'xl', large: 'xl' }}
                  weight="bold"
                  color="text-gray-900"
                  className="truncate whitespace-nowrap"
                >
                  {t('common.appName')}
                </ResponsiveText>
                <p className="hidden xl:block truncate text-sm text-gray-500">{t('common.brandName')}</p>
              </div>
            </Link>
          </div>

          <div className="hidden lg:flex items-center gap-3 xl:gap-4 flex-shrink-0">
            <LanguageSwitcher />

            <button
              onClick={handleFeedback}
              className="inline-flex items-center gap-2 rounded-lg border border-indigo-100 bg-indigo-50 px-3 py-2 text-sm font-medium text-indigo-600 transition-colors hover:bg-indigo-100"
              title={t('common.feedback')}
            >
              <MessageSquare className="h-4 w-4" />
              <span>{t('common.feedback')}</span>
            </button>

            <button
              onClick={handleCustomization}
              className="inline-flex items-center gap-2 rounded-lg border border-indigo-100 bg-indigo-50 px-3 py-2 text-sm font-medium text-indigo-600 transition-colors hover:bg-indigo-100"
              title={t('common.customization')}
            >
              <Zap className="h-4 w-4" />
              <span>{t('common.customization')}</span>
            </button>

            {isLoggedIn && userInfo ? (
              <UserPanel
                avatar={userInfo.avatar}
                nickname={userInfo.nickname}
                onLogout={logout}
                isLoading={false}
              />
            ) : (
              <button
                onClick={login}
                className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
              >
                {t('auth.login')}
              </button>
            )}
          </div>

          <button
            className="lg:hidden rounded-lg p-2 text-gray-600 transition-colors hover:bg-indigo-50 hover:text-indigo-600"
            onClick={() => setMobileMenuOpen((value) => !value)}
            title={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <div className="mt-3 hidden lg:flex items-center justify-center border-t border-gray-100 pt-3">
          <nav className="flex flex-wrap items-center justify-center gap-1 xl:gap-2">
            {navItems.map((item) => (
              <button
                key={item.category}
                onClick={() => handleNavClick(item.category)}
                className="rounded-lg px-3 py-2 text-sm text-gray-600 transition-colors hover:bg-indigo-50 hover:text-indigo-600 whitespace-nowrap"
              >
                {item.name}
              </button>
            ))}
          </nav>
        </div>

        {(isTablet || isMobile) && mobileMenuOpen && (
          <div className="mt-3 border-t border-gray-100 pt-3 lg:hidden">
            <nav className="grid grid-cols-2 gap-2">
              {navItems.map((item) => (
                <button
                  key={item.category}
                  onClick={() => handleNavClick(item.category)}
                  className="rounded-lg px-4 py-3 text-center text-sm text-gray-600 transition-colors hover:bg-indigo-50 hover:text-indigo-600"
                >
                  {item.name}
                </button>
              ))}
            </nav>

            <div className="mt-3">
              <LanguageSwitcher mobile />
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                onClick={handleFeedback}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-indigo-100 bg-indigo-50 px-4 py-3 text-sm font-medium text-indigo-600"
              >
                <MessageSquare className="h-4 w-4" />
                <span>{t('common.feedback')}</span>
              </button>

              <button
                onClick={handleCustomization}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-indigo-100 bg-indigo-50 px-4 py-3 text-sm font-medium text-indigo-600"
              >
                <Zap className="h-4 w-4" />
                <span>{t('common.customization')}</span>
              </button>
            </div>

            {!isLoggedIn && (
              <button
                onClick={login}
                className="mt-3 w-full rounded-lg bg-indigo-600 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
              >
                {t('auth.login')}
              </button>
            )}
          </div>
        )}
      </div>
    </header>
  )
}
