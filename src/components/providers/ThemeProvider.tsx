import { createContext, useContext, useEffect, useState } from 'react'

type Theme = 'light' | 'dark'

interface ThemeContextType {
  theme: Theme
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    // Check localStorage for saved theme, default to 'light'
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('sekkala-theme') as Theme | null
      const initialTheme = savedTheme || 'light'

      // Apply theme immediately to prevent flash
      if (initialTheme === 'dark') {
        document.documentElement.classList.add('dark')
      }

      return initialTheme
    }
    return 'light'
  })

  useEffect(() => {
    const root = document.documentElement

    // Remove dark class for light mode, add it for dark mode
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }

    // Persist to localStorage
    localStorage.setItem('sekkala-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'))
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
