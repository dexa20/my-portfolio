
import { useState, useEffect } from 'react'
import type { ReactNode } from 'react'

import { ThemeContext } from './theme'
import type { Theme } from './theme'

function getInitialTheme(): Theme {
  try {
    const savedTheme =
      localStorage.getItem('portfolio-theme')

    if (
      savedTheme === 'light' ||
      savedTheme === 'dark'
    ) {
      return savedTheme
    }
  } catch {
    // Storage may be unavailable.
  }

  return window.matchMedia(
    '(prefers-color-scheme: dark)'
  ).matches
    ? 'dark'
    : 'light'
}

export default function ThemeProvider({
  children,
}: {
  children: ReactNode
}) {
  const [theme, setTheme] =
    useState<Theme>(getInitialTheme)

  useEffect(() => {

    document.documentElement.dataset.theme = theme

    try {
      localStorage.setItem('portfolio-theme', theme)
    } catch {
      // Continue without saving the preference.
    }

    const themeColour = document.querySelector(
      'meta[name="theme-color"]'
    )

    themeColour?.setAttribute(
      'content',
      theme === 'dark' ? '#09090b' : '#fafafa'
    )

  }, [theme])

  const toggleTheme = () => {
    setTheme((previous) =>
      previous === 'dark' ? 'light' : 'dark'
    )
  }

  return (
    <ThemeContext.Provider
      value={{ theme, toggleTheme }}
    >
      {children}
    </ThemeContext.Provider>
  )
}
