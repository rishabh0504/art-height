"use client";

import { useState } from "react";
import TestimonialCard from "./testimonial-card";
import { Button } from "./ui/button";
import { SectionHeading } from "./ui/section-heading";
// Client testimonials with specific Dubai references
const testimonials = [
  {
    quote:
      "My expereince with rajan was great. He pitched best options and also helped great options from developer and facilitated the deal. Highly reccomended",
    author: "Amit Anandani",
    rating: 5,
    link: 'https://maps.app.goo.gl/CtE743K7cDvmpp2t9',
  },
  {
    quote:
      "Very professional & supportive team .Trustworthy and would recommend them to anyone",
    author: "Ronald Alves",
    link: "https://maps.app.goo.gl/12WmhZ1kZvAWTxaAA",
    rating: 5,
  },
  {
    quote:
      "I bought a property with the help of art heights and they have provided an end to end service for me and helped me to make my purchase journey really swift. The confidence they built with their clients is commendable. I highly recommend them if anyone is looking to buy a property in Dubai.",
    author: "Sachin Sharma",
    link: "https://maps.app.goo.gl/2wsd88VUdCkrdP3s9",
    rating: 5,
  },
  {
    quote:
      "I would highly recommend ART Heights for buying Property in Dubai. I had bestest experience with Mr. Rajan Tiwari & Harmeet kaur for guiding with transperacy and exclusive payment Plans. Looking forward to buy again. Thankyou for the kindest services. 🙏",
    author: "Priscillar Ngendo",
    link: "https://maps.app.goo.gl/uTZJzrZx8T3vKKw99",
    rating: 5,
  },
  {
    quote:
      "I had an exceptional experience working with Art Heights specially Malik in Dubai. From start to finish, their team was professional, knowledgeable, and incredibly helpful. They understood exactly what I was looking for and provided a selection of high-quality properties that matched my needs perfectly.",
    author: "Islamuddin Aga",
    link: "https://maps.app.goo.gl/vKsqvTcZ2eNzjLhAA",
    rating: 5,
  },
];
export const Testimonials = () => {
  const [readMoreButtonClicked, setReadMoreButtonClicked] = useState(false)
  return (
    <section className="section-padding bg-secondary">
      <div className="container-custom">
        <SectionHeading
          title="What Our Clients Say"
          description="Hear from international clients who have successfully navigated Dubai's luxury real estate market with our expertise."
          center
        />

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.filter((_, index) => readMoreButtonClicked ? true : index < 3).map((testimonial, index) => (
            <TestimonialCard
              key={index}
              quote={testimonial.quote}
              author={testimonial.author}
              link={testimonial.link}
              rating={testimonial.rating}
            />
          ))}
        </div>

        <div className="mt-12 text-center">
          {!readMoreButtonClicked && <Button variant="outline" size="lg" onClick={() => setReadMoreButtonClicked(true)}>
            Read More Client Success Stories
          </Button>}
        </div>
      </div>
    </section>
  );
};
