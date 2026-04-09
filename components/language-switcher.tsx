"use client"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Globe, Check } from "lucide-react"
import { useRouter } from "next/navigation"
import { usePathname } from "next/navigation"
import { languages, useTranslation } from "@/lib/i18n"

export function LanguageSwitcher() {
  const router = useRouter()
  const pathname = usePathname()
  const { currentLang, changeLanguage } = useTranslation()

  const switchLanguage = (langCode: string) => {
    changeLanguage(langCode)

    // In a real app, you would redirect to the localized version of the current page
    // For now, we'll just simulate the language change
    document.documentElement.lang = langCode
    document.documentElement.dir = langCode === "ar" ? "rtl" : "ltr"

    // This would be the actual implementation in a Next.js app with i18n routing
    // const newPath = pathname.replace(/^\/[a-z]{2}/, `/${langCode}`)
    // router.push(newPath)
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="h-8 w-8 px-0">
          <Globe className="h-4 w-4" />
          <span className="sr-only">Switch language</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {languages.map((lang) => (
          <DropdownMenuItem key={lang.code} onClick={() => switchLanguage(lang.code)}>
            <span className={currentLang === lang.code ? "font-bold" : ""}>{lang.name}</span>
            {currentLang === lang.code && <Check className="ml-auto h-4 w-4" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

