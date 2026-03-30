import { useState, useCallback } from 'react'
import { useAuth } from './useAuth'

export function useLoginRequired() {
  const { isLoggedIn } = useAuth()
  const [showLoginModal, setShowLoginModal] = useState(false)

  const checkLogin = useCallback(() => {
    if (!isLoggedIn) {
      setShowLoginModal(true)
      return false
    }
    return true
  }, [isLoggedIn])

  const handleLogin = useCallback(() => {
    const webLoginUrl = 'http://111.229.158.50:1388/login'
    if (window.electron?.openExternal) {
      window.electron.openExternal(webLoginUrl)
    } else {
      window.open(webLoginUrl, '_blank')
    }
  }, [])

  return {
    isLoggedIn,
    showLoginModal,
    setShowLoginModal,
    checkLogin,
    handleLogin
  }
}
