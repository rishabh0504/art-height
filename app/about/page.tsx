import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Check, Users, Award, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EnquiryForm } from "@/components/enquiry-form";

export const metadata: Metadata = {
  title: "About Art Heights | Dubai Luxury Real Estate Brokerage",
  description:
    "Art Heights is a premier luxury real estate brokerage in Dubai, specializing in high-end properties in Palm Jumeirah, Dubai Marina, Downtown Dubai, and Emirates Hills.",
  keywords:
    "Art Heights real estate, Dubai luxury property broker, Dubai real estate agency, Palm Jumeirah specialist, Dubai Marina expert, luxury property consultants Dubai",
};

export default function AboutPage() {
  // Team members
  const teamMembers = [
    {
      name: "Rajan Tiwari",
      title: "Founder & CEO , ART Heights",
      bio: "With over 12 years of leadership in luxury real estate, Mr. Rajan established Art Heights to redefine premium property services. His vision drives the firm's commitment to integrity and personalized client experiences.",
      image:
        "/images/teams/rajan-tiwari.jpg?height=400&width=400&text=Rajan Tiwari",
    },
    {
      name: "Malik Baig",
      title: "Director of Sales , ART Heights",
      bio: "Malik leverages his extensive network and deep market insights to guide high-net-worth clients. His strategic approach ensures seamless transactions for investors seeking prime opportunities in Dubai.",
      image: "/images/teams/malik-baig.jpg?height=400&width=400&text=Mohammed",
    },
    {
      name: "Hema Bindrani",
      title: "Director of Sales , ART Heights",
      bio: "Hema leads sales with a focus on building lasting relationships. With profound expertise in luxury developments, she expertly matches clients with exclusive properties aligning with their goals.",
      image: "/images/teams/hema.jpg?height=400&width=400&text=Hema Bindrani",
    },
    {
      name: "Harmeet Kaur",
      title: "Operation Head and Sales Director, ART Heights",
      bio: "As Operation Head, Harmeet orchestrates the seamless execution of daily activities. Her meticulous attention to detail ensures every client interaction is supported by efficient operational excellence.",
      image: "/images/teams/harmeet.jpg?height=400&width=400&text=Harmeet Kaur",
    },
    {
      name: "Ankita",
      title: "Property Consultant , ART Heights",
      bio: "Ankita specializes in high-yield investments and luxury residences. Her client-first philosophy helps international investors navigate the UAE's real estate options with confidence.",
      image: "/images/teams/ankita.png?height=400&width=400&text=Ankita",
    },
    {
      name: "Rita K Pandit",
      title: "Property Consultant , ART Heights",
      bio: "Rita combines market savvy with a personalized touch. Specializing in luxury residential sectors, she is committed to making the property buying process smooth, transparent, and rewarding.",
      image: "/images/teams/rita.jpg?height=400&width=400&text=Rita K Pandit",
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative h-[80vh] bg-black text-white">
        <Image
          src="/images/growth.jpg?height=800&width=1500&text=About+Art+Heights"
          alt="Art Heights - Dubai's Premier Luxury Real Estate Brokerage"
          fill
          priority
          className="object-cover opacity-70"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="container-custom text-center">
            <h1 className="heading-xl mb-4">About Art Heights</h1>
            <p className="text-xl mb-0 max-w-2xl mx-auto">
              Dubai's premier luxury real estate brokerage since 2024
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-lg mb-6">Our Story</h2>
              <p className="text-muted-foreground mb-6">
                Founded in 2024, Art Heights has established itself as a leading
                luxury real estate brokerage in Dubai, specializing in high-end
                properties in the city's most prestigious locations.
              </p>
              <p className="text-muted-foreground mb-6">
                Our journey began with a simple vision: to provide exceptional
                service to discerning clients seeking luxury properties in
                Dubai. Over the years, we have built a reputation for
                excellence, integrity, and unparalleled market knowledge.
              </p>
              <p className="text-muted-foreground mb-6">
                Today, Art Heights represents some of Dubai's most exclusive
                properties and serves a global clientele of high-net-worth
                individuals, international investors, and local residents
                seeking premium real estate.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="text-3xl font-bold text-primary">15+</div>
                    <div className="text-sm text-muted-foreground">
                      Years of Experience
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="text-3xl font-bold text-primary">500+</div>
                    <div className="text-sm text-muted-foreground">
                      Properties Sold
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="text-3xl font-bold text-primary">300+</div>
                    <div className="text-sm text-muted-foreground">
                      Happy Clients
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="text-3xl font-bold text-primary">5</div>
                    <div className="text-sm text-muted-foreground">
                      Industry Awards
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
            <div className="relative h-[500px] rounded-md overflow-hidden">
              <Image
                src="/images/our-story.jpg?height=800&width=600&text=Our+Story"
                alt="Art Heights - Dubai Luxury Real Estate Brokerage History"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <SectionHeading
            title="Our Values"
            description="The principles that guide our approach to luxury real estate in Dubai"
            center
          />

          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground mb-6">
                  <Users className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-serif font-medium mb-3">
                  Client-Centered Approach
                </h3>
                <p className="text-muted-foreground">
                  We place our clients' needs at the center of everything we do,
                  providing personalized service tailored to their unique
                  requirements and preferences.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground mb-6">
                  <Award className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-serif font-medium mb-3">
                  Excellence & Integrity
                </h3>
                <p className="text-muted-foreground">
                  We uphold the highest standards of professionalism and ethical
                  conduct, ensuring transparency and honesty in all our
                  dealings.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground mb-6">
                  <TrendingUp className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-serif font-medium mb-3">
                  Market Expertise
                </h3>
                <p className="text-muted-foreground">
                  Our deep understanding of Dubai's luxury real estate market
                  allows us to provide valuable insights and guidance to our
                  clients.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="section-padding">
        <div className="container-custom">
          <SectionHeading
            title="Meet Our Team"
            description="Our team of experienced real estate professionals is dedicated to providing exceptional service"
            center
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="overflow-hidden">
                <div className="relative h-96 w-full">
                  <Image
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <CardContent className="p-6 text-center">
                  <h3 className="text-xl font-serif font-medium mb-1">
                    {member.name}
                  </h3>
                  <p className="text-primary mb-3">{member.title}</p>
                  <p className="text-muted-foreground text-sm">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-black text-white">
        <div className="container-custom">
          <SectionHeading
            title="Why Choose Art Heights"
            description="What sets us apart in Dubai's competitive luxury real estate market"
            center
            descriptionClassName="text-gray-300"
          />

          <Tabs defaultValue="exclusive" className="w-full  text-white">
            <TabsList className="grid w-full grid-cols-4 bg-white/10">
              <TabsTrigger value="exclusive">Exclusive Portfolio</TabsTrigger>
              <TabsTrigger value="personalized">
                Personalized Service
              </TabsTrigger>
              <TabsTrigger value="expertise">Market Expertise</TabsTrigger>
              <TabsTrigger value="approach">Full-Service Approach</TabsTrigger>
            </TabsList>

            <TabsContent value="exclusive" className="mt-8">
              <Card className="bg-white/10 border-0 text-white">
                <CardHeader>
                  <CardTitle className="text-white">
                    Exclusive Property Portfolio
                  </CardTitle>
                  <CardDescription className="text-gray-300">
                    Access to Dubai's most exclusive properties, including
                    off-market listings not available to the general public.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <Check className="h-5 w-5 mr-2 flex-shrink-0 text-primary" />
                      <span>
                        Handpicked luxury properties in prime locations
                      </span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 mr-2 flex-shrink-0 text-primary" />
                      <span>
                        Off-market opportunities through our extensive network
                      </span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 mr-2 flex-shrink-0 text-primary" />
                      <span>
                        Early access to new developments and pre-launch projects
                      </span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="personalized" className="mt-8">
              <Card className="bg-white/10 border-0 text-white">
                <CardHeader>
                  <CardTitle className="text-white">
                    Personalized Service
                  </CardTitle>
                  <CardDescription className="text-gray-300">
                    Tailored approach to meet the unique needs of each client,
                    with dedicated advisors throughout the entire process.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <Check className="h-5 w-5 mr-2 flex-shrink-0 text-primary" />
                      <span>
                        Dedicated luxury property advisor for each client
                      </span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 mr-2 flex-shrink-0 text-primary" />
                      <span>
                        Customized property search based on specific
                        requirements
                      </span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 mr-2 flex-shrink-0 text-primary" />
                      <span>Flexible scheduling for property viewings</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="expertise" className="mt-8">
              <Card className="bg-white/10 border-0 text-white">
                <CardHeader>
                  <CardTitle className="text-white">Market Expertise</CardTitle>
                  <CardDescription className="text-gray-300">
                    In-depth knowledge of Dubai's luxury real estate market,
                    trends, and investment opportunities.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <Check className="h-5 w-5 mr-2 flex-shrink-0 text-primary" />
                      <span>
                        15+ years of experience in Dubai's luxury property
                        market
                      </span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 mr-2 flex-shrink-0 text-primary" />
                      <span>
                        Detailed area knowledge and property valuation expertise
                      </span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 mr-2 flex-shrink-0 text-primary" />
                      <span>
                        Regular market reports and investment insights
                      </span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="approach" className="mt-8">
              <Card className="bg-white/10 border-0 text-white">
                <CardHeader>
                  <CardTitle className="text-white">
                    Full-Service Approach
                  </CardTitle>
                  <CardDescription className="text-gray-300">
                    Comprehensive support throughout the entire property
                    journey, from search to after-sales service.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <Check className="h-5 w-5 mr-2 flex-shrink-0 text-primary" />
                      <span>End-to-end transaction management and support</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 mr-2 flex-shrink-0 text-primary" />
                      <span>
                        Connections with trusted legal and financial advisors
                      </span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 mr-2 flex-shrink-0 text-primary" />
                      <span>
                        Ongoing property management and investment services
                      </span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-lg mb-6">Ready to Work With Us?</h2>
              <p className="text-muted-foreground mb-6">
                Contact our team today to discuss your Dubai real estate needs
                and discover how we can help you find your perfect property.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg">
                  <Link href="/contact">Contact Our Team</Link>
                </Button>
                {/* <Button asChild variant="outline" size="lg">
                  <Link href="/dubai-properties">View Our Properties</Link>
                </Button> */}
              </div>
            </div>

            <EnquiryForm
              title="Get in Touch"
              description="Fill out the form below and our team will contact you shortly."
              compact
            />
          </div>
        </div>
      </section>
    </>
  );
}
