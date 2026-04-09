"use client"

import { useEffect, useState } from "react"

// Define the supported languages
export const languages = [
  { code: "en", name: "English", dir: "ltr" },
  { code: "ar", name: "العربية", dir: "rtl" },
]

// Define the translations
export const translations = {
  en: {
    // Common
    "site.name": "Art Heights Real Estate",
    "site.tagline": "Dubai's Premier Luxury Real Estate Brokerage",

    // Navigation
    "nav.home": "Home",
    "nav.properties": "Dubai Properties",
    "nav.areas": "Dubai Areas",
    "nav.guide": "Real Estate Guide",
    "nav.about": "About Us",
    "nav.contact": "Contact",

    // Property related
    "property.search": "Find Your Dream Dubai Property",
    "property.location": "Location in Dubai",
    "property.type": "Property Type",
    "property.budget": "Budget (AED)",
    "property.bedrooms": "Bedrooms",
    "property.bathrooms": "Bathrooms",
    "property.area": "Area (sq.ft)",
    "property.amenities": "Amenities",
    "property.search.button": "Search Properties",
    "property.view.all": "View All Properties",
    "property.similar": "Similar Properties",
    "property.not.found": "Property Not Found",

    // Contact
    "contact.us": "Contact Us",
    "contact.form.name": "Full Name",
    "contact.form.email": "Email Address",
    "contact.form.phone": "Phone Number",
    "contact.form.message": "Message",
    "contact.form.submit": "Send Message",
    "contact.office": "Our Office",
    "contact.phone": "Phone",
    "contact.email": "Email",
    "contact.hours": "Working Hours",

    // CTA
    "cta.cant.find": "Can't Find What You're Looking For?",
    "cta.contact.experts": "Contact Our Property Experts",
    "cta.schedule.viewing": "Schedule a Viewing",
  },
  ar: {
    // Common
    "site.name": "آرت هايتس للعقارات",
    "site.tagline": "وكالة العقارات الفاخرة الرائدة في دبي",

    // Navigation
    "nav.home": "الرئيسية",
    "nav.properties": "عقارات دبي",
    "nav.areas": "مناطق دبي",
    "nav.guide": "دليل العقارات",
    "nav.about": "من نحن",
    "nav.contact": "اتصل بنا",

    // Property related
    "property.search": "ابحث عن عقارك المثالي في دبي",
    "property.location": "الموقع في دبي",
    "property.type": "نوع العقار",
    "property.budget": "الميزانية (درهم)",
    "property.bedrooms": "غرف النوم",
    "property.bathrooms": "الحمامات",
    "property.area": "المساحة (قدم مربع)",
    "property.amenities": "المرافق",
    "property.search.button": "بحث العقارات",
    "property.view.all": "عرض جميع العقارات",
    "property.similar": "عقارات مشابهة",
    "property.not.found": "العقار غير موجود",

    // Contact
    "contact.us": "اتصل بنا",
    "contact.form.name": "الاسم الكامل",
    "contact.form.email": "البريد الإلكتروني",
    "contact.form.phone": "رقم الهاتف",
    "contact.form.message": "الرسالة",
    "contact.form.submit": "إرسال الرسالة",
    "contact.office": "مكتبنا",
    "contact.phone": "الهاتف",
    "contact.email": "البريد الإلكتروني",
    "contact.hours": "ساعات العمل",

    // CTA
    "cta.cant.find": "لم تجد ما تبحث عنه؟",
    "cta.contact.experts": "تواصل مع خبراء العقارات لدينا",
    "cta.schedule.viewing": "جدولة معاينة",
  },
}

// Create a hook to use the translations
export function useTranslation() {
  const [currentLang, setCurrentLang] = useState("en")

  useEffect(() => {
    // Get the language from localStorage or use browser language
    const savedLang = localStorage.getItem("language") || navigator.language.split("-")[0]
    // Check if the language is supported, otherwise default to English
    const lang = languages.some((l) => l.code === savedLang) ? savedLang : "en"
    setCurrentLang(lang)

    // Set the document direction
    const langObj = languages.find((l) => l.code === lang)
    if (langObj) {
      document.documentElement.lang = lang
      document.documentElement.dir = langObj.dir
    }
  }, [])

  const t = (key: string): string => {
    const langData = translations[currentLang as keyof typeof translations]
    return langData[key as keyof typeof langData] || key
  }

  const changeLanguage = (lang: string) => {
    if (languages.some((l) => l.code === lang)) {
      localStorage.setItem("language", lang)
      setCurrentLang(lang)

      // Set the document direction
      const langObj = languages.find((l) => l.code === lang)
      if (langObj) {
        document.documentElement.lang = lang
        document.documentElement.dir = langObj.dir
      }
    }
  }

  return { t, currentLang, changeLanguage }
}

