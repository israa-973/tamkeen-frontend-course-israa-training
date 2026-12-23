import { useEffect, useState } from 'react'

function useLanguages() {
  const [language, setLanguage] = useState(() => {
    const savedLanguage = localStorage.getItem('language')
    return savedLanguage === 'en' ? 'en' : 'ar'
  })

  const isArabic = language === 'ar'

  function toggleLanguage() {
    setLanguage((currentLanguage) =>
      currentLanguage === 'ar' ? 'en' : 'ar'
    )
  }

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr'
    localStorage.setItem('language', language)
  }, [language, isArabic])

  return { language, isArabic, toggleLanguage }
}

export default useLanguages