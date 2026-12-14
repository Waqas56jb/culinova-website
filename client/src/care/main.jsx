import { StrictMode, Suspense, lazy, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './care.css'
import CareLanding from './CareLanding'
import { captureAttribution } from './api'
import { copy } from './i18n'

const CareAdmin = lazy(() => import('./CareAdmin'))

const TITLES = {
  en: 'CULINOVA CARE | Kitchen & Laundry Equipment Services – Free Inspection in Riyadh',
  ar: 'كولينوفا كير | خدمات معدات المطابخ والمغاسل التجارية – زيارة تقييم مجانية في الرياض',
}

// ?lang=en|ar  >  saved choice (shared with the main site)  >  Arabic
function initialLang() {
  const param = new URLSearchParams(window.location.search).get('lang')
  if (param === 'ar' || param === 'en') return param
  try {
    const stored = localStorage.getItem('culinova-lang')
    if (stored === 'ar' || stored === 'en') return stored
  } catch {
    /* ignore */
  }
  return 'ar'
}

function CareApp() {
  const [lang, setLang] = useState(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.title = TITLES[lang]
    try {
      localStorage.setItem('culinova-lang', lang)
    } catch {
      /* ignore */
    }
  }, [lang])

  return (
    <CareLanding t={copy[lang]} lang={lang} onToggleLang={() => setLang((l) => (l === 'ar' ? 'en' : 'ar'))} />
  )
}

const isAdmin = /^\/care\/admin\/?$/.test(window.location.pathname)
if (!isAdmin) captureAttribution()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {isAdmin ? (
      <Suspense fallback={null}>
        <CareAdmin />
      </Suspense>
    ) : (
      <CareApp />
    )}
  </StrictMode>,
)
