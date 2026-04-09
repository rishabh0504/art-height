"use client"

import Image from "next/image"
import Link from "next/link"
import { Bed, Bath, Square, MapPin, Heart } from "lucide-react"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useTranslation } from "@/lib/i18n"

interface Property {
  id: number | string
  title: string
  price: string
  location: string
  beds: number
  baths: number
  sqft: number
  image: string
  featured?: boolean
  type?: string
  slug?: string
}

interface PropertyCardProps {
  property: Property
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const { t } = useTranslation()

  // Use the property ID for navigation if slug is not available
  const propertyUrl = `/property/${property.id}`

  return (
    <Card className="group overflow-hidden transition-all hover:shadow-lg h-full flex flex-col">
      <Link href={propertyUrl} className="flex-1 flex flex-col">
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          <Image
            src={property.image || "/placeholder.svg"}
            alt={`${property.title} - ${property.location} - Luxury Dubai Real Estate`}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />

          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 top-4 z-10 rounded-full bg-black/30 text-white hover:bg-black/50 hover:text-white"
            aria-label="Add to favorites"
            onClick={(e) => {
              e.preventDefault() // Prevent navigation when clicking the heart
              // Add favorite functionality here
            }}
          >
            <Heart className="h-5 w-5" />
          </Button>

          {property.type && (
            <Badge variant="secondary" className="absolute left-4 top-4 bg-black text-white hover:bg-black/90">
              {property.type}
            </Badge>
          )}

          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-white">
            <div className="text-lg font-bold">{property.price}</div>
          </div>
        </div>

        <CardContent className="p-6 flex-1">
          <h3 className="mb-1 text-xl font-serif font-bold line-clamp-2">{property.title}</h3>
          <div className="mb-4 flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>{property.location}</span>
          </div>
        </CardContent>
      </Link>

      <CardFooter className="flex justify-between border-t border-border p-6 pt-4">
        <div className="flex items-center gap-1 text-sm">
          <Bed className="h-4 w-4 text-muted-foreground" />
          <span>
            {property.beds} {property.beds === 1 ? t("property.bedrooms").slice(0, -1) : t("property.bedrooms")}
          </span>
        </div>
        <div className="flex items-center gap-1 text-sm">
          <Bath className="h-4 w-4 text-muted-foreground" />
          <span>
            {property.baths} {property.baths === 1 ? t("property.bathrooms").slice(0, -1) : t("property.bathrooms")}
          </span>
        </div>
        <div className="flex items-center gap-1 text-sm">
          <Square className="h-4 w-4 text-muted-foreground" />
          <span>{property.sqft.toLocaleString()} sqft</span>
        </div>
      </CardFooter>
    </Card>
  )
}

