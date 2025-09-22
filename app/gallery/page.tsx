"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Home, X, ChevronLeft, ChevronRight } from "lucide-react"
import Link from "next/link"
import { artworks } from "@/components/portfolio-section"

export default function GalleryPage() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [selectedArtwork, setSelectedArtwork] = useState<number | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
          }
        })
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedArtwork === null) return

      if (e.key === "Escape") {
        setSelectedArtwork(null)
      } else if (e.key === "ArrowLeft") {
        setSelectedArtwork((prev) => (prev === null ? null : prev > 0 ? prev - 1 : artworks.length - 1))
      } else if (e.key === "ArrowRight") {
        setSelectedArtwork((prev) => (prev === null ? null : prev < artworks.length - 1 ? prev + 1 : 0))
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [selectedArtwork])

  const nextArtwork = () => {
    setSelectedArtwork((prev) => (prev === null ? null : prev < artworks.length - 1 ? prev + 1 : 0))
  }

  const prevArtwork = () => {
    setSelectedArtwork((prev) => (prev === null ? null : prev > 0 ? prev - 1 : artworks.length - 1))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <header className="glass-card border-b border-gray-200/50 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <Link href="/">
              <Button
                variant="outline"
                className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-gray-900 to-gray-700 text-white border-gray-600 hover:from-gray-800 hover:to-gray-600 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl rounded-full p-0"
              >
                <Home className="h-5 w-5" />
              </Button>
            </Link>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Complete Gallery</h1>
            <div className="w-12"></div> {/* Reduced spacer width for centered layout */}
          </div>
        </div>
      </header>

      {/* Gallery Section */}
      <section ref={sectionRef} className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className={`text-center mb-16 scroll-animate slide-up ${isVisible ? "animate" : ""}`}>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">All Artworks</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto text-pretty leading-relaxed">
              Browse through the complete collection of custom pencil sketches and portraits.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
            {artworks.map((artwork, index) => (
              <Card
                key={artwork.id}
                className={`hover:shadow-xl transition-all duration-500 glass-card border-2 border-transparent hover:border-gray-300/50 hover:-translate-y-2 hover:scale-105 cursor-pointer scroll-animate ${
                  index % 2 === 0 ? "slide-left-far" : "slide-right-far"
                } ${isVisible ? "animate" : ""}`}
                style={{
                  transitionDelay: isVisible ? `${index * 0.1}s` : "0s",
                }}
                onClick={() => setSelectedArtwork(index)}
              >
                <CardContent className="p-0">
                  <div className="aspect-[3/4] overflow-hidden rounded-t-lg">
                    <img
                      src={artwork.imageUrl || "/placeholder.svg"}
                      alt={artwork.title}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500 grayscale hover:grayscale-0"
                    />
                  </div>
                  <div className="p-3">
                    <h3 className="font-bold text-gray-900 text-xs md:text-sm mb-1 line-clamp-2">{artwork.title}</h3>
                    <p className="text-xs text-gray-600">{artwork.medium}</p>
                    <p className="text-xs text-gray-500">{artwork.year}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {selectedArtwork !== null && (
        <div
          className="fixed inset-0 bg-gradient-to-br from-white/95 to-gray-100/95 backdrop-blur-md z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedArtwork(null)}
        >
          <div className="relative max-w-4xl w-full max-h-[90vh] glass-card rounded-2xl overflow-hidden shadow-2xl border border-gray-200/50">
            {/* Close Button */}
            <Button
              onClick={() => setSelectedArtwork(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-gray-900/80 hover:bg-gray-800 text-white border-0 shadow-lg hover:scale-110 transition-all duration-200"
              size="sm"
            >
              <X className="h-5 w-5" />
            </Button>

            {/* Navigation Buttons */}
            <Button
              onClick={(e) => {
                e.stopPropagation()
                prevArtwork()
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-gray-900/80 hover:bg-gray-800 text-white border-0 shadow-lg hover:scale-110 transition-all duration-200"
              size="sm"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>

            <Button
              onClick={(e) => {
                e.stopPropagation()
                nextArtwork()
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-gray-900/80 hover:bg-gray-800 text-white border-0 shadow-lg hover:scale-110 transition-all duration-200"
              size="sm"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>

            <div className="flex flex-col md:flex-row h-full" onClick={(e) => e.stopPropagation()}>
              {/* Image */}
              <div className="flex-1 flex items-center justify-center p-6 bg-gradient-to-br from-gray-50 to-white">
                <img
                  src={artworks[selectedArtwork].imageUrl || "/placeholder.svg"}
                  alt={artworks[selectedArtwork].title}
                  className="max-w-full max-h-full object-contain rounded-lg shadow-lg"
                />
              </div>

              {/* Description */}
              <div className="md:w-80 p-6 bg-gradient-to-br from-white to-gray-50 border-t md:border-t-0 md:border-l border-gray-200/50">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{artworks[selectedArtwork].title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{artworks[selectedArtwork].description}</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Year:</span>
                    <span className="text-gray-900 font-medium">{artworks[selectedArtwork].year}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Medium:</span>
                    <span className="text-gray-900 font-medium">{artworks[selectedArtwork].medium}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Size:</span>
                    <span className="text-gray-900 font-medium">{artworks[selectedArtwork].size}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
