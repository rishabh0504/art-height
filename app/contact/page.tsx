import type { Metadata } from "next";
import Image from "next/image";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { EnquiryForm } from "@/components/enquiry-form";
import { GoogleMapFallback } from "@/components/google-map";
import { SocialLinks } from "@/components/social-links";
import MapEmbed from "@/components/map-embed";
import { FloatingEnquiryButton } from "@/components/floating-enquiry-button";
import ChatBot from "@/components/chat-bot";

export const metadata: Metadata = {
  title: "Contact Art Heights | Dubai Luxury Real Estate Brokerage",
  description:
    "Contact Art Heights Real Estate for expert assistance with buying, selling, or investing in Dubai's luxury property market. Our team is ready to help you.",
  keywords:
    "contact Art Heights, Dubai real estate agent, luxury property broker Dubai, Dubai property consultant, real estate agency Dubai",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      {/* <section className="relative h-[80vh] bg-black text-white">
        <Image
          src="/images/contact-us.jpg?height=200&width=1500&text=Contact+Us"
          alt="Contact Art Heights - Dubai Luxury Real Estate Brokerage"
          fill
          priority
          className="object-cover opacity-70"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="container-custom text-center">
            <h1 className="heading-xl mb-4">Contact Us</h1>
            <p className="text-xl mb-0 max-w-2xl mx-auto">
              Our team of Dubai real estate experts is ready to assist you
            </p>
          </div>
        </div>
      </section> */}

      {/* Contact Form and Info */}
      <section className="mt-1">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className="md:col-span-1">
              <Card>
                <CardHeader>
                  <CardTitle>Get in Touch</CardTitle>
                  <CardDescription>
                    Our team of Dubai real estate experts is ready to assist you
                    with all your property needs. Contact us today to schedule a
                    consultation.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="flex items-start">
                      <div className="flex-shrink-0 h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center mr-4">
                        <MapPin className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-medium mb-1">Our Office</h3>
                        <p className="text-muted-foreground text-sm">
                          302, Al Ameri Tower, Barsha Heights (Tecom)
                          <br />
                          Dubai, United Arab Emirates
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="flex-shrink-0 h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center mr-4">
                        <Phone className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-medium mb-1">Phone</h3>
                        <p className="text-muted-foreground text-sm">
                          <a
                            href="(04) 834 0786"
                            className="hover:text-primary"
                          >
                            (04) 834 0786
                          </a>
                          <br />
                          <a
                            href="tel:+971545377757"
                            className="hover:text-primary"
                          >
                           +971 545377757
                          </a>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="flex-shrink-0 h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center mr-4">
                        <Mail className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-medium mb-1">Email</h3>
                        <p className="text-muted-foreground text-sm">
                          <a
                            href="mailto:info@art-heights.com"
                            className="hover:text-primary"
                          >
                            info@art-heights.com
                          </a>
                          <br />
                          <a
                            href="mailto:sales@art-heights.com"
                            className="hover:text-primary"
                          >
                            admin@art-heights.com
                          </a>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="flex-shrink-0 h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center mr-4">
                        <Clock className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-medium mb-1">Working Hours</h3>
                        <p className="text-muted-foreground text-sm">
                          Monday - Saturday: 9:00 AM - 8:00 PM
                          <br />
                          Sunday: By appointment only
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8">
                    <h3 className="font-medium mb-3">Follow Us</h3>
                    <SocialLinks variant="circle" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="md:col-span-2">
              <EnquiryForm
                title="Send Us a Message"
                description="Fill out the form below and our team will get back to you shortly."
              />
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="py-12">
        <div className="container-custom">
          <SectionHeading
            title="Visit Our Office"
            description="We're conveniently located in the heart of Dubai"
            center
          />
          <Card className="overflow-hidden">
            {/* <GoogleMapFallback height="500px" /> */}
            <MapEmbed />
          </Card>
        </div>

        <FloatingEnquiryButton />
        <ChatBot />
      </section>
    </>
  );
}
