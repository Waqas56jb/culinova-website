import { createContext, useContext, useEffect, useState } from 'react'
import { content } from '../data/content'

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('culinova-lang') || 'en')

  useEffect(() => {
    const dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.lang = lang
    document.documentElement.dir = dir
    localStorage.setItem('culinova-lang', lang)
  }, [lang])

  const t = content[lang]
  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'ar' : 'en'))
  const isRtl = lang === 'ar'

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t, isRtl }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
