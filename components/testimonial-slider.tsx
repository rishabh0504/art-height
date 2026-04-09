"use client"

import { useState, useEffect, useCallback } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"

const testimonials = [
  {
    id: 1,
    quote:
      "Art Heights helped us find our dream home in Palm Jumeirah. Their knowledge of the Dubai luxury market is unparalleled, and their attention to detail made the entire process seamless.",
    author: "Sarah & Michael Johnson",
    position: "Palm Jumeirah",
    avatar: "/placeholder.svg?height=100&width=100",
    rating: 5,
  },
  {
    id: 2,
    quote:
      "As an international investor, I needed a team I could trust to manage my Dubai property portfolio. Art Heights has exceeded my expectations with their professionalism and market insights.",
    author: "David Chen",
    position: "International Investor",
    avatar: "/placeholder.svg?height=100&width=100",
    rating: 5,
  },
  {
    id: 3,
    quote:
      "The team at Art Heights went above and beyond to sell our property at the best possible price. Their marketing strategy and negotiation skills are exceptional.",
    author: "Emma Thompson",
    position: "Property Seller",
    avatar: "/placeholder.svg?height=100&width=100",
    rating: 5,
  },
]

export default function TestimonialSlider() {
  const [current, setCurrent] = useState(0)
  const [autoplay, setAutoplay] = useState(true)

  const next = useCallback(() => {
    setCurrent((current) => (current === testimonials.length - 1 ? 0 : current + 1))
  }, [])

  const prev = useCallback(() => {
    setCurrent((current) => (current === 0 ? testimonials.length - 1 : current - 1))
  }, [])

  useEffect(() => {
    if (!autoplay) return

    const interval = setInterval(next, 5000)
    return () => clearInterval(interval)
  }, [autoplay, next])

  return (
    <div className="relative mx-auto max-w-4xl overflow-hidden py-12">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center px-4 text-center md:px-0"
        >
          <div className="mb-6 flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-4 border-gray-200">
            <Image
              src={testimonials[current].avatar || "/placeholder.svg"}
              alt={testimonials[current].author}
              width={80}
              height={80}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="mb-6 flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-5 w-5 ${
                  i < testimonials[current].rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                }`}
              />
            ))}
          </div>

          <blockquote className="mb-6 text-xl font-medium italic md:text-2xl">
            "{testimonials[current].quote}"
          </blockquote>

          <div>
            <p className="text-lg font-bold">{testimonials[current].author}</p>
            <p className="text-gray-500">{testimonials[current].position}</p>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="absolute left-0 top-1/2 flex -translate-y-1/2 justify-between px-4 md:w-full">
        <button
          onClick={() => {
            prev()
            setAutoplay(false)
          }}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md transition-all hover:bg-gray-100"
          aria-label="Previous testimonial"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <button
          onClick={() => {
            next()
            setAutoplay(false)
          }}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md transition-all hover:bg-gray-100"
          aria-label="Next testimonial"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div className="mt-8 flex justify-center gap-2">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setCurrent(index)
              setAutoplay(false)
            }}
            className={`h-2 w-2 rounded-full transition-all ${current === index ? "w-6 bg-black" : "bg-gray-300"}`}
            aria-label={`Go to testimonial ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

