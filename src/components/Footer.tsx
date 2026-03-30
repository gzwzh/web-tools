import { useResponsive } from '../hooks/useResponsive'
import { ResponsiveText } from './ResponsiveLayout'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function Footer() {
  const { t } = useTranslation()
  const { isMobile: _isMobile } = useResponsive()

  const categories = [
    { name: t('common.websiteDetection'), path: '/?category=detection' },
    { name: t('common.seoTools'), path: '/?category=seo' },
    { name: t('common.devTools'), path: '/?category=dev' },
    { name: t('common.encodingConversion'), path: '/?category=encode' },
  ]

  return (
    <footer className="bg-white border-t border-gray-200 py-8 mt-12 safe-area-bottom">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 主要内容 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          {/* 品牌信息 */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img 
                src="/站长工具.png" 
                alt={t('common.appName')} 
                className="w-8 h-8 rounded-lg"
                onError={(e) => {
                  // 如果图片加载失败，使用备用图标
                  (e.target as HTMLImageElement).style.display = 'none'
                }}
              />
              <div className="flex items-center gap-2">
                <ResponsiveText size={{ mobile: 'lg', tablet: 'xl' }} weight="bold" color="text-gray-900">
                  {t('common.appName')}
                </ResponsiveText>
                <div className="w-px h-6 bg-gray-300"></div>
                <ResponsiveText size={{ mobile: 'sm', tablet: 'sm' }} weight="normal" color="text-gray-500">
                  {t('common.brandName')}
                </ResponsiveText>
              </div>
            </div>
            <ResponsiveText size={{ mobile: 'sm', tablet: 'base' }} color="text-gray-600" className="mb-4">
              {t('footer.description')}
            </ResponsiveText>
          </div>

          {/* 工具分类 */}
          <div>
            <ResponsiveText size={{ mobile: 'base', tablet: 'lg' }} weight="semibold" color="text-gray-900" className="mb-4">
              {t('footer.toolCategories')}
            </ResponsiveText>
            <div className="space-y-2">
              {categories.map((category) => (
                <Link
                  key={category.name}
                  to={category.path}
                  className="block text-sm text-gray-600 hover:text-indigo-600 transition-colors"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* 底部信息 */}
        <div className="border-t border-gray-200 pt-8">
          <div className="flex flex-col items-center justify-center gap-4">
            <div className="flex items-center gap-2">
              <img 
                src="/鲲穹.ico" 
                alt={t('footer.brandAlt')}
                className="w-5 h-5 sm:w-6 sm:h-6"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none'
                }}
              />
              <ResponsiveText size={{ mobile: 'base', tablet: 'base' }} weight="semibold" color="text-gray-700">
                {t('footer.brandAI')} <span className="text-gray-400 text-sm ml-1">v{__APP_VERSION__}</span>
              </ResponsiveText>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
