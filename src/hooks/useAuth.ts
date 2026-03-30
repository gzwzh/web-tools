import { useState, useEffect, useCallback } from 'react'
import {
  generateSignedNonce,
  encodeSignedNonce,
  getWebLoginUrl,
  pollToken,
  checkLogin,
  getUserInfo,
  logout,
  saveToken,
  getToken,
  clearToken,
  UserInfo
} from '../utils/auth'

export interface AuthState {
  isLoggedIn: boolean
  userInfo: UserInfo | null
  token: string | null
  loading: boolean
  error: string | null
}

export function useAuth() {
  const [state, setState] = useState<AuthState>({
    isLoggedIn: false,
    userInfo: null,
    token: getToken(),
    loading: false,
    error: null
  })

  const [isLoggingIn, setIsLoggingIn] = useState(false)
  const [cancelLogin, setCancelLogin] = useState(false)

  // 初始化时检查登录状态
  useEffect(() => {
    const initAuth = async () => {
      const token = getToken()
      if (token) {
        try {
          const isValid = await checkLogin(token)
          if (isValid) {
            try {
              const userInfo = await getUserInfo(token)
              setState(prev => ({
                ...prev,
                isLoggedIn: true,
                userInfo,
                token
              }))
            } catch (error) {
              console.error('获取用户信息失败：', error)
              // 即使获取用户信息失败，也认为已登录
              setState(prev => ({
                ...prev,
                isLoggedIn: true,
                token
              }))
            }
          } else {
            clearToken()
            setState(prev => ({
              ...prev,
              isLoggedIn: false,
              userInfo: null,
              token: null
            }))
          }
        } catch (error) {
          console.error('初始化认证失败：', error)
          clearToken()
          setState(prev => ({
            ...prev,
            isLoggedIn: false,
            userInfo: null,
            token: null
          }))
        }
      }
    }

    initAuth()

    // 监听 localStorage 变化（用于跨标签页同步）
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'auth_token' && e.newValue) {
        // Token 被更新，重新初始化认证
        initAuth()
      }
    }

    window.addEventListener('storage', handleStorageChange)

    // 定期检查登录状态（每1秒检查一次，登录后更快响应）
    const interval = setInterval(initAuth, 1000)
    return () => {
      clearInterval(interval)
      window.removeEventListener('storage', handleStorageChange)
    }
  }, [])

  const login = useCallback(async () => {
    setIsLoggingIn(true)
    setCancelLogin(false)
    setState(prev => ({ ...prev, loading: true, error: null }))

    try {
      // 1. 生成带签名的nonce
      const signedNonce = generateSignedNonce()
      const encodedNonce = encodeSignedNonce(signedNonce)

      // 2. 获取网页端登录地址
      const webLoginUrl = await getWebLoginUrl()

      // 3. 打开登录网页
      const loginUrl = `${webLoginUrl}?client_type=desktop&client_nonce=${encodedNonce}`
      
      if (window.electron?.openExternal) {
        await window.electron.openExternal(loginUrl)
      } else {
        window.open(loginUrl, '_blank')
      }

      // 4. 轮询获取Token
      const token = await pollToken(encodedNonce, 300, () => cancelLogin)

      // 5. 保存Token并获取用户信息
      saveToken(token)
      const userInfo = await getUserInfo(token)

      setState(prev => ({
        ...prev,
        isLoggedIn: true,
        userInfo,
        token,
        loading: false,
        error: null
      }))
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : '登录失败'
      setState(prev => ({
        ...prev,
        loading: false,
        error: errorMsg
      }))
    } finally {
      setIsLoggingIn(false)
    }
  }, [cancelLogin])

  const handleLogout = useCallback(async () => {
    if (!state.token) return

    setState(prev => ({ ...prev, loading: true, error: null }))

    try {
      await logout(state.token)
      clearToken()
      setState(prev => ({
        ...prev,
        isLoggedIn: false,
        userInfo: null,
        token: null,
        loading: false,
        error: null
      }))
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : '退出登录失败'
      setState(prev => ({
        ...prev,
        loading: false,
        error: errorMsg
      }))
    }
  }, [state.token])

  const cancelLoginFlow = useCallback(() => {
    setCancelLogin(true)
  }, [])

  return {
    ...state,
    login,
    logout: handleLogout,
    cancelLogin: cancelLoginFlow,
    isLoggingIn
  }
}
