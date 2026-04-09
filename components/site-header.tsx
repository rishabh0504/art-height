"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Phone, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useTranslation } from "@/lib/i18n";
import Image from "next/image";

const navigation = [
  { name: "nav.home", href: "/" },
  // { name: "nav.properties", href: "/dubai-properties" },
  { name: "nav.areas", href: "/dubai-areas" },
  { name: "nav.guide", href: "/dubai-real-estate-guide" },
  { name: "nav.about", href: "/about" },
  { name: "nav.contact", href: "/contact" },
];

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isRtl, setIsRtl] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    const handleDirChange = () => {
      setIsRtl(document.documentElement.dir === "rtl");
    };

    window.addEventListener("scroll", handleScroll);

    // Set up a MutationObserver to watch for dir attribute changes
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === "dir") {
          handleDirChange();
        }
      });
    });

    observer.observe(document.documentElement, { attributes: true });

    // Initial check
    handleScroll();
    handleDirChange();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        isScrolled ? "bg-white/95 backdrop-blur-sm shadow-sm" : "bg-white"
      )}
    >
      <div className="container-custom py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-16 w-24  flex items-center justify-center font-bold">
              <Image
                src="/images/image.png?height=16&width=16&text=Dubai+Property+Guide"
                alt="Dubai Real Estate Buyer's Guide - Comprehensive Information for Property Investors"
                priority
                width={200}
                height={100}
              />
            </div>
            <div>
              <div className="font-serif font-bold tracking-wide">
                ART HEIGHTS
              </div>
              <div className="text-xs text-muted-foreground tracking-widest">
                REAL ESTATE
              </div>
            </div>
          </Link>

          <nav className="hidden md:block">
            <ul className={cn("flex gap-6", isRtl && "flex-row-reverse")}>
              {navigation.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="font-medium text-sm tracking-wide hover:text-primary/80 transition-colors"
                  >
                    {t(item.name)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <LanguageSwitcher />

            <Button className="hidden md:flex" size="sm">
              <Phone className="mr-2 h-4 w-4" /> +971 545377757
            </Button>

            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="md:hidden">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent
                side={isRtl ? "left" : "right"}
                className="w-[300px] sm:w-[400px]"
              >
                <div className="flex flex-col h-full">
                  <div className="flex items-center justify-between pb-6 border-b">
                    <Link href="/" className="flex items-center gap-2">
                      <div className="h-16 w-16  flex items-center justify-center font-bold">
                        <Image
                          src="/images/image.png?height=16&width=16&text=Dubai+Property+Guide"
                          alt="Dubai Real Estate Buyer's Guide - Comprehensive Information for Property Investors"
                          priority
                          width={200}
                          height={100}
                        />
                      </div>
                      <div>
                        <div className="font-serif font-bold text-sm">
                          ART HEIGHTS
                        </div>
                        <div className="text-[10px] text-muted-foreground">
                          REAL ESTATE
                        </div>
                      </div>
                    </Link>
                    <SheetTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <X className="h-5 w-5" />
                        <span className="sr-only">Close menu</span>
                      </Button>
                    </SheetTrigger>
                  </div>

                  <nav className="flex-1 py-8">
                    <ul className="space-y-6">
                      {navigation.map((item) => (
                        <li key={item.name}>
                          <Link
                            href={item.href}
                            className="font-medium tracking-wide hover:text-primary/80 transition-colors"
                          >
                            {t(item.name)}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </nav>

                  <div className="border-t pt-6">
                    <Button className="w-full">
                      <Phone className="mr-2 h-4 w-4" /> +971 545377757
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
