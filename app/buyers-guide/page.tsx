import ChatBot from "@/components/chat-bot";
import { EnquiryForm } from "@/components/enquiry-form";
import { FloatingEnquiryButton } from "@/components/floating-enquiry-button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { ArrowRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Dubai Real Estate Buyer's Guide | Art Heights",
  description:
    "Comprehensive guide to buying property in Dubai. Learn about the process, legal requirements, financing options, and more from Dubai's luxury real estate experts.",
  keywords:
    "Dubai property guide, buying property in Dubai, Dubai real estate process, Dubai property investment, foreigner buying property Dubai, Dubai property law",
};

export default function BuyersGuidePage() {
  // FAQ items
  const faqItems = [
    {
      question: "Can foreigners buy property in Dubai?",
      answer:
        "Yes, foreigners (non-UAE nationals) can buy freehold property in designated areas in Dubai. These areas include popular locations such as Palm Jumeirah, Dubai Marina, Downtown Dubai, Emirates Hills, and many others.",
    },
    {
      question:
        "What is the difference between freehold and leasehold property?",
      answer:
        "Freehold property gives the owner full ownership of the property and the land it's built on with no time limit. Leasehold property gives the buyer the right to use the property for a specific period (typically 99 years) but not ownership of the land.",
    },
    {
      question: "What fees are involved in buying property in Dubai?",
      answer:
        "The main fees include: 4% transfer fee (paid to Dubai Land Department), 2% real estate agency fee, AED 4,000-6,000 for registration and admin fees, and mortgage registration fee (if applicable). There may also be developer admin fees for new properties.",
    },
    {
      question: "Can I get a residence visa by buying property in Dubai?",
      answer:
        "Yes, property investors can obtain a renewable residence visa when purchasing property worth AED 1 million or more. The visa duration varies based on investment value, with options for 2, 5, and 10-year visas under the Golden Visa program.",
    },
    {
      question: "What is the process for getting a mortgage in Dubai?",
      answer:
        "Expatriates can obtain mortgages from UAE banks with a maximum loan-to-value ratio of 75% for first properties and 65% for subsequent properties. The process involves pre-approval, property valuation, final approval, and signing the mortgage agreement.",
    },
    {
      question: "Are there property taxes in Dubai?",
      answer:
        "Dubai does not impose property taxes or capital gains taxes, making it an attractive investment destination. However, there are service charges for maintenance of common areas in apartment buildings and communities.",
    },
    {
      question: "What is the process for buying off-plan property in Dubai?",
      answer:
        "Buying off-plan involves selecting a property, signing a sale and purchase agreement, making payments according to the developer's payment plan, and receiving the property upon completion. All off-plan projects must be registered with the Dubai Land Department.",
    },
    {
      question: "How long does the property purchase process take in Dubai?",
      answer:
        "For ready properties, the process typically takes 2-4 weeks from offer acceptance to transfer of ownership. Off-plan properties follow the developer's construction and payment schedule, which can range from 1-5 years.",
    },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[80vh] bg-black text-white">
        <Image
          src="/placeholder.svg?height=800&width=1500&text=Dubai+Property+Guide"
          alt="Dubai Real Estate Buyer's Guide - Comprehensive Information for Property Investors"
          fill
          priority
          className="object-cover opacity-70"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="container-custom text-center">
            <h1 className="heading-xl mb-4">Dubai Real Estate Buyer's Guide</h1>
            <p className="text-xl mb-0 max-w-2xl mx-auto">
              Everything you need to know about buying property in Dubai
            </p>
          </div>
        </div>
      </section>

      {/* Guide Overview */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-lg mb-6">
                Your Complete Guide to Dubai Real Estate
              </h2>
              <p className="text-muted-foreground mb-6">
                Navigating Dubai's luxury property market can be complex,
                especially for international buyers. Our comprehensive guide
                covers everything you need to know about buying property in
                Dubai, from legal requirements to financing options.
              </p>
              <p className="text-muted-foreground mb-6">
                Whether you're looking for a family home, a vacation property,
                or an investment opportunity, this guide will help you make
                informed decisions and navigate the Dubai real estate market
                with confidence.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild className="bg-black hover:bg-black/90">
                  <Link href="#buying-process">Explore the Guide</Link>
                </Button>
              </div>
            </div>
            <div className="relative h-[500px] rounded-md overflow-hidden">
              <Image
                src="/images/guidence.jpg?height=800&width=600&text=Dubai+Real+Estate+Guide"
                alt="Dubai Real Estate Buyer's Guide - Comprehensive Information for Property Investors"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Buying Process */}
      <section id="buying-process" className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title">The Dubai Property Buying Process</h2>
            <p className="section-subtitle">
              A step-by-step guide to purchasing property in Dubai
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              <div className="flex items-start">
                <div className="flex-shrink-0 h-12 w-12 rounded-full bg-black text-white flex items-center justify-center mr-6 text-xl font-medium">
                  1
                </div>
                <div>
                  <h3 className="text-xl font-serif font-medium mb-2">
                    Property Selection
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Begin by identifying your requirements, budget, and
                    preferred locations. Work with a reputable real estate agent
                    who specializes in Dubai's luxury market to find properties
                    that match your criteria.
                  </p>
                  <div className="bg-white p-4 rounded-md">
                    <h4 className="font-medium mb-2">Key Considerations:</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li className="flex items-start">
                        <Check className="h-4 w-4 mr-2 text-black flex-shrink-0 mt-0.5" />
                        <span>Determine your budget and financing options</span>
                      </li>
                      <li className="flex items-start">
                        <Check className="h-4 w-4 mr-2 text-black flex-shrink-0 mt-0.5" />
                        <span>
                          Research Dubai neighborhoods and property types
                        </span>
                      </li>
                      <li className="flex items-start">
                        <Check className="h-4 w-4 mr-2 text-black flex-shrink-0 mt-0.5" />
                        <span>
                          Consider lifestyle factors, amenities, and proximity
                          to key locations
                        </span>
                      </li>
                      <li className="flex items-start">
                        <Check className="h-4 w-4 mr-2 text-black flex-shrink-0 mt-0.5" />
                        <span>
                          Decide between ready properties and off-plan
                          developments
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 h-12 w-12 rounded-full bg-black text-white flex items-center justify-center mr-6 text-xl font-medium">
                  2
                </div>
                <div>
                  <h3 className="text-xl font-serif font-medium mb-2">
                    Property Viewing and Offer
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Visit shortlisted properties and conduct thorough
                    inspections. Once you've found your ideal property, submit
                    an offer through your real estate agent, who will negotiate
                    on your behalf.
                  </p>
                  <div className="bg-white p-4 rounded-md">
                    <h4 className="font-medium mb-2">Key Considerations:</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li className="flex items-start">
                        <Check className="h-4 w-4 mr-2 text-black flex-shrink-0 mt-0.5" />
                        <span>
                          Inspect the property thoroughly, checking for any
                          issues
                        </span>
                      </li>
                      <li className="flex items-start">
                        <Check className="h-4 w-4 mr-2 text-black flex-shrink-0 mt-0.5" />
                        <span>
                          Research comparable property prices in the area
                        </span>
                      </li>
                      <li className="flex items-start">
                        <Check className="h-4 w-4 mr-2 text-black flex-shrink-0 mt-0.5" />
                        <span>
                          Submit a formal offer with terms and conditions
                        </span>
                      </li>
                      <li className="flex items-start">
                        <Check className="h-4 w-4 mr-2 text-black flex-shrink-0 mt-0.5" />
                        <span>
                          Negotiate price, payment terms, and completion date
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 h-12 w-12 rounded-full bg-black text-white flex items-center justify-center mr-6 text-xl font-medium">
                  3
                </div>
                <div>
                  <h3 className="text-xl font-serif font-medium mb-2">
                    Reservation and Deposit
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Once your offer is accepted, you'll sign a reservation
                    agreement or memorandum of understanding (MOU) and pay a
                    deposit (typically 10%) to secure the property.
                  </p>
                  <div className="bg-white p-4 rounded-md">
                    <h4 className="font-medium mb-2">Key Considerations:</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li className="flex items-start">
                        <Check className="h-4 w-4 mr-2 text-black flex-shrink-0 mt-0.5" />
                        <span>
                          Review the reservation agreement carefully before
                          signing
                        </span>
                      </li>
                      <li className="flex items-start">
                        <Check className="h-4 w-4 mr-2 text-black flex-shrink-0 mt-0.5" />
                        <span>
                          Pay the deposit via bank transfer or manager's check
                        </span>
                      </li>
                      <li className="flex items-start">
                        <Check className="h-4 w-4 mr-2 text-black flex-shrink-0 mt-0.5" />
                        <span>
                          Ensure the deposit is held in an escrow account if
                          possible
                        </span>
                      </li>
                      <li className="flex items-start">
                        <Check className="h-4 w-4 mr-2 text-black flex-shrink-0 mt-0.5" />
                        <span>
                          Understand the terms for deposit refund or forfeiture
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 h-12 w-12 rounded-full bg-black text-white flex items-center justify-center mr-6 text-xl font-medium">
                  4
                </div>
                <div>
                  <h3 className="text-xl font-serif font-medium mb-2">
                    Sale Agreement and Due Diligence
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    A formal sale and purchase agreement (SPA) is prepared, and
                    due diligence is conducted to verify the property's legal
                    status, ownership, and any encumbrances.
                  </p>
                  <div className="bg-white p-4 rounded-md">
                    <h4 className="font-medium mb-2">Key Considerations:</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li className="flex items-start">
                        <Check className="h-4 w-4 mr-2 text-black flex-shrink-0 mt-0.5" />
                        <span>
                          Have a lawyer review the sale agreement before signing
                        </span>
                      </li>
                      <li className="flex items-start">
                        <Check className="h-4 w-4 mr-2 text-black flex-shrink-0 mt-0.5" />
                        <span>
                          Verify the seller's ownership and authority to sell
                        </span>
                      </li>
                      <li className="flex items-start">
                        <Check className="h-4 w-4 mr-2 text-black flex-shrink-0 mt-0.5" />
                        <span>
                          Check for any mortgages, liens, or encumbrances on the
                          property
                        </span>
                      </li>
                      <li className="flex items-start">
                        <Check className="h-4 w-4 mr-2 text-black flex-shrink-0 mt-0.5" />
                        <span>
                          Confirm all terms and conditions are clearly stated
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 h-12 w-12 rounded-full bg-black text-white flex items-center justify-center mr-6 text-xl font-medium">
                  5
                </div>
                <div>
                  <h3 className="text-xl font-serif font-medium mb-2">
                    Payment and Transfer
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    The final payment is made according to the agreed terms, and
                    ownership is transferred at the Dubai Land Department
                    through a process called property registration.
                  </p>
                  <div className="bg-white p-4 rounded-md">
                    <h4 className="font-medium mb-2">Key Considerations:</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li className="flex items-start">
                        <Check className="h-4 w-4 mr-2 text-black flex-shrink-0 mt-0.5" />
                        <span>
                          Arrange for the final payment method (bank transfer,
                          manager's check)
                        </span>
                      </li>
                      <li className="flex items-start">
                        <Check className="h-4 w-4 mr-2 text-black flex-shrink-0 mt-0.5" />
                        <span>
                          Pay the 4% transfer fee to the Dubai Land Department
                        </span>
                      </li>
                      <li className="flex items-start">
                        <Check className="h-4 w-4 mr-2 text-black flex-shrink-0 mt-0.5" />
                        <span>Complete the property registration process</span>
                      </li>
                      <li className="flex items-start">
                        <Check className="h-4 w-4 mr-2 text-black flex-shrink-0 mt-0.5" />
                        <span>
                          Receive the title deed and property ownership
                          certificate
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section-padding">
        <div className="container-custom">
          <SectionHeading
            title="Frequently Asked Questions"
            description="Common questions about buying property in Dubai"
            center
          />

          <div className="max-w-4xl mx-auto">
            <Accordion type="single" collapsible className="w-full">
              {faqItems.map((item, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left font-medium">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-lg mb-6">Need Expert Guidance?</h2>
              <p className="text-muted-foreground mb-6">
                Our team of Dubai real estate experts is ready to guide you
                through every step of the property buying process. Contact us
                for personalized advice tailored to your specific needs.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <Check className="h-5 w-5 mr-2 text-primary flex-shrink-0" />
                  <span>
                    Personalized property search based on your requirements
                  </span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 mr-2 text-primary flex-shrink-0" />
                  <span>Expert guidance on legal and financial aspects</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 mr-2 text-primary flex-shrink-0" />
                  <span>Support throughout the entire buying process</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 mr-2 text-primary flex-shrink-0" />
                  <span>
                    Post-purchase services including property management
                  </span>
                </li>
              </ul>
              <Button asChild size="lg">
                <Link href="/contact">
                  Contact Our Experts <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <EnquiryForm
              title="Request More Information"
              description="Fill out the form below and our team will send you our comprehensive Dubai Real Estate Guide."
            />
          </div>
        </div>
      </section>

      <FloatingEnquiryButton />
      <ChatBot />
    </div>
  );
}
