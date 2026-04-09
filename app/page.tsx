"use client";
import ChatBot from "@/components/chat-bot";
import FeatureCard from "@/components/feature-card";
import { FloatingEnquiryButton } from "@/components/floating-enquiry-button";
import { Testimonials } from "@/components/testimonials";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  ArrowRight,
  Award,
  Briefcase,
  Building,
  Check,
  Mail,
  Phone,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  // Dubai neighborhoods with rich SEO content
  const dubaiAreas = [
    {
      name: "Palm Jumeirah",
      properties: 48,
      description:
        "Iconic man-made island featuring luxury villas and apartments with private beaches and stunning views of the Arabian Gulf.",
      image: "/images/areas/palm.jpg?height=400&width=600&text=Palm+Jumeirah",
      slug: "palm-jumeirah",
    },
    {
      name: "Dubai Marina",
      properties: 76,
      description:
        "Vibrant waterfront community with luxury high-rise apartments, world-class restaurants, and a scenic marina promenade.",
      image:
        "/images/areas/dubai-marina.jpg?height=400&width=600&text=Dubai+Marina",
      slug: "dubai-marina",
    },
    {
      name: "Downtown Dubai",
      properties: 52,
      description:
        "Home to Burj Khalifa and Dubai Mall, offering premium apartments with spectacular city views and urban lifestyle.",
      image:
        "/images/areas/business-bay.jpg?height=400&width=600&text=Downtown+Dubai",
      slug: "downtown-dubai",
    },
    {
      name: "Emirates Hills",
      properties: 31,
      description:
        "Dubai's most prestigious gated community with custom-built luxury villas surrounding the Montgomerie Golf Club.",
      image:
        "/images/areas/emirates-hills.jpg?height=400&width=600&text=Emirates+Hills",
      slug: "emirates-hills",
    },
  ];

  // Market insights for Dubai real estate
  const marketInsights = [
    {
      title: "Dubai Property Market Growth",
      stat: "18.2%",
      description:
        "Year-on-year increase in luxury property transactions in Dubai for 2023, outperforming global market averages.",
    },
    {
      title: "Foreign Investment",
      stat: "AED 150B+",
      description:
        "Total value of real estate investments by foreign buyers in Dubai over the past year, highlighting strong international appeal.",
    },
    {
      title: "ROI for Luxury Properties",
      stat: "6-8%",
      description:
        "Average annual return on investment for premium properties in Dubai's most sought-after neighborhoods.",
    },
    {
      title: "New Developments",
      stat: "45+",
      description:
        "New luxury residential projects launched in Dubai in the last 12 months, expanding the premium property portfolio.",
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative h-[85vh] bg-black text-white">
        <Image
          src="/images/hero-banner.jpg?height=1000&width=1500&text=Luxury+Dubai+Real+Estate"
          alt="Luxury Dubai Real Estate Properties - Palm Jumeirah, Dubai Marina, Downtown Dubai"
          fill
          priority
          className="object-cover opacity-70"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="container-custom text-center">
            <h1 className="heading-xl mb-6 leading-tight">
              Dubai's Premier Luxury <br className="hidden md:block" />
              Real Estate Brokerage
            </h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Discover exclusive properties in Palm Jumeirah, Dubai Marina,
              Downtown Dubai, and Emirates Hills with Art Heights Real Estate
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <Link
                href={`/dubai-properties`}
              >
              <Button
                size="lg"
                variant="outline"
                className="border-white text-black hover:bg-white/10 hover:text-white"
              >
                Explore Dubai Properties
              </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-black hover:bg-white/10 hover:text-white"
              >
                Dubai Property Guide
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Dubai Areas */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <SectionHeading
            title="Explore Dubai's Premier Areas"
            description="Discover Dubai's most prestigious neighborhoods and find exceptional properties in locations known for luxury living and strong investment potential."
            center
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {dubaiAreas.map((area, index) => (
              <Link
                href={`/dubai-areas/${area.slug}`}
                key={index}
                className="group block overflow-hidden bg-white rounded-md shadow-md hover:shadow-xl transition-all duration-300"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={area.image || "/placeholder.svg"}
                    alt={`${area.name} Dubai - Luxury Properties and Real Estate`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/30 transition-opacity duration-300 group-hover:bg-black/50"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-xl font-serif font-bold">
                      {area.name}
                    </h3>
                    <div className="mt-4 h-0.5 w-0 bg-white transition-all duration-300 group-hover:w-full"></div>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-muted-foreground text-sm line-clamp-2">
                    {area.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button variant="outline" size="lg" asChild>
              <Link href="/dubai-areas">
                Explore All Dubai Areas <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

       {/* Testimonials */}
      <Testimonials />

      {/* Dubai Market Insights */}
      <section className="section-padding bg-black text-white">
        <div className="container-custom">
          <SectionHeading
            title="Dubai Real Estate Market Insights"
            description="Stay informed with the latest trends and statistics in Dubai's dynamic luxury real estate market."
            center
            descriptionClassName="text-gray-300"
          />

          <div className="grid md:grid-cols-4 gap-6">
            {marketInsights.map((insight, index) => (
              <Card
                key={index}
                className="bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all border-0"
              >
                <CardContent className="p-6">
                  <h3 className="text-xl font-serif font-bold mb-4 text-white">
                    {insight.title}
                  </h3>
                  <div className="text-3xl font-bold mb-2 text-white">
                    {insight.stat}
                  </div>
                  <p className="text-gray-300">{insight.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-16 bg-white/10 p-8 backdrop-blur-sm rounded-lg">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-serif font-bold mb-4">
                  Why Invest in Dubai Real Estate?
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <Check className="h-5 w-5 mr-2 flex-shrink-0 text-white" />
                    <span>Tax-free income with 0% property and income tax</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 mr-2 flex-shrink-0 text-white" />
                    <span>
                      Strong rental yields averaging 6-8% for luxury properties
                    </span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 mr-2 flex-shrink-0 text-white" />
                    <span>
                      Golden Visa program offering residency for property
                      investors
                    </span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 mr-2 flex-shrink-0 text-white" />
                    <span>World-class infrastructure and amenities</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 mr-2 flex-shrink-0 text-white" />
                    <span>Strategic location connecting East and West</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 mr-2 flex-shrink-0 text-white" />
                    <span>
                      Strong government support and market regulations
                    </span>
                  </li>
                </ul>
              </div>
              <div className="relative h-80">
                <Image
                  src="/images/investments/savings.jpg?height=600&width=800&text=Dubai+Skyline"
                  alt="Dubai Skyline - Luxury Real Estate Investment Opportunities"
                  fill
                  className="object-cover rounded-md"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding">
        <div className="container-custom">
          <SectionHeading
            title="Our Dubai Real Estate Services"
            description="Comprehensive real estate services tailored to meet the needs of buyers, sellers, and investors in Dubai's luxury property market."
            center
          />

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Building className="h-8 w-8" />}
              title="Dubai Property Sales"
              description="Expert guidance for buying luxury properties in Dubai's most prestigious locations, from Palm Jumeirah villas to Downtown penthouses."
            />

            <FeatureCard
              icon={<Briefcase className="h-8 w-8" />}
              title="Investment Advisory"
              description="Strategic investment consultation for local and international investors looking to maximize returns in Dubai's thriving real estate market."
            />

            <FeatureCard
              icon={<Award className="h-8 w-8" />}
              title="Property Management"
              description="Comprehensive property management services for overseas investors and property owners, ensuring hassle-free ownership and optimal returns."
            />
          </div>
        </div>
      </section>

      {/* Dubai Real Estate Guide */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-lg mb-6">
                Dubai Real Estate Buyer's Guide
              </h2>
              <p className="text-muted-foreground mb-6">
                Navigate Dubai's luxury property market with confidence using
                our comprehensive guide covering everything from legal
                requirements to financing options.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <div className="flex-shrink-0 h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center mr-4">
                    1
                  </div>
                  <div>
                    <h3 className="font-serif font-bold mb-1">
                      Property Selection Process
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      Understanding Dubai's neighborhoods and property types to
                      make informed decisions.
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0 h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center mr-4">
                    2
                  </div>
                  <div>
                    <h3 className="font-serif font-bold mb-1">
                      Legal Requirements for Foreign Buyers
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      Navigating Dubai's property laws, ownership rights, and
                      visa opportunities.
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0 h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center mr-4">
                    3
                  </div>
                  <div>
                    <h3 className="font-serif font-bold mb-1">
                      Financing and Payment Plans
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      Understanding mortgage options, developer payment plans,
                      and associated costs.
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0 h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center mr-4">
                    4
                  </div>
                  <div>
                    <h3 className="font-serif font-bold mb-1">
                      Transaction Process
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      Step-by-step guidance through Dubai's property purchase
                      process, from offer to handover.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="outline" size="lg">
                  Schedule a Consultation
                </Button>
              </div>
            </div>

            <div className="relative h-[500px]">
              <Image
                src="/images/guidence.jpg?height=800&width=600&text=Dubai+Real+Estate+Guide"
                alt="Dubai Real Estate Buyer's Guide - Comprehensive Information for Property Investors"
                fill
                className="object-cover rounded-md"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-black text-white">
        <div className="container-custom text-center">
          <h2 className="heading-lg mb-6">
            Ready to Find Your Dream Dubai Property?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Contact our team of Dubai real estate experts today and let us help
            you navigate the luxury property market with confidence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              variant="outline"
              className="bg-white text-black hover:bg-gray-100"
            >
              <Phone className="mr-2 h-5 w-5" /> Call: (04) 834 0786
            </Button>
            <Link
              href="/contact"
              className="inline-flex text-sm items-center justify-center px-4 py-2 text-black bg-white border border-black rounded hover:bg-gray-100 font-medium"
              aria-label="Email Us"
            >
              <Mail className="mr-2 h-5 w-5" /> Email Us
            </Link>
          </div>
          <p className="mt-8 text-gray-400">
            RERA Registered Broker | Dubai Land Department Approved
          </p>
        </div>
      </section>

      <FloatingEnquiryButton />
      <ChatBot />
    </>
  );
}
