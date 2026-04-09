import Image from "next/image"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface AreaCardProps {
  name: string
  description: string
  properties: number
  image: string
  slug?: string
  className?: string
}

export default function AreaCard({ name, description, properties, image, slug, className }: AreaCardProps) {
  const formattedSlug = slug || name.toLowerCase().replace(/\s+/g, "-")

  return (
    <Link
      href={`/dubai-areas/${formattedSlug}`}
      className={cn(
        "group block overflow-hidden rounded-md shadow-md hover:shadow-xl transition-all duration-300",
        className,
      )}
    >
      <div className="relative h-64 overflow-hidden">
        <Image
          src={image || "/placeholder.svg"}
          alt={`${name} Dubai - Luxury Properties and Real Estate`}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/30 transition-opacity duration-300 group-hover:bg-black/50"></div>
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <h3 className="text-xl font-serif font-medium">{name}</h3>
          <Badge variant="outline" className="mt-2 border-white/50 text-white">
            {properties} Properties
          </Badge>
          <div className="mt-4 h-0.5 w-0 bg-[#D4AF37] transition-all duration-300 group-hover:w-full"></div>
        </div>
      </div>
      <div className="p-4 bg-white">
        <p className="text-muted-foreground text-sm line-clamp-2">{description}</p>
      </div>
    </Link>
  )
}

