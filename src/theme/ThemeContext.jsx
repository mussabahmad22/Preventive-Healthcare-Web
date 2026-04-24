import { useMemo } from 'react'
import { getCssVariables } from '@/theme/styles'
import { ThemeContext } from '@/theme/theme-context'

export const ThemeProvider = ({ children, mode = 'light' }) => {
  const cssVariables = useMemo(() => getCssVariables(mode), [mode])

  return (
    <ThemeContext.Provider value={{ mode }}>
      <div style={cssVariables}>{children}</div>
    </ThemeContext.Provider>
  )
}
