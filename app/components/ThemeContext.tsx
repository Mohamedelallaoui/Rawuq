'use client'
import { createContext, useContext } from 'react'

const ThemeContext = createContext({ dark: false, toggle: () => {} })

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // Fartana-style crisp light canvas across the site, with dark showcase tiles.
  const dark = false
  const toggle = () => {}

  return (
    <ThemeContext.Provider value={{ dark, toggle }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)