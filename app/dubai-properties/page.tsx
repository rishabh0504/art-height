import type { Metadata } from "next";
import Image from "next/image";
import { Search, MapPin, Building } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FloatingEnquiryButton } from "@/components/floating-enquiry-button";
import ChatBot from "@/components/chat-bot";

export const metadata: Metadata = {
  title: "Dubai Properties | Luxury Real Estate for Sale | Art Heights",
  description:
    "Browse our exclusive collection of luxury properties for sale in Dubai. Find villas, apartments, and penthouses in Palm Jumeirah, Dubai Marina, Downtown Dubai, and more.",
  keywords:
    "Dubai properties for sale, luxury real estate Dubai, Palm Jumeirah villas, Dubai Marina apartments, Downtown Dubai penthouses, Emirates Hills villas",
};

export default function DubaiPropertiesPage() {
  // Property types for filter
  const propertyTypes = [
    "Villa",
    "Apartment",
    "Penthouse",
    "Townhouse",
    "Duplex",
    "Off-Plan",
  ];

  // Dubai areas for filter
  const dubaiAreas = [
    "Palm Jumeirah",
    "Dubai Marina",
    "Downtown Dubai",
    "Emirates Hills",
    "Dubai Creek Harbour",
    "Pearl Jumeirah",
    "Jumeirah Golf Estates",
    "Dubai Hills Estate",
    "City Walk",
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative h-[80vh] bg-black text-white">
        <Image
          src="/placeholder.svg?height=800&width=1500&text=Dubai+Properties"
          alt="Luxury Dubai Properties for Sale - Exclusive Real Estate Collection"
          fill
          priority
          className="object-cover opacity-70"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="container-custom text-center">
            <h1 className="heading-xl mb-4">Dubai Properties</h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Discover our exclusive collection of luxury properties for sale
              across Dubai's most prestigious locations
            </p>
          </div>
        </div>
      </section>

      {/* Property Search */}
      <section className="py-12 bg-secondary">
        <div className="container-custom">
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle>Find Your Dream Dubai Property</CardTitle>
              <CardDescription>
                Use the filters below to find properties that match your
                requirements
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="location">Location in Dubai</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground z-10" />
                    <Select>
                      <SelectTrigger id="location" className="pl-10">
                        <SelectValue placeholder="All Dubai Areas" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Dubai Areas</SelectItem>
                        {dubaiAreas.map((area) => (
                          <SelectItem
                            key={area}
                            value={area.toLowerCase().replace(/\s+/g, "-")}
                          >
                            {area}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="property-type">Property Type</Label>
                  <div className="relative">
                    <Building className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground z-10" />
                    <Select>
                      <SelectTrigger id="property-type" className="pl-10">
                        <SelectValue placeholder="All Properties" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Properties</SelectItem>
                        {propertyTypes.map((type) => (
                          <SelectItem key={type} value={type.toLowerCase()}>
                            {type}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="budget">Budget (AED)</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground z-10">
                      ₹
                    </span>
                    <Select>
                      <SelectTrigger id="budget" className="pl-10">
                        <SelectValue placeholder="Any Budget" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="any">Any Budget</SelectItem>
                        <SelectItem value="up-to-5m">
                          Up to 5 Million
                        </SelectItem>
                        <SelectItem value="5m-10m">5 - 10 Million</SelectItem>
                        <SelectItem value="10m-20m">10 - 20 Million</SelectItem>
                        <SelectItem value="20m-50m">20 - 50 Million</SelectItem>
                        <SelectItem value="50m-plus">50+ Million</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="flex items-end">
                  <Button className="w-full">
                    <Search className="mr-2 h-4 w-4" /> Search Properties
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-black text-white">
        <div className="container-custom text-center">
          <h2 className="heading-lg mb-6">
            Can't Find What You're Looking For?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Our team has access to exclusive off-market properties not listed
            publicly. Contact us with your requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-black hover:bg-gray-100">
              Contact Our Property Experts
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-black hover:bg-gray-100"
            >
              Schedule a Viewing
            </Button>
          </div>
        </div>

        <FloatingEnquiryButton />
        <ChatBot />
      </section>
    </>
  );
}
