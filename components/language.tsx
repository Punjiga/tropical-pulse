"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { Globe2 } from "lucide-react"
import { english, type Phrase } from "@/lib/translations"

type Language = "es" | "en"
const storageKey = "tropical-pulse-language"

const LanguageContext = createContext<{
  language: Language
  toggle: () => void
  t: (phrase: Phrase) => string
} | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("es")

  // Use the server's Spanish default until hydration, even if storage is unavailable.
  useEffect(() => {
    try {
      if (localStorage.getItem(storageKey) === "en") setLanguage("en")
    } catch {
      // Private browsing may disable storage.
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  function toggle() {
    const next = language === "es" ? "en" : "es"
    setLanguage(next)
    try {
      localStorage.setItem(storageKey, next)
    } catch {
      // Switching languages still works for the current visit.
    }
  }

  function t(phrase: Phrase) {
    return language === "en" ? english[phrase] : phrase
  }

  const title = language === "en"
    ? "TROPICAL PULSE | Fresh, Natural Smoothies in Costa Rica"
    : "TROPICAL PULSE | Los Smoothies más Frescos y Naturales de Costa Rica"
  const description = language === "en"
    ? "Discover Tropical Pulse in Costa Rica. Browse fresh fruit smoothies, build a custom drink and try the interactive cart."
    : "Descubrí Tropical Pulse en Costa Rica. Explorá el menú de smoothies de fruta fresca, personalizá tu bebida y probá el carrito interactivo."

  return (
    <LanguageContext.Provider value={{ language, toggle, t }}>
      <title>{title}</title>
      <meta name="description" content={description} />
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const value = useContext(LanguageContext)
  if (!value) throw new Error("useLanguage requires LanguageProvider")
  return value
}

export function LanguageSwitch() {
  const { language, toggle } = useLanguage()
  const toEnglish = language === "es"
  const label = toEnglish ? "Switch to English" : "Cambiar a español"

  return (
    <button
      type="button"
      onClick={toggle}
      lang={toEnglish ? "en" : "es"}
      aria-label={label}
      title={label}
      className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1 rounded-full border border-foreground/15 bg-background/85 px-2.5 text-sm font-bold text-foreground transition-colors hover:bg-primary/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
    >
      <Globe2 className="h-4 w-4" aria-hidden="true" />
      {toEnglish ? "EN" : "ES"}
    </button>
  )
}

// Toast content may remain mounted while the visitor changes language.
export function Translated({ phrase }: { phrase: Phrase }) {
  const { t } = useLanguage()
  return <>{t(phrase)}</>
}
