import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Bed,
  Bath,
  Square,
  MapPin,
  Calendar,
  Check,
  Phone,
  Mail,
  Share2,
  Heart,
  Printer,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import PropertyCard from "@/components/property-card";
import { FloatingEnquiryButton } from "@/components/floating-enquiry-button";
import ChatBot from "@/components/chat-bot";

interface PropertyPageProps {
  params: {
    slug: string;
  };
}

export function generateMetadata({ params }: PropertyPageProps): Metadata {
  // In a real app, you would fetch the property data based on the slug
  const property = {
    title: "Signature Villa on Palm Jumeirah",
    location: "Palm Jumeirah, Dubai",
    description:
      "Exquisite 6-bedroom signature villa with private beach access, infinity pool, and panoramic sea views.",
  };

  return {
    title: `${property.title} | Luxury Property in ${property.location} | Art Heights`,
    description: property.description,
    keywords: `${property.title}, ${property.location}, Dubai luxury property, Dubai villa, Palm Jumeirah property, Dubai real estate`,
  };
}

export default function PropertyPage({ params }: PropertyPageProps) {
  // In a real app, you would fetch the property data based on the slug
  const property = {
    id: 1,
    title: "Signature Villa on Palm Jumeirah",
    description:
      "Exquisite 6-bedroom signature villa with private beach access, infinity pool, and panoramic sea views. Recently renovated with premium finishes and featuring a modern design that maximizes the stunning waterfront location.\n\nThis exclusive property offers a perfect blend of luxury and comfort, with spacious living areas, a gourmet kitchen, and a private home theater. The outdoor space includes a landscaped garden, infinity pool, and direct beach access.",
    price: "AED 45,000,000",
    location: "Palm Jumeirah, Dubai",
    type: "Villa",
    beds: 6,
    baths: 7,
    sqft: 12000,
    plotSize: 15000,
    yearBuilt: 2018,
    parking: 4,
    reference: "AH-PJ-V-001",
    amenities: [
      "Private Beach Access",
      "Infinity Pool",
      "Smart Home System",
      "Home Theater",
      "Private Garden",
      "Maid's Room",
      "Driver's Room",
      "Elevator",
      "BBQ Area",
      "Gym",
      "Sauna",
      "Walk-in Closet",
      "Marble Flooring",
      "Floor-to-ceiling Windows",
    ],
    features: [
      "Panoramic Sea View",
      "Fully Furnished",
      "Modern Architecture",
      "Italian Kitchen",
      "Custom Lighting",
      "High Ceilings",
      "Premium Finishes",
      "Landscaped Garden",
      "Security System",
      "Waterfront",
    ],
    images: [
      "/placeholder.svg?height=800&width=1200&text=Signature+Villa+1",
      "/placeholder.svg?height=800&width=1200&text=Signature+Villa+2",
      "/placeholder.svg?height=800&width=1200&text=Signature+Villa+3",
      "/placeholder.svg?height=800&width=1200&text=Signature+Villa+4",
      "/placeholder.svg?height=800&width=1200&text=Signature+Villa+5",
    ],
    floorPlan: "/placeholder.svg?height=800&width=1200&text=Floor+Plan",
    video: "https://example.com/video",
    virtualTour: "https://example.com/virtual-tour",
    agent: {
      name: "Sarah Johnson",
      title: "Luxury Property Specialist",
      phone: "+971 50 123 4567",
      email: "sarah@art-heights.com",
      image: "/placeholder.svg?height=300&width=300&text=Agent",
    },
  };

  // Similar properties
  const similarProperties = [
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
  ];

  return (
    <div>
      {/* Property Gallery */}
      <section className="relative h-[80vh] bg-black">
        <Image
          src={property.images[0] || "/placeholder.svg"}
          alt={property.title}
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>

        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <div className="container-custom">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <Badge className="mb-2 bg-[#D4AF37] hover:bg-[#D4AF37]/90">
                  {property.type}
                </Badge>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-medium mb-2">
                  {property.title}
                </h1>
                <div className="flex items-center text-white/90 mb-2">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span>{property.location}</span>
                </div>
                <div className="text-2xl md:text-3xl font-medium text-white">
                  {property.price}
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  className="bg-white/10 border-white/20 text-white hover:bg-white/20 hover:text-white"
                >
                  <Heart className="h-5 w-5" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="bg-white/10 border-white/20 text-white hover:bg-white/20 hover:text-white"
                >
                  <Share2 className="h-5 w-5" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="bg-white/10 border-white/20 text-white hover:bg-white/20 hover:text-white"
                >
                  <Printer className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Property Details */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Property Overview */}
              <div className="mb-8">
                <h2 className="text-2xl font-serif font-medium mb-6">
                  Property Overview
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="bg-gray-50 p-4 rounded-md text-center">
                    <Bed className="h-6 w-6 mx-auto mb-2 text-gray-500" />
                    <div className="text-sm text-gray-500">Bedrooms</div>
                    <div className="text-xl font-medium">{property.beds}</div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-md text-center">
                    <Bath className="h-6 w-6 mx-auto mb-2 text-gray-500" />
                    <div className="text-sm text-gray-500">Bathrooms</div>
                    <div className="text-xl font-medium">{property.baths}</div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-md text-center">
                    <Square className="h-6 w-6 mx-auto mb-2 text-gray-500" />
                    <div className="text-sm text-gray-500">Built-up Area</div>
                    <div className="text-xl font-medium">
                      {property.sqft.toLocaleString()} sq.ft
                    </div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-md text-center">
                    <Calendar className="h-6 w-6 mx-auto mb-2 text-gray-500" />
                    <div className="text-sm text-gray-500">Year Built</div>
                    <div className="text-xl font-medium">
                      {property.yearBuilt}
                    </div>
                  </div>
                </div>

                <p className="text-muted-foreground whitespace-pre-line">
                  {property.description}
                </p>
              </div>

              {/* Property Features */}
              <div className="mb-8">
                <h2 className="text-2xl font-serif font-medium mb-6">
                  Property Features
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {property.features.map((feature, index) => (
                    <div key={index} className="flex items-center">
                      <Check className="h-5 w-5 mr-2 text-[#D4AF37]" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Property Amenities */}
              <div className="mb-8">
                <h2 className="text-2xl font-serif font-medium mb-6">
                  Property Amenities
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {property.amenities.map((amenity, index) => (
                    <div key={index} className="flex items-center">
                      <Check className="h-5 w-5 mr-2 text-[#D4AF37]" />
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Property Details Tabs */}
              <div className="mb-8">
                <Tabs defaultValue="gallery">
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="gallery">Gallery</TabsTrigger>
                    <TabsTrigger value="floorplan">Floor Plan</TabsTrigger>
                    <TabsTrigger value="video">Video</TabsTrigger>
                    <TabsTrigger value="map">Map</TabsTrigger>
                  </TabsList>
                  <TabsContent value="gallery" className="mt-6">
                    <div className="grid grid-cols-2 gap-4">
                      {property.images.slice(1).map((image, index) => (
                        <div
                          key={index}
                          className="relative aspect-[4/3] overflow-hidden rounded-md"
                        >
                          <Image
                            src={image || "/placeholder.svg"}
                            alt={`${property.title} - Image ${index + 2}`}
                            fill
                            className="object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                  <TabsContent value="floorplan" className="mt-6">
                    <div className="relative aspect-[16/9] overflow-hidden rounded-md">
                      <Image
                        src={property.floorPlan || "/placeholder.svg"}
                        alt={`${property.title} - Floor Plan`}
                        fill
                        className="object-contain"
                      />
                    </div>
                  </TabsContent>
                  <TabsContent value="video" className="mt-6">
                    <div className="relative aspect-[16/9] overflow-hidden rounded-md bg-gray-100 flex items-center justify-center">
                      <p className="text-muted-foreground">
                        Video tour available upon request
                      </p>
                    </div>
                  </TabsContent>
                  <TabsContent value="map" className="mt-6">
                    <div className="relative aspect-[16/9] overflow-hidden rounded-md bg-gray-100 flex items-center justify-center">
                      <p className="text-muted-foreground">
                        Map location available upon request
                      </p>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              {/* Agent Card */}
              <Card className="mb-6">
                <CardContent className="p-6">
                  <div className="flex flex-col items-center text-center">
                    <div className="relative h-24 w-24 overflow-hidden rounded-full mb-4">
                      <Image
                        src={property.agent.image || "/placeholder.svg"}
                        alt={property.agent.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <h3 className="font-medium text-lg">
                      {property.agent.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {property.agent.title}
                    </p>

                    <div className="w-full space-y-3">
                      <Button asChild className="w-full">
                        <Link href={`tel:${property.agent.phone}`}>
                          <Phone className="mr-2 h-4 w-4" /> Call Agent
                        </Link>
                      </Button>
                      <Button asChild variant="outline" className="w-full">
                        <Link href={`mailto:${property.agent.email}`}>
                          <Mail className="mr-2 h-4 w-4" /> Email Agent
                        </Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Property Details Card */}
              <Card className="mb-6">
                <CardContent className="p-6">
                  <h3 className="font-medium text-lg mb-4">Property Details</h3>

                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        Property ID:
                      </span>
                      <span className="font-medium">{property.reference}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        Property Type:
                      </span>
                      <span className="font-medium">{property.type}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        Built-up Area:
                      </span>
                      <span className="font-medium">
                        {property.sqft.toLocaleString()} sq.ft
                      </span>
                    </div>
                    <Separator />
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Plot Size:</span>
                      <span className="font-medium">
                        {property.plotSize.toLocaleString()} sq.ft
                      </span>
                    </div>
                    <Separator />
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Bedrooms:</span>
                      <span className="font-medium">{property.beds}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Bathrooms:</span>
                      <span className="font-medium">{property.baths}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        Parking Spaces:
                      </span>
                      <span className="font-medium">{property.parking}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Year Built:</span>
                      <span className="font-medium">{property.yearBuilt}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Request Viewing Card */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-medium text-lg mb-4">
                    Schedule a Viewing
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Fill out the form below to schedule a viewing of this
                    property at your convenience.
                  </p>

                  <Button className="w-full bg-black hover:bg-black/90">
                    Request Viewing
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Similar Properties */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title">Similar Properties</h2>
            <p className="section-subtitle">
              Explore more luxury properties in Dubai that match your
              preferences
            </p>
          </div>

          <div className="property-grid">
            {similarProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button
              asChild
              variant="outline"
              className="border-black text-black hover:bg-black hover:text-white px-8"
            >
              <Link href="/properties">
                View All Properties <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        <FloatingEnquiryButton />
        <ChatBot />
      </section>
    </div>
  );
}
