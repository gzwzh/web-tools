import { Routes, Route, useLocation, useSearchParams } from 'react-router-dom'
import { lazy, Suspense, useLayoutEffect, useEffect } from 'react'
import Layout from './components/Layout'
import Home from './pages/Home'
import LoadingSpinner from './components/LoadingSpinner'
import { saveToken } from './utils/auth'

// Lazy load tool components
const CsrGenerator = lazy(() => import('./pages/tools/CsrGenerator'))
const WhoisLookup = lazy(() => import('./pages/tools/WhoisLookup'))
const DnsLookup = lazy(() => import('./pages/tools/DnsLookup'))
const HttpStatus = lazy(() => import('./pages/tools/HttpStatus'))
const GzipCheck = lazy(() => import('./pages/tools/GzipCheck'))
const SslCheck = lazy(() => import('./pages/tools/SslCheck'))
const BrowserInfo = lazy(() => import('./pages/tools/BrowserInfo'))
const UserAgentParser = lazy(() => import('./pages/tools/UserAgentParser'))
const WebSocketTest = lazy(() => import('./pages/tools/WebSocketTest'))
const ViewSource = lazy(() => import('./pages/tools/ViewSource'))
const Base64Tool = lazy(() => import('./pages/tools/Base64Tool'))
const UrlEncode = lazy(() => import('./pages/tools/UrlEncode'))
const HtmlEntity = lazy(() => import('./pages/tools/HtmlEntity'))
const MetaGenerator = lazy(() => import('./pages/tools/MetaGenerator'))
const RobotsGenerator = lazy(() => import('./pages/tools/RobotsGenerator'))
const EmailEncrypt = lazy(() => import('./pages/tools/EmailEncrypt'))
const CssGlassmorphism = lazy(() => import('./pages/tools/CssGlassmorphism'))
const CssBoxShadow = lazy(() => import('./pages/tools/CssBoxShadow'))
const CssBorderRadius = lazy(() => import('./pages/tools/CssBorderRadius'))
const PxToRem = lazy(() => import('./pages/tools/PxToRem'))
const HtmlPreview = lazy(() => import('./pages/tools/HtmlPreview'))
const JsDebug = lazy(() => import('./pages/tools/JsDebug'))
const CssTextShadow = lazy(() => import('./pages/tools/CssTextShadow'))
const CssNeumorphism = lazy(() => import('./pages/tools/CssNeumorphism'))
const HttpCodes = lazy(() => import('./pages/tools/HttpCodes'))
const ShieldBadge = lazy(() => import('./pages/tools/ShieldBadge'))
const FaviconGenerator = lazy(() => import('./pages/tools/FaviconGenerator'))
const JsMinify = lazy(() => import('./pages/tools/JsMinify'))
const CssMinify = lazy(() => import('./pages/tools/CssMinify'))
const PageRefresh = lazy(() => import('./pages/tools/PageRefresh'))
const PhpReference = lazy(() => import('./pages/tools/PhpReference'))
const MetaCheck = lazy(() => import('./pages/tools/MetaCheck'))
const DesktopShortcut = lazy(() => import('./pages/tools/DesktopShortcut'))
const DnsLookupEnhanced = lazy(() => import('./pages/tools/DnsLookupEnhanced'))
const WorkerDemo = lazy(() => import('./pages/tools/WorkerDemo'))
const FormValidationDemo = lazy(() => import('./pages/tools/FormValidationDemo'))

// 页面切换时滚动到顶部的组件
function ScrollToTop() {
  const { pathname } = useLocation()
  
  // 使用 useLayoutEffect 在绘制前同步执行，避免闪烁
  useLayoutEffect(() => {
    // 禁用浏览器的滚动恢复功能
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual'
    }
    window.scrollTo(0, 0)
  }, [pathname])
  
  return null
}

function App() {
  const [searchParams] = useSearchParams()

  // 处理登录回调
  useEffect(() => {
    const token = searchParams.get('token')
    if (token) {
      // 保存 token
      saveToken(token)
      // 清除 URL 中的 token 参数
      window.history.replaceState({}, document.title, window.location.pathname)
      // 刷新页面以更新登录状态
      window.location.reload()
    }
  }, [searchParams])

  return (
    <Suspense fallback={<LoadingSpinner />}>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="/tools/csr" element={<CsrGenerator />} />
          <Route path="/tools/whois" element={<WhoisLookup />} />
          <Route path="/tools/dns" element={<DnsLookup />} />
          <Route path="/tools/http-status" element={<HttpStatus />} />
          <Route path="/tools/gzip" element={<GzipCheck />} />
          <Route path="/tools/ssl" element={<SslCheck />} />
          <Route path="/tools/browser-info" element={<BrowserInfo />} />
          <Route path="/tools/useragent" element={<UserAgentParser />} />
          <Route path="/tools/websocket" element={<WebSocketTest />} />
          <Route path="/tools/view-source" element={<ViewSource />} />
          <Route path="/tools/base64" element={<Base64Tool />} />
          <Route path="/tools/url-encode" element={<UrlEncode />} />
          <Route path="/tools/html-entity" element={<HtmlEntity />} />
          <Route path="/tools/meta-generator" element={<MetaGenerator />} />
          <Route path="/tools/robots" element={<RobotsGenerator />} />
          <Route path="/tools/email-encrypt" element={<EmailEncrypt />} />
          <Route path="/tools/css-glassmorphism" element={<CssGlassmorphism />} />
          <Route path="/tools/css-box-shadow" element={<CssBoxShadow />} />
          <Route path="/tools/css-border-radius" element={<CssBorderRadius />} />
          <Route path="/tools/px-to-rem" element={<PxToRem />} />
          <Route path="/tools/html-preview" element={<HtmlPreview />} />
          <Route path="/tools/js-debug" element={<JsDebug />} />
          <Route path="/tools/css-text-shadow" element={<CssTextShadow />} />
          <Route path="/tools/css-neumorphism" element={<CssNeumorphism />} />
          <Route path="/tools/http-codes" element={<HttpCodes />} />
          <Route path="/tools/shield-badge" element={<ShieldBadge />} />
          <Route path="/tools/favicon" element={<FaviconGenerator />} />
          <Route path="/tools/js-minify" element={<JsMinify />} />
          <Route path="/tools/css-minify" element={<CssMinify />} />
          <Route path="/tools/page-refresh" element={<PageRefresh />} />
          <Route path="/tools/php-reference" element={<PhpReference />} />
          <Route path="/tools/meta-check" element={<MetaCheck />} />
          <Route path="/tools/desktop-shortcut" element={<DesktopShortcut />} />
          <Route path="/tools/dns-enhanced" element={<DnsLookupEnhanced />} />
          <Route path="/tools/worker-demo" element={<WorkerDemo />} />
          <Route path="/tools/form-validation" element={<FormValidationDemo />} />
        </Route>
      </Routes>
    </Suspense>
  )
}

export default App
