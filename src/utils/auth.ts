import CryptoJS from 'crypto-js'
import i18n from '../i18n/config'

// 客户端与服务端约定的密钥
const SECRET_KEY = '7530bfb1ad6c41627b0f0620078fa5ed'
const API_BASE_URL = 'https://api-web.kunqiongai.com'

export interface SignedNonce {
  nonce: string
  timestamp: number
  signature: string
}

export interface UserInfo {
  avatar: string
  nickname: string
}

export interface LoginResponse {
  code: number
  msg: string
  data: any
}

/**
 * 生成UUID
 */
function generateUUID(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
    const r = (Math.random() * 16) | 0
    const v = c === 'x' ? r : (r & 0x3) | 0x8
    return v.toString(16)
  })
}

/**
 * 生成带签名的临时会话ID
 */
export function generateSignedNonce(): SignedNonce {
  // 1. 生成随机nonce
  const nonce = generateUUID().replace(/-/g, '')

  // 2. 生成时间戳（秒级）
  const timestamp = Math.floor(Date.now() / 1000)

  // 3. 构造待签名的字符串
  const message = `${nonce}|${timestamp}`

  // 4. HMAC-SHA256签名
  const hmacHash = CryptoJS.HmacSHA256(message, SECRET_KEY)
  const signature = CryptoJS.enc.Base64.stringify(hmacHash)

  return {
    nonce,
    timestamp,
    signature
  }
}

/**
 * 将带签名的nonce编码为URL安全的字符串
 */
export function encodeSignedNonce(signedNonce: SignedNonce): string {
  const jsonStr = JSON.stringify(signedNonce)
  let urlSafeStr = CryptoJS.enc.Base64.stringify(CryptoJS.enc.Utf8.parse(jsonStr))
  // 替换base64中的URL不安全字符
  urlSafeStr = urlSafeStr.replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '')
  return urlSafeStr
}

/**
 * 获取网页端登录地址
 */
export async function getWebLoginUrl(): Promise<string> {
  try {
    const response = await fetch(`${API_BASE_URL}/soft_desktop/get_web_login_url`, {
      method: 'POST'
    })
    const result: LoginResponse = await response.json()
    if (result.code === 1) {
      return result.data.login_url
    } else {
      throw new Error(i18n.t('auth.errors.getLoginUrlFailed', { message: result.msg }))
    }
  } catch (error) {
    throw new Error(i18n.t('auth.errors.getLoginUrlException', { error: error instanceof Error ? error.message : String(error) }))
  }
}

/**
 * 轮询获取Token
 */
export async function pollToken(
  encodedNonce: string,
  timeout: number = 300,
  onCancel?: () => boolean
): Promise<string> {
  const startTime = Date.now()
  const pollUrl = `${API_BASE_URL}/user/desktop_get_token`

  while (Date.now() - startTime < timeout * 1000) {
    // 检查是否被取消
    if (onCancel && onCancel()) {
      throw new Error(i18n.t('auth.errors.loginCancelled'))
    }

    try {
      const response = await fetch(pollUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: `client_type=desktop&client_nonce=${encodedNonce}`
      })

      const result: LoginResponse = await response.json()

      if (result.code === 1) {
        return result.data.token
      } else {
        console.log(i18n.t('auth.errors.pollingAbnormal', { message: result.msg }))
      }
    } catch (error) {
      console.log(i18n.t('auth.errors.pollingFailed', { error: error instanceof Error ? error.message : String(error) }))
    }

    // 等待2秒后重试
    await new Promise(resolve => setTimeout(resolve, 2000))
  }

  throw new Error(i18n.t('auth.errors.loginTimeout'))
}

/**
 * 检查是否登录
 */
export async function checkLogin(token: string): Promise<boolean> {
  try {
    const response = await fetch(`${API_BASE_URL}/user/check_login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: `token=${token}`
    })

    if (!response.ok) {
      console.warn(i18n.t('auth.errors.checkLoginStatusFailed', { status: response.status }))
      return false
    }

    const result: LoginResponse = await response.json()
    return result.code === 1
  } catch (error) {
    console.error(i18n.t('auth.errors.checkLoginException'), error)
    return false
  }
}

/**
 * 获取用户信息
 */
export async function getUserInfo(token: string): Promise<UserInfo> {
  try {
    const response = await fetch(`${API_BASE_URL}/soft_desktop/get_user_info`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        token
      }
    })

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`)
    }

    const result: LoginResponse = await response.json()
    if (result.code === 1) {
      return result.data.user_info
    } else {
      throw new Error(i18n.t('auth.errors.getUserInfoFailed', { message: result.msg }))
    }
  } catch (error) {
    throw new Error(i18n.t('auth.errors.getUserInfoException', { error: error instanceof Error ? error.message : String(error) }))
  }
}

/**
 * 退出登录
 */
export async function logout(token: string): Promise<void> {
  try {
    const response = await fetch(`${API_BASE_URL}/logout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        token
      }
    })

    const result: LoginResponse = await response.json()
    if (result.code !== 1) {
      throw new Error(i18n.t('auth.errors.logoutFailed', { message: result.msg }))
    }
  } catch (error) {
    throw new Error(i18n.t('auth.errors.logoutException', { error: error instanceof Error ? error.message : String(error) }))
  }
}

/**
 * 获取软件问题反馈页面链接
 */
export async function getFeedbackUrl(): Promise<string> {
  try {
    const response = await fetch(`${API_BASE_URL}/soft_desktop/get_feedback_url`, {
      method: 'POST'
    })
    const result: LoginResponse = await response.json()
    if (result.code === 1) {
      return result.data.url
    } else {
      throw new Error(i18n.t('auth.errors.getFeedbackUrlFailed', { message: result.msg }))
    }
  } catch (error) {
    throw new Error(i18n.t('auth.errors.getFeedbackUrlException', { error: error instanceof Error ? error.message : String(error) }))
  }
}

/**
 * 保存Token到本地存储
 */
export function saveToken(token: string): void {
  localStorage.setItem('auth_token', token)
}

/**
 * 获取本地保存的Token
 */
export function getToken(): string | null {
  return localStorage.getItem('auth_token')
}

/**
 * 清除本地Token
 */
export function clearToken(): void {
  localStorage.removeItem('auth_token')
}
