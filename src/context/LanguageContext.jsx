import { createContext, useContext, useMemo } from 'react'
import { translate } from '../data/copy.js'

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const value = useMemo(
    () => ({
      tx: (key) => translate(key),
    }),
    [],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLang() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLang must be used within LanguageProvider')
  return ctx
}
