import { createContext, useContext, useState, useEffect, useMemo } from "react"

const ThemeContext = createContext()
const THEME_STORAGE_KEY = "portfolio-theme"

function getSavedTheme() {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY)
    if (saved === "dark") return true
    if (saved === "light") return false
  } catch {
    // Keep the theme usable when browser storage is disabled.
  }
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? true
}

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(getSavedTheme)

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark)
    document.documentElement.classList.toggle("light", !isDark)
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light")
    } catch {
      // The theme still applies for this visit without persistent storage.
    }
  }, [isDark])

  const value = useMemo(() => ({ isDark, setIsDark }), [isDark])

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => useContext(ThemeContext)
