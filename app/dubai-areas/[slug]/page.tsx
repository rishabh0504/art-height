import ChatBot from "@/components/chat-bot";
import { EnquiryForm } from "@/components/enquiry-form";
import { FloatingEnquiryButton } from "@/components/floating-enquiry-button";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Building, Check, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

// This would typically come from a database or API
const areaData = {
  "palm-jumeirah": {
    name: "Palm Jumeirah",
    title: "Palm Jumeirah | Luxury Properties | Art Heights Real Estate",
    description:
      "Discover exclusive properties on Palm Jumeirah, Dubai's iconic man-made island featuring luxury villas and apartments with private beaches and stunning sea views.",
    longDescription:
      "Palm Jumeirah is Dubai's most iconic man-made island, shaped like a palm tree and extending into the Arabian Gulf. This exclusive address offers luxury beachfront villas, high-end apartments, and world-class hotels. Residents enjoy private beaches, waterfront dining, and unparalleled views of the Dubai skyline and Arabian Gulf.",
    image: "/images/areas/palm.jpg?height=800&width=1500&text=Palm+Jumeirah",
    properties: 48,
    priceRange: "AED 5M - 200M",
    propertyTypes: ["Villas", "Apartments", "Penthouses"],
    keyFeatures: [
      "Private Beaches",
      "Waterfront Living",
      "Luxury Hotels",
      "Fine Dining",
      "Exclusive Lifestyle",
    ],
    amenities: [
      "Private Beach Access",
      "Waterfront Views",
      "Luxury Resorts",
      "Gourmet Restaurants",
      "Beach Clubs",
      "Yacht Clubs",
      "Walking and Cycling Tracks",
      "Retail Outlets",
    ],
    lifestyle:
      "Palm Jumeirah offers an exclusive beachfront lifestyle with a blend of luxury, privacy, and convenience. Residents enjoy direct beach access, waterfront dining, and proximity to five-star hotels and beach clubs.",
    investment:
      "Properties on Palm Jumeirah have shown strong appreciation over time, with high rental yields for short-term and holiday rentals. The limited supply of properties on this iconic island ensures long-term value retention.",
    neighborhoods: [
      "Palm Jumeirah Fronds",
      "Palm Jumeirah Trunk",
      "Palm Jumeirah Crescent",
    ],
  },
  "dubai-marina": {
    name: "Dubai Marina",
    title: "Dubai Marina | Luxury Properties | Art Heights Real Estate",
    description:
      "Explore luxury properties in Dubai Marina, a vibrant waterfront community with high-rise apartments, world-class restaurants, and a scenic marina promenade.",
    longDescription:
      "Dubai Marina is a dynamic waterfront community built around a man-made canal system. This cosmopolitan neighborhood features luxury high-rise apartments, a vibrant restaurant scene, and the popular Marina Walk promenade. Residents enjoy waterfront living with easy access to shopping, dining, and entertainment options.",
    image:
      "/images/areas/dubai-marina.jpg?height=800&width=1500&text=Dubai+Marina",
    properties: 76,
    priceRange: "AED 1.5M - 50M",
    propertyTypes: ["Apartments", "Penthouses"],
    keyFeatures: [
      "Marina Views",
      "Waterfront Promenade",
      "Yacht Club",
      "Shopping",
      "Restaurants",
    ],
    amenities: [
      "Marina Walk",
      "Beach Access",
      "Yacht Club",
      "Shopping Malls",
      "Restaurants and Cafes",
      "Tram and Metro Access",
      "Fitness Facilities",
      "Entertainment Venues",
    ],
    lifestyle:
      "Dubai Marina offers a vibrant urban lifestyle with a waterfront setting. Residents enjoy a walkable neighborhood with restaurants, cafes, and shops at their doorstep, along with easy access to public transportation.",
    investment:
      "Dubai Marina properties offer strong rental yields, particularly for short-term rentals. The area's popularity with tourists and expatriates ensures consistent demand for both sales and rentals.",
    neighborhoods: [
      "Marina Promenade",
      "Jumeirah Beach Residence (JBR)",
      "Marina Gate",
      "Dubai Marina Towers",
    ],
  },
  "downtown-dubai": {
    name: "Downtown Dubai",
    title: "Downtown Dubai | Luxury Properties | Art Heights Real Estate",
    description:
      "Discover luxury living in Downtown Dubai, home to iconic landmarks like Burj Khalifa, The Dubai Mall, and the Dubai Fountain. A premier destination for high-end residences and vibrant city life.",
    longDescription:
      "Downtown Dubai is a prestigious urban hub known for its luxurious skyscrapers, world-renowned landmarks, and sophisticated lifestyle. It features residential towers, five-star hotels, and premium shopping and dining. With the Burj Khalifa, Dubai Mall, and Dubai Opera at its core, Downtown offers a cosmopolitan lifestyle in the heart of the city.",
    image:
      "/images/areas/downtown-dubai.jpg?height=800&width=1500&text=Downtown+Dubai",
    properties: 98,
    priceRange: "AED 1.8M - 70M",
    propertyTypes: ["Apartments", "Penthouses", "Luxury Residences"],
    keyFeatures: [
      "Burj Khalifa Views",
      "Dubai Mall",
      "Dubai Fountain",
      "Boulevard Lifestyle",
      "Luxury Hotels",
    ],
    amenities: [
      "The Dubai Mall",
      "Burj Khalifa Park",
      "Dubai Opera",
      "Fine Dining Restaurants",
      "Luxury Retail",
      "Metro and Public Transport",
      "Fitness and Wellness Centers",
      "Art and Cultural Venues",
    ],
    lifestyle:
      "Downtown Dubai offers an upscale lifestyle surrounded by iconic attractions, luxury shopping, and fine dining. Residents enjoy urban sophistication, walkability, and vibrant nightlife right in the heart of Dubai.",
    investment:
      "Downtown Dubai remains a top choice for investors due to its central location, premium property offerings, and strong capital appreciation. The area enjoys high rental demand, especially among professionals and international buyers.",
    neighborhoods: [
      "Burj Khalifa District",
      "Opera District",
      "The Residences",
      "BLVD Heights",
      "Burj Vista",
    ],
  },
  "emirates-hills": {
    name: "Emirates Hills",
    title: "Emirates Hills | Ultra-Luxury Villas | Art Heights Real Estate",
    description:
      "Experience elite living in Emirates Hills, Dubai’s most prestigious gated community offering bespoke mansions, serene lake views, and world-class golf course surroundings.",
    longDescription:
      "Emirates Hills is an exclusive residential community inspired by Beverly Hills, featuring custom-designed luxury villas set around the lush fairways of the Address Montgomerie Golf Course. Known for its privacy, security, and elegance, the area caters to high-net-worth individuals seeking ultimate luxury in a tranquil setting. It’s home to dignitaries, celebrities, and global executives.",
    image:
      "/images/areas/emirates-hills.jpg?height=800&width=1500&text=Emirates+Hills",
    properties: 42,
    priceRange: "AED 20M - 250M",
    propertyTypes: ["Villas", "Mansions", "Custom-Built Homes"],
    keyFeatures: [
      "Golf Course Views",
      "Gated Community",
      "Private Pools",
      "Large Plot Sizes",
      "Exclusive Lifestyle",
    ],
    amenities: [
      "Address Montgomerie Golf Club",
      "Private Gardens",
      "24/7 Security",
      "Elite Schools Nearby",
      "Upscale Shopping & Dining",
      "Wellness & Spa Facilities",
      "Close Proximity to Marina & Downtown",
    ],
    lifestyle:
      "Emirates Hills delivers ultra-luxury, quiet suburban living in the heart of Dubai. It is ideal for those seeking exclusivity, privacy, and sophisticated villa living amidst green landscapes and golf fairways.",
    investment:
      "Emirates Hills properties offer unparalleled prestige and long-term value. Due to limited supply and elite demand, these homes maintain strong capital appreciation, making them prized assets in Dubai’s real estate portfolio.",
    neighborhoods: [
      "Sector E",
      "Sector L",
      "Sector H",
      "Montgomerie Maisonettes",
      "Golf Course Estates",
    ],
  },
  "dubai-hills-estate": {
    name: "Dubai Hills Estate",
    title:
      "Dubai Hills Estate | Family Villas & Golf Living | Art Heights Real Estate",
    description:
      "Explore premium family living in Dubai Hills Estate, a master-planned community offering villas, townhouses, apartments, and a world-class golf course with lush green spaces.",
    longDescription:
      "Dubai Hills Estate is a vibrant, upscale community developed by Emaar as part of Mohammed Bin Rashid City. Known for its vast green spaces, championship golf course, and top-tier amenities, it features a mix of luxury villas, stylish townhouses, and modern apartments. The area is family-friendly, highly accessible, and close to schools, hospitals, and shopping destinations like Dubai Hills Mall.",
    image:
      "/images/areas/dubai-hills-estate.jpg?height=800&width=1500&text=Dubai+Hills+Estate",
    properties: 120,
    priceRange: "AED 1.2M - 80M",
    propertyTypes: ["Villas", "Townhouses", "Apartments", "Mansions"],
    keyFeatures: [
      "18-Hole Championship Golf Course",
      "Dubai Hills Mall",
      "Parks & Green Spaces",
      "Modern Architecture",
      "Family-Friendly Planning",
    ],
    amenities: [
      "Dubai Hills Golf Club",
      "Dubai Hills Park",
      "Dubai Hills Mall",
      "International Schools",
      "Healthcare Clinics & Hospitals",
      "Jogging & Cycling Tracks",
      "Restaurants & Cafes",
      "Swimming Pools & Sports Facilities",
    ],
    lifestyle:
      "Dubai Hills Estate offers a serene suburban lifestyle with a modern touch, perfect for families and professionals. Residents enjoy an active, outdoor-oriented lifestyle with everything they need—from schools to malls—within the community.",
    investment:
      "Dubai Hills Estate presents strong investment opportunities due to its strategic location, quality of construction, and wide appeal. The community attracts both end-users and investors seeking rental income and long-term appreciation.",
    neighborhoods: [
      "Golf Place",
      "Sidra Villas",
      "Maple Townhouses",
      "Park Heights",
      "Hills Grove",
    ],
  },
  "jumeirah-beach-residence": {
    name: "Jumeirah Beach Residence (JBR)",
    title:
      "Jumeirah Beach Residence | Waterfront Living | Art Heights Real Estate",
    description:
      "Experience beachfront living at Jumeirah Beach Residence (JBR), a vibrant seaside community with stunning apartments, The Walk promenade, and direct beach access.",
    longDescription:
      "Jumeirah Beach Residence (JBR) is a prime waterfront community offering a unique blend of beachside living and urban vibrancy. Featuring high-rise residential towers overlooking the Arabian Gulf, JBR is known for The Walk—an open-air shopping and dining boulevard—and direct access to JBR Beach. With a lively atmosphere, it's ideal for families, tourists, and residents who seek an active lifestyle in a resort-like setting.",
    image:
      "/images/areas/jumeirah-beach-residence.jpg?height=800&width=1500&text=Jumeirah+Beach+Residence",
    properties: 88,
    priceRange: "AED 1.3M - 40M",
    propertyTypes: ["Apartments", "Penthouses", "Hotel Residences"],
    keyFeatures: [
      "Beachfront Access",
      "The Walk Promenade",
      "Sea and Marina Views",
      "Vibrant Lifestyle",
      "Family-Friendly Environment",
    ],
    amenities: [
      "JBR Beach",
      "The Walk at JBR",
      "Retail Outlets & Supermarkets",
      "Fine Dining Restaurants",
      "Children’s Play Areas",
      "Beachfront Gyms",
      "Cinema & Entertainment Zones",
      "Tram & Metro Access",
    ],
    lifestyle:
      "JBR offers a dynamic beachfront lifestyle with direct access to the sea, vibrant nightlife, shopping, and family-friendly amenities. It's a top destination for both residents and tourists seeking coastal luxury and convenience.",
    investment:
      "JBR properties are highly desirable for both short-term holiday lets and long-term rentals. Its beachfront location, tourist appeal, and high foot traffic ensure solid rental yields and sustained investor interest.",
    neighborhoods: ["Rimal", "Murjan", "Sadaf", "Bahar", "Amwaj", "Shams"],
  },
  "business-bay": {
    name: "Business Bay",
    title:
      "Business Bay | Premium Properties & Investment Hub | Art Heights Real Estate",
    description:
      "Explore Business Bay, Dubai’s central business district offering high-rise apartments, waterfront living, and easy access to Downtown and major highways.",
    longDescription:
      "Business Bay is a modern commercial and residential hub located next to Downtown Dubai. It features high-rise towers with a mix of luxury apartments, hotels, and office spaces. Developed around the Dubai Canal, the area offers urban waterfront living with upscale dining, vibrant nightlife, and excellent connectivity. It is a preferred destination for professionals and investors looking for central city living.",
    image:
      "/images/areas/business-bay.jpg?height=800&width=1500&text=Business+Bay",
    properties: 104,
    priceRange: "AED 900K - 60M",
    propertyTypes: ["Apartments", "Penthouses", "Lofts", "Offices"],
    keyFeatures: [
      "Dubai Canal Views",
      "High-Rise Towers",
      "Proximity to Downtown",
      "Mixed-Use Developments",
      "Ideal for Professionals",
    ],
    amenities: [
      "Dubai Canal Walk",
      "Luxury Hotels",
      "Fine Dining Restaurants",
      "Retail Outlets",
      "Health & Wellness Clubs",
      "Metro Access",
      "Business Towers",
      "Co-working Spaces",
    ],
    lifestyle:
      "Business Bay offers a fast-paced urban lifestyle in a vibrant district with easy access to Downtown Dubai. Residents enjoy city views, waterfront promenades, and close proximity to offices, making it perfect for professionals and entrepreneurs.",
    investment:
      "Business Bay is one of Dubai's top-performing areas for real estate investment. With high rental demand, proximity to Downtown, and ongoing infrastructure growth, it provides solid returns for both residential and commercial investors.",
    neighborhoods: [
      "Bay Square",
      "Executive Towers",
      "Marasi Drive",
      "Churchill Towers",
      "Al Habtoor City",
    ],
  },
};

// Sample properties for the area
const sampleProperties = [
  {
    id: 1,
    title: "Luxury Apartment with Marina View",
    description:
      "Stunning 3-bedroom apartment with panoramic views of Dubai Marina and the Arabian Gulf.",
    price: "AED 5,500,000",
    location: "Dubai Marina, Dubai",
    type: "Apartment",
    beds: 3,
    baths: 3.5,
    sqft: 2200,
    image: "/placeholder.svg?height=600&width=800&text=Marina+Apartment",
    slug: "luxury-apartment-marina-view",
  },
  {
    id: 2,
    title: "Exclusive Penthouse in Palm Jumeirah",
    description:
      "Magnificent 4-bedroom penthouse with private pool and 360° views of Palm Jumeirah and Dubai skyline.",
    price: "AED 25,000,000",
    location: "Palm Jumeirah, Dubai",
    type: "Penthouse",
    beds: 4,
    baths: 5,
    sqft: 6500,
    image: "/placeholder.svg?height=600&width=800&text=Palm+Penthouse",
    slug: "exclusive-penthouse-palm-jumeirah",
  },
  {
    id: 3,
    title: "Beachfront Villa on Palm Jumeirah",
    description:
      "Luxurious 5-bedroom villa with private beach access, infinity pool, and stunning sea views.",
    price: "AED 45,000,000",
    location: "Palm Jumeirah, Dubai",
    type: "Villa",
    beds: 5,
    baths: 6,
    sqft: 10000,
    image: "/placeholder.svg?height=600&width=800&text=Palm+Villa",
    slug: "beachfront-villa-palm-jumeirah",
  },
];

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}) {
  const slug = params.slug;
  const area = areaData[slug as keyof typeof areaData];

  if (!area) {
    return {
      title: "Area Not Found | Art Heights Real Estate",
      description: "The requested area information could not be found.",
    };
  }

  return {
    title: area.title,
    description: area.description,
    keywords: `${area.name}, Dubai luxury properties, ${
      area.name
    } real estate, ${area.propertyTypes.join(", ")}, Dubai property investment`,
  };
}

export default function AreaPage({ params }: { params: { slug: string } }) {
  const slug = params.slug;
  const area = areaData[slug as keyof typeof areaData];

  if (!area) {
    return (
      <div className="container-custom py-20 text-center">
        <h1 className="heading-lg mb-6">Area Not Found</h1>
        <p className="text-muted-foreground mb-8">
          The area you are looking for does not exist or has been moved.
        </p>
        <Button asChild>
          <Link href="/dubai-areas">View All Dubai Areas</Link>
        </Button>
      </div>
    );
  }

  return (
    <>
      {/* Hero */}
      <section className="relative h-[80vh] bg-black text-white">
        <Image
          src={area.image || "/placeholder.svg"}
          alt={`${area.name} Dubai - Luxury Properties and Real Estate`}
          fill
          priority
          className="object-cover opacity-70"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="container-custom text-center">
            <h1 className="heading-xl mb-4">{area.name}</h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Discover luxury properties in one of Dubai's most prestigious
              locations
            </p>
          </div>
        </div>
      </section>

      {/* Area Overview */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-lg mb-6">About {area.name}</h2>
              <p className="text-muted-foreground mb-6">
                {area.longDescription}
              </p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-secondary p-4 rounded-md">
                  <h3 className="font-serif font-bold mb-2">Property Types</h3>
                  <p>{area.propertyTypes.join(", ")}</p>
                </div>
                <div className="bg-secondary p-4 rounded-md">
                  <h3 className="font-serif font-bold mb-2">Price Range</h3>
                  <p>{area.priceRange}</p>
                </div>
              </div>

              <h3 className="font-serif font-bold mb-3">Key Features</h3>
              <div className="grid grid-cols-2 gap-2 mb-6">
                {area.keyFeatures.map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <Check className="h-5 w-5 mr-2 text-primary" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              {/* <Button asChild>
                <Link href="#properties">
                  View Properties in {area.name}{" "}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button> */}
            </div>

            <div className="relative h-[500px] rounded-lg overflow-hidden">
              <Image
                src={`/placeholder.svg?height=800&width=600&text=${area.name}+Lifestyle`}
                alt={`${area.name} Dubai - Luxury Lifestyle and Community`}
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Area Details Tabs */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <SectionHeading
            title={`${area.name} Area Guide`}
            description="Everything you need to know about living and investing in this prestigious Dubai location."
            center
          />

          <Tabs defaultValue="lifestyle" className="w-full">
            <TabsList className="grid grid-cols-3 mb-8">
              <TabsTrigger value="lifestyle">Lifestyle</TabsTrigger>
              <TabsTrigger value="amenities">Amenities</TabsTrigger>
              <TabsTrigger value="investment">Investment</TabsTrigger>
            </TabsList>

            <TabsContent value="lifestyle">
              <Card>
                <CardContent className="p-6">
                  <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div>
                      <h3 className="heading-sm mb-4">
                        Lifestyle in {area.name}
                      </h3>
                      <p className="text-muted-foreground mb-6">
                        {area.lifestyle}
                      </p>

                      <h4 className="font-serif font-bold mb-3">
                        Neighborhoods
                      </h4>
                      <ul className="space-y-2 mb-6">
                        {area.neighborhoods.map((neighborhood, index) => (
                          <li key={index} className="flex items-center">
                            <MapPin className="h-4 w-4 mr-2 text-primary" />
                            <span>{neighborhood}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="relative h-64 md:h-auto rounded-md overflow-hidden">
                      <Image
                        src={`/placeholder.svg?height=400&width=600&text=${area.name}+Lifestyle`}
                        alt={`${area.name} Dubai - Luxury Lifestyle`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="amenities">
              <Card>
                <CardContent className="p-6">
                  <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div className="relative h-64 md:h-auto rounded-md overflow-hidden">
                      <Image
                        src={`/placeholder.svg?height=400&width=600&text=${area.name}+Amenities`}
                        alt={`${area.name} Dubai - Luxury Amenities`}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div>
                      <h3 className="heading-sm mb-4">
                        Amenities in {area.name}
                      </h3>
                      <p className="text-muted-foreground mb-6">
                        {area.name} offers world-class amenities and facilities
                        for residents and visitors, ensuring a luxurious and
                        convenient lifestyle.
                      </p>

                      <div className="grid grid-cols-2 gap-2">
                        {area.amenities.map((amenity, index) => (
                          <div key={index} className="flex items-center">
                            <Check className="h-4 w-4 mr-2 text-primary" />
                            <span>{amenity}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="investment">
              <Card>
                <CardContent className="p-6">
                  <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div>
                      <h3 className="heading-sm mb-4">
                        Investment Potential in {area.name}
                      </h3>
                      <p className="text-muted-foreground mb-6">
                        {area.investment}
                      </p>

                      <div className="space-y-4">
                        <div className="bg-secondary p-4 rounded-md">
                          <h4 className="font-serif font-bold mb-2">
                            Rental Yield
                          </h4>
                          <p>
                            Properties in {area.name} typically offer rental
                            yields between 5-8%, depending on the property type
                            and location.
                          </p>
                        </div>

                        <div className="bg-secondary p-4 rounded-md">
                          <h4 className="font-serif font-bold mb-2">
                            Capital Appreciation
                          </h4>
                          <p>
                            Over the past 5 years, properties in {area.name}{" "}
                            have shown an average annual appreciation of 4-6%.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="relative h-64 md:h-auto rounded-md overflow-hidden">
                      <Image
                        src={`/placeholder.svg?height=400&width=600&text=${area.name}+Investment`}
                        alt={`${area.name} Dubai - Investment Potential`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Properties in Area */}
      {/* <section id="properties" className="section-padding">
        <div className="container-custom">
          <SectionHeading
            title={`Properties in ${area.name}`}
            description={`Explore our exclusive collection of luxury properties in ${area.name}, one of Dubai's most prestigious locations.`}
            center
          />

          <div className="grid md:grid-cols-3 gap-6">
            {sampleProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button asChild variant="outline" size="lg">
              <Link href={`/dubai-properties?area=${slug}`}>
                View All Properties in {area.name}{" "}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section> */}

      {/* Enquiry Form */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-lg mb-6">Interested in {area.name}?</h2>
              <p className="text-muted-foreground mb-6">
                Contact our {area.name} specialists to learn more about
                available properties, arrange viewings, or get expert advice on
                investing in this area.
              </p>

              <div className="space-y-6 mb-8">
                <div className="flex items-start">
                  <div className="flex-shrink-0 h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center mr-4">
                    <Building className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold mb-1">
                      Area Expertise
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      Our specialists have in-depth knowledge of {area.name}{" "}
                      properties, market trends, and investment opportunities.
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0 h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center mr-4">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold mb-1">
                      Exclusive Listings
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      Access to exclusive and off-market properties in{" "}
                      {area.name} not available elsewhere.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <EnquiryForm
              title={`Enquire About ${area.name}`}
              description={`Fill out the form below to speak with our ${area.name} property specialists.`}
            />
          </div>
        </div>

        <FloatingEnquiryButton />
        <ChatBot />
      </section>
    </>
  );
}
