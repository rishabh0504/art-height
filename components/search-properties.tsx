"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Search, MapPin, Building } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cn } from "@/lib/utils"

interface SearchPropertiesProps {
  className?: string
  variant?: "default" | "hero"
}

export default function SearchProperties({ className, variant = "default" }: SearchPropertiesProps) {
  const router = useRouter()
  const [location, setLocation] = useState("")
  const [propertyType, setPropertyType] = useState("")
  const [budget, setBudget] = useState("")

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()

    const params = new URLSearchParams()
    if (location) params.append("location", location)
    if (propertyType) params.append("type", propertyType)
    if (budget) params.append("budget", budget)

    router.push(`/properties?${params.toString()}`)
  }

  return (
    <div className={cn("bg-white p-6 rounded-md shadow-md", variant === "hero" && "relative z-10 -mt-24", className)}>
      <h2 className="text-xl md:text-2xl font-serif font-medium mb-6 text-center">Find Your Dream Dubai Property</h2>

      <form onSubmit={handleSearch}>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Location in Dubai</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Select onValueChange={setLocation}>
                <SelectTrigger className="w-full pl-10 h-11">
                  <SelectValue placeholder="All Dubai Areas" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Dubai Areas</SelectItem>
                  <SelectItem value="palm-jumeirah">Palm Jumeirah</SelectItem>
                  <SelectItem value="dubai-marina">Dubai Marina</SelectItem>
                  <SelectItem value="downtown-dubai">Downtown Dubai</SelectItem>
                  <SelectItem value="emirates-hills">Emirates Hills</SelectItem>
                  <SelectItem value="jumeirah-beach-residence">Jumeirah Beach Residence</SelectItem>
                  <SelectItem value="business-bay">Business Bay</SelectItem>
                  <SelectItem value="jumeirah-golf-estates">Jumeirah Golf Estates</SelectItem>
                  <SelectItem value="dubai-hills-estate">Dubai Hills Estate</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Property Type</label>
            <div className="relative">
              <Building className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Select onValueChange={setPropertyType}>
                <SelectTrigger className="w-full pl-10 h-11">
                  <SelectValue placeholder="All Properties" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Properties</SelectItem>
                  <SelectItem value="apartment">Apartment</SelectItem>
                  <SelectItem value="villa">Villa</SelectItem>
                  <SelectItem value="penthouse">Penthouse</SelectItem>
                  <SelectItem value="townhouse">Townhouse</SelectItem>
                  <SelectItem value="duplex">Duplex</SelectItem>
                  <SelectItem value="off-plan">Off-Plan</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Budget (AED)</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">₹</span>
              <Select onValueChange={setBudget}>
                <SelectTrigger className="w-full pl-10 h-11">
                  <SelectValue placeholder="Any Budget" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Any Budget</SelectItem>
                  <SelectItem value="up-to-5m">Up to 5 Million</SelectItem>
                  <SelectItem value="5m-10m">5 - 10 Million</SelectItem>
                  <SelectItem value="10m-20m">10 - 20 Million</SelectItem>
                  <SelectItem value="20m-50m">20 - 50 Million</SelectItem>
                  <SelectItem value="50m-plus">50+ Million</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-end">
            <Button type="submit" className="w-full h-11 bg-black hover:bg-black/90 text-white">
              <Search className="mr-2 h-4 w-4" /> Search Properties
            </Button>
          </div>
        </div>
      </form>

      <div className="mt-6 flex flex-wrap gap-3 justify-center">
        <span className="text-sm text-muted-foreground">Popular searches:</span>
        <Button variant="link" asChild className="text-sm p-0 h-auto text-black hover:text-black/70">
          <a href="/properties?type=villa&location=palm-jumeirah">Palm Jumeirah Villas</a>
        </Button>
        <Button variant="link" asChild className="text-sm p-0 h-auto text-black hover:text-black/70">
          <a href="/properties?type=apartment&location=dubai-marina">Dubai Marina Apartments</a>
        </Button>
        <Button variant="link" asChild className="text-sm p-0 h-auto text-black hover:text-black/70">
          <a href="/properties?type=penthouse&location=downtown-dubai">Downtown Penthouses</a>
        </Button>
        <Button variant="link" asChild className="text-sm p-0 h-auto text-black hover:text-black/70">
          <a href="/properties?type=villa&location=emirates-hills">Emirates Hills Villas</a>
        </Button>
      </div>
    </div>
  )
}

