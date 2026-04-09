import ChatBot from "@/components/chat-bot";
import { EnquiryForm } from "@/components/enquiry-form";
import { FloatingEnquiryButton } from "@/components/floating-enquiry-button";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowRight, Search } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Dubai Areas | Luxury Real Estate Locations | Art Heights",
  description:
    "Explore Dubai's most prestigious neighborhoods and find exceptional properties in locations known for luxury living and strong investment potential.",
  keywords:
    "Dubai areas, Palm Jumeirah, Dubai Marina, Downtown Dubai, Emirates Hills, Dubai Hills Estate, Jumeirah, Dubai luxury neighborhoods",
};

export default function DubaiAreasPage() {
  // Dubai neighborhoods with rich SEO content
  const dubaiAreas = [
    {
      name: "Palm Jumeirah",
      properties: 48,
      description:
        "Iconic man-made island featuring luxury villas and apartments with private beaches and stunning views of the Arabian Gulf.",
      image: "/images/areas/palm.jpg?height=400&width=600&text=Palm+Jumeirah",
      longDescription:
        "Palm Jumeirah is Dubai's most iconic man-made island, shaped like a palm tree and extending into the Arabian Gulf. This exclusive address offers luxury beachfront villas, high-end apartments, and world-class hotels. Residents enjoy private beaches, waterfront dining, and unparalleled views of the Dubai skyline and Arabian Gulf.",
      slug: "palm-jumeirah",
    },
    {
      name: "Dubai Marina",
      properties: 76,
      description:
        "Vibrant waterfront community with luxury high-rise apartments, world-class restaurants, and a scenic marina promenade.",
      image:
        "/images/areas/dubai-marina.jpg?height=400&width=600&text=Dubai+Marina",
      longDescription:
        "Dubai Marina is a dynamic waterfront community built around a man-made canal system. This cosmopolitan neighborhood features luxury high-rise apartments, a vibrant restaurant scene, and the popular Marina Walk promenade. Residents enjoy waterfront living with easy access to shopping, dining, and entertainment options.",
      slug: "dubai-marina",
    },
    {
      name: "Downtown Dubai",
      properties: 52,
      description:
        "Home to Burj Khalifa and Dubai Mall, offering premium apartments with spectacular city views and urban lifestyle.",
      image:
        "/images/areas/business-bay.jpg?height=400&width=600&text=Downtown+Dubai",
      longDescription:
        "Downtown Dubai is the city's bustling central district, home to iconic landmarks like Burj Khalifa and The Dubai Mall. This prestigious area offers luxury apartments with spectacular views, world-class dining, and vibrant nightlife. Residents enjoy an urban lifestyle with easy access to cultural attractions, shopping, and entertainment.",
      slug: "downtown-dubai",
    },
    {
      name: "Emirates Hills",
      properties: 31,
      description:
        "Dubai's most prestigious gated community with custom-built luxury villas surrounding the Montgomerie Golf Club.",
      image:
        "/images/areas/emirates-hills.jpg?height=400&width=600&text=Emirates+Hills",
      longDescription:
        "Emirates Hills is Dubai's most prestigious gated community, often compared to Beverly Hills. This exclusive neighborhood features custom-built luxury villas surrounding the Montgomerie Golf Club. Residents enjoy privacy, security, and lush green surroundings, making it a preferred choice for high-net-worth individuals and families.",
      slug: "emirates-hills",
    },
    {
      name: "Dubai Hills Estate",
      properties: 38,
      description:
        "New master-planned community featuring luxury villas, apartments, and an 18-hole championship golf course.",
      image:
        "/images/areas/emirates-hills.jpg?height=400&width=600&text=Dubai+Hills+Estate",
      longDescription:
        "Dubai Hills Estate is a premium master-planned community offering luxury villas, townhouses, and apartments around an 18-hole championship golf course. This family-friendly neighborhood features parks, schools, healthcare facilities, and the Dubai Hills Mall. Residents enjoy a balanced lifestyle with green spaces and modern amenities.",
      slug: "dubai-hills-estate",
    },
    {
      name: "Jumeirah Beach Residence",
      properties: 45,
      description:
        "Popular beachfront community with luxury apartments, retail outlets, restaurants, and direct beach access.",
      image: "/images/areas/jbr.jpg?height=400&width=600&text=JBR",
      longDescription:
        "Jumeirah Beach Residence (JBR) is a popular beachfront community featuring luxury apartments, retail outlets, restaurants, and entertainment options. This vibrant neighborhood offers a resort-like lifestyle with direct beach access, The Walk promenade, and Bluewaters Island nearby. Residents enjoy beachfront living with urban conveniences.",
      slug: "jumeirah-beach-residence",
    },
    {
      name: "Business Bay",
      properties: 63,
      description:
        "Dynamic business district with luxury residential towers, office buildings, and views of Burj Khalifa and Dubai Canal.",
      image:
        "/images/areas/business-bay.jpg?height=400&width=600&text=Business+Bay",
      longDescription:
        "Business Bay is a dynamic business district featuring luxury residential towers, office buildings, and hotels along the Dubai Canal. This central location offers spectacular views of Burj Khalifa and easy access to Downtown Dubai. Residents enjoy waterfront living with a perfect balance of business and leisure amenities.",
      slug: "business-bay",
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative h-[80vh] bg-black text-white">
        <Image
          src="/images/areas/dubai-city.jpg?height=800&width=1500&text=Dubai+Areas"
          alt="Dubai's Most Prestigious Neighborhoods - Palm Jumeirah, Dubai Marina, Downtown Dubai"
          fill
          priority
          className="object-cover opacity-70"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="container-custom text-center">
            <h1 className="heading-xl mb-4">Dubai's Premier Areas</h1>
            <p className="text-xl mb-0 max-w-2xl mx-auto">
              Discover Dubai's most prestigious neighborhoods and luxury
              property locations
            </p>
          </div>
        </div>
      </section>

     

      {/* Areas Overview */}
      <section className="section-padding">
        <div className="container-custom">
          <SectionHeading
            title="Explore Dubai's Luxury Neighborhoods"
            description="Find exceptional properties in Dubai's most sought-after locations, each offering unique lifestyle benefits and investment opportunities"
            center
          />

          <Tabs defaultValue="all" className="w-full mb-8">
            <TabsList className="flex flex-wrap justify-center">
              <TabsTrigger value="all">All Areas</TabsTrigger>
              <TabsTrigger value="waterfront">Waterfront</TabsTrigger>
              <TabsTrigger value="downtown">Downtown</TabsTrigger>
              <TabsTrigger value="suburban">Suburban</TabsTrigger>
              <TabsTrigger value="golf">Golf Communities</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="mt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {dubaiAreas.map((area, index) => (
                  <Card key={index} className="overflow-hidden">
                    <div className="relative h-64">
                      <Image
                        src={area.image || "/placeholder.svg"}
                        alt={`${area.name} Dubai - Luxury Properties and Real Estate`}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                      <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                        <h3 className="text-xl font-serif font-bold">
                          {area.name}
                        </h3>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <p className="text-muted-foreground text-sm mb-4">
                        {area.description}
                      </p>
                      <Button asChild variant="outline" size="sm">
                        <Link href={`/dubai-areas/${area.slug}`}>
                          Explore {area.name}{" "}
                          <ArrowRight className="ml-1 h-4 w-4" />
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="waterfront" className="mt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {dubaiAreas
                  .filter((area) =>
                    [
                      "Palm Jumeirah",
                      "Dubai Marina",
                      "Jumeirah Beach Residence",
                    ].includes(area.name)
                  )
                  .map((area, index) => (
                    <Card key={index} className="overflow-hidden">
                      <div className="relative h-64">
                        <Image
                          src={area.image || "/placeholder.svg"}
                          alt={`${area.name} Dubai - Luxury Properties and Real Estate`}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                        <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                          <h3 className="text-xl font-serif font-bold">
                            {area.name}
                          </h3>
                        </div>
                      </div>
                      <CardContent className="p-6">
                        <p className="text-muted-foreground text-sm mb-4">
                          {area.description}
                        </p>
                        <Button asChild variant="outline" size="sm">
                          <Link href={`/dubai-areas/${area.slug}`}>
                            Explore {area.name}{" "}
                            <ArrowRight className="ml-1 h-4 w-4" />
                          </Link>
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </TabsContent>

            {/* Other tabs would follow the same pattern */}
          </Tabs>
        </div>
      </section>

      {/* Dubai Map */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-lg mb-6">Dubai Area Guide</h2>
              <p className="text-muted-foreground mb-6">
                Dubai offers a diverse range of prestigious neighborhoods, each
                with its own unique character and lifestyle benefits. From
                waterfront living on Palm Jumeirah to urban luxury in Downtown
                Dubai, our comprehensive area guide helps you find the perfect
                location for your Dubai property investment.
              </p>
              <p className="text-muted-foreground mb-6">
                Our local experts provide in-depth knowledge of each area,
                including property types, price trends, amenities, and
                investment potential. Whether you're looking for a family villa,
                a luxury apartment, or an investment property, we'll help you
                navigate Dubai's premium real estate market.
              </p>
              <Button asChild>
                <Link href="/contact">Speak with an Area Specialist</Link>
              </Button>
            </div>
            <Card className="overflow-hidden">
              <div className="relative h-[500px]">
                <Image
                  src="/images/guidence.jpg?height=800&width=800&text=Dubai+Map"
                  alt="Dubai Areas Map - Luxury Neighborhoods and Property Locations"
                  fill
                  className="object-cover"
                />
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Enquiry Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <EnquiryForm
              title="Need Help Finding the Perfect Area?"
              description="Our area specialists can help you identify the ideal neighborhood for your lifestyle and investment goals."
            />

            <div>
              <h2 className="heading-lg mb-6">Expert Area Guidance</h2>
              <p className="text-muted-foreground mb-6">
                Finding the right area in Dubai is crucial for both lifestyle
                satisfaction and investment returns. Our team of area
                specialists has in-depth knowledge of each neighborhood's unique
                characteristics, amenities, and property market dynamics.
              </p>
              <div className="space-y-4">
                <Card>
                  <CardContent className="p-4">
                    <h3 className="font-medium mb-2">
                      Personalized Area Recommendations
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Based on your lifestyle preferences, budget, and
                      investment goals, we'll recommend the perfect Dubai areas
                      for you.
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <h3 className="font-medium mb-2">Area Tours</h3>
                    <p className="text-sm text-muted-foreground">
                      Experience Dubai's premier neighborhoods firsthand with
                      our guided area tours, showcasing the best each location
                      has to offer.
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <h3 className="font-medium mb-2">Investment Insights</h3>
                    <p className="text-sm text-muted-foreground">
                      Get detailed information on property price trends, rental
                      yields, and capital appreciation potential in different
                      Dubai areas.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-black text-white">
        <div className="container-custom text-center">
          <h2 className="heading-lg mb-6">Find Your Perfect Dubai Location</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Our team of Dubai real estate experts can help you identify the
            ideal neighborhood for your lifestyle and investment goals.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-white text-black hover:bg-gray-100"
          >
            <Link href="/contact">Schedule a Consultation</Link>
          </Button>
        </div>

        <FloatingEnquiryButton />
        <ChatBot />
      </section>
    </>
  );
}
