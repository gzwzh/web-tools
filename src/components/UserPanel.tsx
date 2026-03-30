import { useState, useRef, useEffect } from 'react'
import { LogOut, User, Loader } from 'lucide-react'
import { useTranslation } from 'react-i18next'

interface UserPanelProps {
  avatar?: string
  nickname?: string
  onLogout: () => void
  isLoading?: boolean
}

export default function UserPanel({ avatar, nickname, onLogout, isLoading }: UserPanelProps) {
  const { t } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)

  // 点击外部关闭面板
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (panelRef.current && !panelRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  return (
    <div ref={panelRef} className="relative">
      {/* 用户按钮 */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors min-w-0"
        title={nickname || t('auth.user')}
      >
        {avatar ? (
          <img
            src={avatar}
            alt={nickname}
            className="w-7 h-7 rounded-full object-cover flex-shrink-0"
            onError={(e) => {
              e.currentTarget.style.display = 'none'
            }}
          />
        ) : (
          <User className="w-6 h-6 text-gray-600 flex-shrink-0" />
        )}
        <span className="text-sm text-gray-700 hidden sm:inline font-medium whitespace-nowrap">{nickname}</span>
      </button>

      {/* 下拉面板 */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
          {/* 用户信息 */}
          <div className="p-4 border-b border-gray-100">
            <div className="flex items-center gap-3">
              {avatar ? (
                <img
                  src={avatar}
                  alt={nickname}
                  className="w-12 h-12 rounded-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                  }}
                />
              ) : (
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                  <User className="w-6 h-6 text-white" />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900 truncate">{nickname}</p>
                <p className="text-xs text-gray-500">{t('auth.loggedIn')}</p>
              </div>
            </div>
          </div>

          {/* 退出登录按钮 */}
          <button
            onClick={() => {
              setIsOpen(false)
              onLogout()
            }}
            disabled={isLoading}
            className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <Loader className="w-4 h-4 animate-spin" />
            ) : (
              <LogOut className="w-4 h-4" />
            )}
            {isLoading ? t('auth.loggingOut') : t('auth.logout')}
          </button>
        </div>
      )}
    </div>
  )
}
