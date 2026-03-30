import { ChevronDown, Languages } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { languageOptions } from '../i18n/languages'

interface LanguageSwitcherProps {
  mobile?: boolean
}

export default function LanguageSwitcher({ mobile = false }: LanguageSwitcherProps) {
  const { i18n, t } = useTranslation()

  const currentLanguage = languageOptions.some((option) => option.code === i18n.resolvedLanguage)
    ? i18n.resolvedLanguage
    : 'zh_CN'

  return (
    <label
      className={`relative flex items-center gap-2 rounded-lg border border-indigo-200 bg-white text-gray-700 shadow-sm ${
        mobile ? 'w-full px-3 py-3' : 'w-[148px] px-3 py-2'
      }`}
      title={t('browserInfo.language')}
    >
      <Languages className="w-4 h-4 text-indigo-500 shrink-0" />
      <span className="text-sm font-medium shrink-0">
        {t('browserInfo.language')}
      </span>
      <select
        value={currentLanguage}
        onChange={(event) => void i18n.changeLanguage(event.target.value)}
        className={`appearance-none bg-transparent text-sm outline-none min-w-0 flex-1 cursor-pointer pr-5 ${
          mobile ? 'text-right' : ''
        }`}
        aria-label={t('browserInfo.language')}
      >
        {languageOptions.map((option) => (
          <option key={option.code} value={option.code}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown className="w-4 h-4 text-gray-400 shrink-0 pointer-events-none absolute right-3" />
    </label>
  )
}
