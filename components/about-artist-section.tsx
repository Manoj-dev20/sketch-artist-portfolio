"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function AboutArtistSection() {
  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.1 })
  const [completedWorks, setCompletedWorks] = useState(0)
  const [yearsExperience, setYearsExperience] = useState(0)
  const [happyCustomers, setHappyCustomers] = useState(0)
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    if (isVisible && !hasAnimated) {
      setHasAnimated(true)
      animateCounter(setCompletedWorks, 20, 2000)
      animateCounter(setYearsExperience, 2, 1500)
      animateCounter(setHappyCustomers, 10, 1800)
    }
  }, [isVisible, hasAnimated])

  const animateCounter = (setter: (value: number) => void, target: number, duration: number) => {
    let start = 0
    const increment = target / (duration / 16) // 60fps
    const timer = setInterval(() => {
      start += increment
      if (start >= target) {
        setter(target)
        clearInterval(timer)
      } else {
        setter(Math.floor(start))
      }
    }, 16)
  }

  return (
    <section
      ref={sectionRef}
      className="py-20 px-4 bg-gradient-to-br from-gray-50/80 via-white/90 to-gray-100/80 backdrop-blur-sm"
    >
      <div className="max-w-6xl mx-auto">
        <div className={`text-center mb-16 scroll-animate slide-up ${isVisible ? "animate" : ""}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">About the Artist</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto text-pretty leading-relaxed">
            Meet the creative mind behind these stunning pencil sketches.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          <div className={`lg:w-1/2 scroll-animate slide-left ${isVisible ? "animate" : ""}`}>
            <Card className="glass-card border-2 border-gray-200/50 hover:border-gray-300/50 transition-all duration-500 overflow-hidden shadow-2xl">
              <CardContent className="p-0">
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src="/manoj-artist-photo.jpeg"
                    alt="Manoj - Portrait Artist"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className={`lg:w-1/2 scroll-animate slide-right ${isVisible ? "animate" : ""}`}>
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Manoj</h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                With 2 years of dedicated experience in portrait artistry, I specialize in creating lifelike pencil
                sketches that capture the essence and emotion of my subjects. My passion for detail and dedication to
                craftsmanship ensures each piece tells a unique story.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                I believe that every face has a story to tell, and through my art, I aim to preserve those precious
                moments and memories that matter most to you. From family portraits to beloved pets, each commission is
                approached with care, precision, and artistic vision.
              </p>

              <div className="grid grid-cols-3 gap-4 mt-8">
                <div className="text-center p-4 bg-gradient-to-br from-white/90 to-gray-50/90 rounded-xl border border-gray-200/50 shadow-lg backdrop-blur-sm hover:shadow-xl transition-all duration-300">
                  <div className={`text-3xl font-bold text-gray-900 mb-2 ${hasAnimated ? "counter-animate" : ""}`}>
                    {completedWorks}+
                  </div>
                  <div className="text-gray-600 font-medium text-sm">Artworks</div>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-white/90 to-gray-50/90 rounded-xl border border-gray-200/50 shadow-lg backdrop-blur-sm hover:shadow-xl transition-all duration-300">
                  <div className={`text-3xl font-bold text-gray-900 mb-2 ${hasAnimated ? "counter-animate" : ""}`}>
                    {yearsExperience}+
                  </div>
                  <div className="text-gray-600 font-medium text-sm">Years Experience</div>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-white/90 to-gray-50/90 rounded-xl border border-gray-200/50 shadow-lg backdrop-blur-sm hover:shadow-xl transition-all duration-300">
                  <div className={`text-3xl font-bold text-gray-900 mb-2 ${hasAnimated ? "counter-animate" : ""}`}>
                    {happyCustomers}+
                  </div>
                  <div className="text-gray-600 font-medium text-sm">Happy Customers</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
