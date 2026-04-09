import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import PropertyCard from "@/components/property-card";
import SearchProperties from "@/components/search-properties";
import { FloatingEnquiryButton } from "@/components/floating-enquiry-button";
import ChatBot from "@/components/chat-bot";

export const metadata: Metadata = {
  title: "Dubai Properties | Luxury Real Estate for Sale | Art Heights",
  description:
    "Browse our exclusive collection of luxury properties for sale in Dubai. Find villas, apartments, and penthouses in Palm Jumeirah, Dubai Marina, Downtown Dubai, and more.",
  keywords:
    "Dubai properties for sale, luxury real estate Dubai, Palm Jumeirah villas, Dubai Marina apartments, Downtown Dubai penthouses, Emirates Hills villas",
};

export default function PropertiesPage() {
  // Sample properties data
  const properties = [
    {
      id: 1,
      title: "Signature Villa on Palm Jumeirah",
      description:
        "Exquisite 6-bedroom signature villa with private beach access, infinity pool, and panoramic sea views. Recently renovated with premium finishes.",
      price: "AED 45,000,000",
      location: "Palm Jumeirah, Dubai",
      type: "Villa",
      beds: 6,
      baths: 7,
      sqft: 12000,
      amenities: [
        "Private Beach",
        "Infinity Pool",
        "Smart Home System",
        "Home Theater",
        "Private Garden",
      ],
      image: "/placeholder.svg?height=600&width=800&text=Signature+Villa",
      featured: true,
      slug: "signature-villa-palm-jumeirah",
    },
    {
      id: 2,
      title: "Luxury Penthouse in Dubai Marina",
      description:
        "Stunning full-floor penthouse with 360° views of Dubai Marina and the Arabian Gulf. Features designer interiors and private elevator access.",
      price: "AED 28,500,000",
      location: "Dubai Marina, Dubai",
      type: "Penthouse",
      beds: 4,
      baths: 5,
      sqft: 7500,
      amenities: [
        "Private Terrace",
        "Jacuzzi",
        "Floor-to-ceiling Windows",
        "Maid's Room",
        "4 Parking Spaces",
      ],
      image: "/placeholder.svg?height=600&width=800&text=Luxury+Penthouse",
      featured: true,
      slug: "luxury-penthouse-dubai-marina",
    },
    {
      id: 3,
      title: "Modern Villa in Emirates Hills",
      description:
        "Contemporary 7-bedroom villa overlooking the golf course with custom Italian finishes, indoor-outdoor living spaces, and resort-style pool.",
      price: "AED 52,000,000",
      location: "Emirates Hills, Dubai",
      type: "Villa",
      beds: 7,
      baths: 8,
      sqft: 15000,
      amenities: [
        "Golf Course View",
        "Swimming Pool",
        "Driver's Room",
        "Gym",
        "Entertainment Room",
      ],
      image: "/placeholder.svg?height=600&width=800&text=Modern+Villa",
      featured: true,
      slug: "modern-villa-emirates-hills",
    },
    {
      id: 4,
      title: "Waterfront Apartment in Dubai Creek Harbour",
      description:
        "Luxurious 3-bedroom apartment with unobstructed views of Dubai Creek Tower and the waterfront. Features premium finishes and smart home technology.",
      price: "AED 8,500,000",
      location: "Dubai Creek Harbour, Dubai",
      type: "Apartment",
      beds: 3,
      baths: 3.5,
      sqft: 2200,
      amenities: [
        "Waterfront View",
        "Balcony",
        "Smart Home",
        "Gym Access",
        "Pool Access",
      ],
      image: "/placeholder.svg?height=600&width=800&text=Creek+Apartment",
      slug: "waterfront-apartment-dubai-creek",
    },
    {
      id: 5,
      title: "Burj Khalifa Residence",
      description:
        "Prestigious 4-bedroom apartment in the world's tallest building with breathtaking views of Downtown Dubai and the Dubai Fountain.",
      price: "AED 22,000,000",
      location: "Downtown Dubai, Dubai",
      type: "Apartment",
      beds: 4,
      baths: 5,
      sqft: 3800,
      amenities: [
        "Burj Khalifa Views",
        "Private Elevator",
        "Residents' Lounge",
        "Valet Parking",
        "Concierge",
      ],
      image:
        "/placeholder.svg?height=600&width=800&text=Burj+Khalifa+Residence",
      slug: "burj-khalifa-residence",
    },
    {
      id: 6,
      title: "Beachfront Villa on Pearl Jumeirah",
      description:
        "Stunning 5-bedroom beachfront villa with private pool, landscaped garden, and direct beach access. Offers panoramic sea views and modern design.",
      price: "AED 38,000,000",
      location: "Pearl Jumeirah, Dubai",
      type: "Villa",
      beds: 5,
      baths: 6,
      sqft: 10000,
      amenities: [
        "Beachfront",
        "Private Pool",
        "Garden",
        "Maid's Room",
        "Driver's Room",
      ],
      image: "/placeholder.svg?height=600&width=800&text=Beachfront+Villa",
      slug: "beachfront-villa-pearl-jumeirah",
    },
    {
      id: 7,
      title: "Luxury Townhouse in Jumeirah Golf Estates",
      description:
        "Elegant 4-bedroom townhouse overlooking the championship golf course with high-end finishes, private garden, and community amenities.",
      price: "AED 12,500,000",
      location: "Jumeirah Golf Estates, Dubai",
      type: "Townhouse",
      beds: 4,
      baths: 4.5,
      sqft: 4500,
      amenities: [
        "Golf Course View",
        "Private Garden",
        "Community Pool",
        "Gym Access",
        "24/7 Security",
      ],
      image: "/placeholder.svg?height=600&width=800&text=Luxury+Townhouse",
      slug: "townhouse-jumeirah-golf-estates",
    },
    {
      id: 8,
      title: "Off-Plan Apartment in Dubai Hills",
      description:
        "Premium off-plan 2-bedroom apartment in Dubai Hills with modern design, smart home features, and panoramic views of Dubai Hills Park.",
      price: "AED 3,200,000",
      location: "Dubai Hills Estate, Dubai",
      type: "Off-Plan",
      beds: 2,
      baths: 2.5,
      sqft: 1800,
      amenities: [
        "Park View",
        "Balcony",
        "Smart Home",
        "Gym Access",
        "Pool Access",
      ],
      image: "/placeholder.svg?height=600&width=800&text=Off-Plan+Apartment",
      slug: "off-plan-apartment-dubai-hills",
    },
    {
      id: 9,
      title: "Duplex Penthouse in Business Bay",
      description:
        "Spectacular duplex penthouse with 5 bedrooms, private terrace, and stunning views of Burj Khalifa and the Dubai Canal.",
      price: "AED 18,500,000",
      location: "Business Bay, Dubai",
      type: "Penthouse",
      beds: 5,
      baths: 6,
      sqft: 6200,
      amenities: [
        "Burj Khalifa View",
        "Private Terrace",
        "Double-height Ceiling",
        "Private Pool",
        "Smart Home",
      ],
      image: "/placeholder.svg?height=600&width=800&text=Duplex+Penthouse",
      slug: "duplex-penthouse-business-bay",
    },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[80vh] bg-black text-white">
        <Image
          src="/placeholder.svg?height=800&width=1500&text=Dubai+Properties"
          alt="Luxury Dubai Properties for Sale - Villas, Apartments, Penthouses"
          fill
          priority
          className="object-cover opacity-70"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="container-custom text-center">
            <h1 className="text-3xl md:text-5xl font-serif font-medium mb-4 leading-tight tracking-wide">
              Luxury Dubai Properties
            </h1>
            <p className="text-lg mb-0 max-w-2xl mx-auto font-light tracking-wide">
              Discover exclusive properties in Dubai's most prestigious
              locations
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-8 bg-gray-50">
        <div className="container-custom">
          <SearchProperties className="max-w-full" />
        </div>
      </section>

      {/* Properties Listing */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Filters */}
            <div className="lg:col-span-1">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-serif font-medium">Filters</h2>
                    <Button variant="ghost" size="sm" className="h-8 text-sm">
                      Reset All
                    </Button>
                  </div>

                  {/* Price Range */}
                  <div className="mb-6">
                    <h3 className="font-medium mb-3">Price Range (AED)</h3>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <Input
                          type="number"
                          placeholder="Min"
                          className="h-9"
                        />
                      </div>
                      <div>
                        <Input
                          type="number"
                          placeholder="Max"
                          className="h-9"
                        />
                      </div>
                    </div>
                  </div>

                  <Separator className="my-6" />

                  {/* Property Type */}
                  <div className="mb-6">
                    <h3 className="font-medium mb-3">Property Type</h3>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Checkbox id="villa" />
                        <label htmlFor="villa" className="text-sm">
                          Villa
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="apartment" />
                        <label htmlFor="apartment" className="text-sm">
                          Apartment
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="penthouse" />
                        <label htmlFor="penthouse" className="text-sm">
                          Penthouse
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="townhouse" />
                        <label htmlFor="townhouse" className="text-sm">
                          Townhouse
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="off-plan" />
                        <label htmlFor="off-plan" className="text-sm">
                          Off-Plan
                        </label>
                      </div>
                    </div>
                  </div>

                  <Separator className="my-6" />

                  {/* Bedrooms */}
                  <div className="mb-6">
                    <h3 className="font-medium mb-3">Bedrooms</h3>
                    <div className="flex flex-wrap gap-2">
                      {[1, 2, 3, 4, 5, "6+"].map((num) => (
                        <Button
                          key={num}
                          variant="outline"
                          className="h-9 px-3 rounded-full"
                        >
                          {num}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <Separator className="my-6" />

                  {/* Bathrooms */}
                  <div className="mb-6">
                    <h3 className="font-medium mb-3">Bathrooms</h3>
                    <div className="flex flex-wrap gap-2">
                      {[1, 2, 3, 4, "5+"].map((num) => (
                        <Button
                          key={num}
                          variant="outline"
                          className="h-9 px-3 rounded-full"
                        >
                          {num}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <Separator className="my-6" />

                  {/* Area */}
                  <div className="mb-6">
                    <h3 className="font-medium mb-3">Area (sq.ft)</h3>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <Input
                          type="number"
                          placeholder="Min"
                          className="h-9"
                        />
                      </div>
                      <div>
                        <Input
                          type="number"
                          placeholder="Max"
                          className="h-9"
                        />
                      </div>
                    </div>
                  </div>

                  <Separator className="my-6" />

                  {/* Amenities */}
                  <div className="mb-6">
                    <h3 className="font-medium mb-3">Amenities</h3>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Checkbox id="pool" />
                        <label htmlFor="pool" className="text-sm">
                          Swimming Pool
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="gym" />
                        <label htmlFor="gym" className="text-sm">
                          Gym
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="beach" />
                        <label htmlFor="beach" className="text-sm">
                          Beach Access
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="parking" />
                        <label htmlFor="parking" className="text-sm">
                          Parking
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="security" />
                        <label htmlFor="security" className="text-sm">
                          24/7 Security
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="smart" />
                        <label htmlFor="smart" className="text-sm">
                          Smart Home
                        </label>
                      </div>
                    </div>
                  </div>

                  <Button className="w-full bg-black hover:bg-black/90">
                    Apply Filters
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Properties Grid */}
            <div className="lg:col-span-3">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-serif font-medium">
                  {properties.length} Properties Found
                </h2>
                <div className="flex items-center gap-2">
                  <Select defaultValue="newest">
                    <SelectTrigger className="w-[180px] h-9">
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="newest">Newest First</SelectItem>
                      <SelectItem value="price-high">
                        Price: High to Low
                      </SelectItem>
                      <SelectItem value="price-low">
                        Price: Low to High
                      </SelectItem>
                      <SelectItem value="beds">Most Bedrooms</SelectItem>
                      <SelectItem value="size">Largest Size</SelectItem>
                    </SelectContent>
                  </Select>

                  <Button variant="outline" size="sm" className="lg:hidden">
                    <Filter className="h-4 w-4 mr-2" /> Filters
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {properties.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>

              <div className="mt-12 flex justify-center">
                <div className="flex gap-2">
                  <Button variant="outline" size="icon" disabled>
                    <ArrowRight className="h-4 w-4 rotate-180" />
                  </Button>
                  <Button variant="default" size="sm" className="h-10 w-10 p-0">
                    1
                  </Button>
                  <Button variant="outline" size="sm" className="h-10 w-10 p-0">
                    2
                  </Button>
                  <Button variant="outline" size="sm" className="h-10 w-10 p-0">
                    3
                  </Button>
                  <Button variant="outline" size="icon">
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <FloatingEnquiryButton />
        <ChatBot />
      </section>
    </div>
  );
}
