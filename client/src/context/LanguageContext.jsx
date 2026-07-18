import { createContext, useContext, useEffect, useState } from 'react'
import { content } from '../data/content'

const LanguageContext = createContext(null)

function readStoredLang() {
  try {
    const stored = localStorage.getItem('culinova-lang')
    if (stored === 'ar' || stored === 'en') return stored
  } catch {
    /* private mode / blocked storage */
  }
  return 'en'
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(readStoredLang)

  useEffect(() => {
    const dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.lang = lang
    document.documentElement.dir = dir
    try {
      localStorage.setItem('culinova-lang', lang)
    } catch {
      /* ignore */
    }
  }, [lang])

  const t = content[lang] || content.en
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
