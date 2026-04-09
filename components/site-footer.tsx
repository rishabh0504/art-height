"use client";

import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SocialLinks } from "@/components/social-links";
import Image from "next/image";

export function SiteFooter() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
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
                <div className="font-serif font-bold tracking-wide">
                  ART HEIGHTS
                </div>
                <div className="text-xs text-gray-400 tracking-widest">
                  REAL ESTATE
                </div>
              </div>
            </div>
            <p className="text-gray-400 mb-6">
              Your trusted partner in Dubai's luxury real estate market,
              providing exceptional service and expert guidance since 2024.
            </p>
            <div className="space-y-4">
              <SocialLinks variant="circle" color="white" />

              <div className="space-y-2">
                <p className="text-sm text-gray-400">
                  Subscribe to our newsletter
                </p>
                <form
                  onSubmit={(e) => e.preventDefault()}
                  className="flex gap-2"
                >
                  <Input
                    type="email"
                    placeholder="Your email"
                    className="bg-white/10 border-white/20 text-white placeholder:text-gray-500"
                  />
                  <Button type="submit">Subscribe</Button>
                </form>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-serif font-bold text-lg mb-6">Dubai Areas</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/dubai-areas/palm-jumeirah"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Palm Jumeirah
                </Link>
              </li>
              <li>
                <Link
                  href="/dubai-areas/dubai-marina"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Dubai Marina
                </Link>
              </li>
              <li>
                <Link
                  href="/dubai-areas/downtown-dubai"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Downtown Dubai
                </Link>
              </li>
              <li>
                <Link
                  href="/dubai-areas/emirates-hills"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Emirates Hills
                </Link>
              </li>
              <li>
                <Link
                  href="/dubai-areas/jumeirah"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Jumeirah
                </Link>
              </li>
              <li>
                <Link
                  href="/dubai-areas/dubai-hills-estate"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Dubai Hills Estate
                </Link>
              </li>
              <li>
                <Link
                  href="/dubai-areas/all"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  All Dubai Areas
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif font-bold text-lg mb-6">
              Property Types
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/dubai-properties/villas"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Luxury Villas
                </Link>
              </li>
              <li>
                <Link
                  href="/dubai-properties/apartments"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Premium Apartments
                </Link>
              </li>
              <li>
                <Link
                  href="/dubai-properties/penthouses"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Exclusive Penthouses
                </Link>
              </li>
              <li>
                <Link
                  href="/dubai-properties/townhouses"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Townhouses
                </Link>
              </li>
              <li>
                <Link
                  href="/dubai-properties/off-plan"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Off-Plan Properties
                </Link>
              </li>
              <li>
                <Link
                  href="/dubai-properties/waterfront"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Waterfront Properties
                </Link>
              </li>
              <li>
                <Link
                  href="/dubai-properties/all"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  All Property Types
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif font-bold text-lg mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 mr-3 text-gray-400 flex-shrink-0" />
                <span className="text-gray-400">
                  Al Ameri Building - Barsha Heights - Dubai, UAE
                </span>
              </li>
              <li className="flex items-start">
                <Phone className="h-5 w-5 mr-3 text-gray-400 flex-shrink-0" />
                <span className="text-gray-400">(04) 834 0786</span>
              </li>
              <li className="flex items-start">
                <Mail className="h-5 w-5 mr-3 text-gray-400 flex-shrink-0" />
                <span className="text-gray-400">info@art-heights.com</span>
              </li>
              <li className="flex items-start">
                <Clock className="h-5 w-5 mr-3 text-gray-400 flex-shrink-0" />
                <span className="text-gray-400">
                  Mon-Sat: 9:00 AM - 8:00 PM
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="text-gray-500 text-sm">
              <p>
                &copy; {new Date().getFullYear()} Art Heights Real Estate. All
                rights reserved.
              </p>
              <p>Dubai Land Department Approved</p>
            </div>
            <div className="flex flex-wrap gap-4 md:justify-end text-sm">
              <Link
                href="/privacy-policy"
                className="text-gray-500 hover:text-white transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-conditions"
                className="text-gray-500 hover:text-white transition-colors"
              >
                Terms & Conditions
              </Link>
              <Link
                href="/sitemap"
                className="text-gray-500 hover:text-white transition-colors"
              >
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
