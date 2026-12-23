import { useEffect, useState } from 'react'

function useTheme() {
  const [isDark, setIsDark] = useState(() => {
    const savedTheme = localStorage.getItem('theme')

    if (savedTheme === 'dark') return true
    if (savedTheme === 'light') return false

    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  function toggleTheme() {
    setIsDark((currentTheme) => !currentTheme)
  }

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    localStorage.setItem('theme', isDark ? 'dark' : 'light')
  }, [isDark])

  return { isDark, toggleTheme }
}

export default useTheme