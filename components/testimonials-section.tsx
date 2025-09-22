"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

interface Testimonial {
  id: number
  name: string
  initials: string
  review: string
  rating: number
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    initials: "SJ",
    review: "Absolutely stunning work! The portrait captured my daughter's personality perfectly.",
    rating: 5,
  },
  {
    id: 2,
    name: "Michael Chen",
    initials: "MC",
    review: "Professional service and incredible attention to detail. Highly recommended!",
    rating: 5,
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    initials: "ER",
    review: "The wedding portrait exceeded our expectations. A beautiful keepsake forever.",
    rating: 5,
  },
]

export function TestimonialsSection() {
  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.1 })

  return (
    <section ref={sectionRef} className="py-20 px-4 bg-gradient-muted">
      <div className="max-w-5xl mx-auto">
        <div className={`text-center mb-16 scroll-animate slide-up ${isVisible ? "animate" : ""}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 tracking-tight">What Clients Say</h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Hear from satisfied customers who've commissioned custom sketches
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={testimonial.id}
              className={`bg-gradient-card border-2 border-transparent hover:border-primary/20 hover:shadow-xl transition-all duration-500 hover:-translate-y-1 scroll-animate ${
                index % 2 === 0 ? "slide-left" : "slide-right"
              } ${isVisible ? "animate" : ""}`}
              style={{
                transitionDelay: isVisible ? `${index * 0.2}s` : "0s",
              }}
            >
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <div className="w-14 h-14 bg-gradient-primary rounded-full flex items-center justify-center mr-4 border-2 border-primary/20">
                    <span className="text-primary-foreground font-bold text-lg">{testimonial.initials}</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-card-foreground text-lg">{testimonial.name}</h4>
                    <div className="flex mt-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-muted-foreground text-pretty text-lg leading-relaxed">"{testimonial.review}"</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
