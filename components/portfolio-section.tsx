"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import Link from "next/link"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

interface Artwork {
  id: number
  title: string
  description: string
  year: string
  size: string
  medium: string
  imageUrl: string
}

const artworks: Artwork[] = [
  {
    id: 1,
    title: "Pooja Hegde",
    description: "Radiant smile captured with intricate jewelry details",
    year: "2024",
    size: '14" x 18"',
    medium: "Graphite on paper",
    imageUrl: "/smiling-woman-earrings.webp",
  },
  {
    id: 2,
    title: "Kalyani Priyadarshan",
    description: "Stunning bridal portrait with elaborate traditional attire",
    year: "2024",
    size: '16" x 20"',
    medium: "Graphite on paper",
    imageUrl: "/woman-saree-jewelry.jpeg",
  },
  {
    id: 3,
    title: "Puneeth Rajkumar",
    description: "Friendly portrait with natural warmth and charm",
    year: "2024",
    size: '12" x 16"',
    medium: "Graphite on paper",
    imageUrl: "/man-checkered-shirt.webp",
  },
  {
    id: 4,
    title: "Aamir Khan",
    description: "Classic portrait with timeless hat and subtle expression",
    year: "2024",
    size: '12" x 16"',
    medium: "Graphite on paper",
    imageUrl: "/man-with-hat.jpeg",
  },
  {
    id: 5,
    title: "Hrithik Roshan",
    description: "Natural and relaxed portrait with genuine happiness",
    year: "2024",
    size: '11" x 14"',
    medium: "Graphite on paper",
    imageUrl: "/young-man-casual.png",
  },
  {
    id: 6,
    title: "Sudeep",
    description: "Intense portrait showcasing depth and personality",
    year: "2024",
    size: '12" x 16"',
    medium: "Graphite on paper",
    imageUrl: "/bearded-man-portrait.png",
  },
  {
    id: 7,
    title: "Aishwarya Rai",
    description: "Elegant portrait featuring traditional Indian jewelry and grace",
    year: "2024",
    size: '14" x 18"',
    medium: "Graphite on paper",
    imageUrl: "/woman-traditional-jewelry.png",
  },
  {
    id: 8,
    title: "Sushant Singh Rajput",
    description: "A vibrant portrait capturing youthful energy and genuine smile",
    year: "2024",
    size: '12" x 16"',
    medium: "Graphite on paper",
    imageUrl: "/young-man-portrait.png",
  },
]

export function PortfolioSection() {
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null)
  const [currentIndex, setCurrentIndex] = useState(0)

  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.1 })

  const displayedArtworks = artworks.slice(0, 4)

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (selectedArtwork) {
        if (event.key === "Escape") {
          closeLightbox()
        } else if (event.key === "ArrowLeft") {
          prevArtwork()
        } else if (event.key === "ArrowRight") {
          nextArtwork()
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [selectedArtwork, currentIndex])

  const openLightbox = (artwork: Artwork) => {
    setSelectedArtwork(artwork)
    setCurrentIndex(artworks.findIndex((a) => a.id === artwork.id))
  }

  const closeLightbox = () => {
    setSelectedArtwork(null)
  }

  const nextArtwork = () => {
    const nextIndex = (currentIndex + 1) % artworks.length
    setCurrentIndex(nextIndex)
    setSelectedArtwork(artworks[nextIndex])
  }

  const prevArtwork = () => {
    const prevIndex = (currentIndex - 1 + artworks.length) % artworks.length
    setCurrentIndex(prevIndex)
    setSelectedArtwork(artworks[prevIndex])
  }

  return (
    <section ref={sectionRef} className="py-20 px-4 bg-gradient-muted">
      <div className="max-w-6xl mx-auto">
        <div className={`text-center mb-16 scroll-animate slide-up ${isVisible ? "animate" : ""}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 tracking-tight">Portfolio</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Explore a collection of custom pencil sketches, each telling a unique story through detailed artistry.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {displayedArtworks.map((artwork, index) => (
            <Card
              key={artwork.id}
              className={`cursor-pointer hover:shadow-2xl transition-all duration-700 glass-card border-2 border-transparent hover:border-primary/20 hover:-translate-y-3 hover:scale-105 scroll-animate ${
                index % 2 === 0 ? "slide-left-far" : "slide-right-far"
              } ${isVisible ? "animate" : ""}`}
              style={{
                transitionDelay: isVisible ? `${index * 0.15}s` : "0s",
              }}
              onClick={() => openLightbox(artwork)}
            >
              <CardContent className="p-0">
                <div className="aspect-[3/4] overflow-hidden rounded-t-lg">
                  <img
                    src={artwork.imageUrl || "/placeholder.svg"}
                    alt={artwork.title}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-700 grayscale hover:grayscale-0"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-card-foreground text-base md:text-lg mb-2">{artwork.title}</h3>
                  <p className="text-sm md:text-base text-muted-foreground">{artwork.medium}</p>
                  <p className="text-xs md:text-sm text-muted-foreground">{artwork.year}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/gallery">
            <Button
              size="lg"
              className="bg-gradient-to-r from-gray-900 to-gray-700 hover:from-gray-800 hover:to-gray-600 text-white px-8 py-3 rounded-full transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
            >
              See More Artworks
            </Button>
          </Link>
        </div>

        {selectedArtwork && (
          <div
            className="fixed inset-0 bg-gradient-to-br from-white via-gray-100 to-gray-300 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in-scale"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                closeLightbox()
              }
            }}
          >
            <div className="relative max-w-5xl max-h-[90vh] w-full">
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-4 right-4 z-10 bg-black/80 hover:bg-black text-white rounded-full transition-all duration-300 hover:scale-110 shadow-lg"
                onClick={closeLightbox}
              >
                <X className="h-6 w-6" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-black/80 hover:bg-black text-white rounded-full transition-all duration-300 hover:scale-110 shadow-lg"
                onClick={prevArtwork}
              >
                <ChevronLeft className="h-6 w-6" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-black/80 hover:bg-black text-white rounded-full transition-all duration-300 hover:scale-110 shadow-lg"
                onClick={nextArtwork}
              >
                <ChevronRight className="h-6 w-6" />
              </Button>

              <div className="bg-white/95 backdrop-blur-md rounded-2xl overflow-hidden shadow-2xl border border-gray-200">
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-2/3">
                    <img
                      src={selectedArtwork.imageUrl || "/placeholder.svg"}
                      alt={selectedArtwork.title}
                      className="w-full h-auto max-h-[60vh] object-contain"
                    />
                  </div>
                  <div className="md:w-1/3 p-8 bg-gradient-to-b from-gray-50 to-white">
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">{selectedArtwork.title}</h3>
                    <p className="text-gray-700 mb-6 text-lg leading-relaxed">{selectedArtwork.description}</p>
                    <div className="space-y-3 text-base">
                      <p className="flex justify-between">
                        <span className="font-semibold text-gray-900">Year:</span>
                        <span className="text-gray-600">{selectedArtwork.year}</span>
                      </p>
                      <p className="flex justify-between">
                        <span className="font-semibold text-gray-900">Size:</span>
                        <span className="text-gray-600">{selectedArtwork.size}</span>
                      </p>
                      <p className="flex justify-between">
                        <span className="font-semibold text-gray-900">Medium:</span>
                        <span className="text-gray-600">{selectedArtwork.medium}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export { artworks }
