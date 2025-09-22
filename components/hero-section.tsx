import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"

export function HeroSection() {
  const whatsappNumber = "919740032030" // Replace with actual WhatsApp number
  const whatsappMessage = "Hi! I'm interested in commissioning a pencil sketch."
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="/artistic-pencil-sketch-banner.jpg"
          alt="Artistic pencil sketch background"
          className="w-full h-full object-cover grayscale transition-all duration-1000 hover:grayscale-0"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center px-4 py-16 text-center">
        <div className="mb-8">
          <div className="w-36 h-36 mx-auto mb-6 bg-white/95 backdrop-blur-md rounded-full flex items-center justify-center shadow-2xl border-2 border-white/30 hover:scale-110 transition-all duration-500 overflow-hidden">
            <img src="/manoj-art-logo.jpg" alt="Manoj Art Logo" className="w-full h-full object-cover rounded-full" />
          </div>
        </div>

        <div className="max-w-4xl mx-auto mb-12">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 text-balance tracking-tight">
            Capturing Life Through Pencil
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 font-medium">Explore the Artistry</p>
          <p className="text-lg text-white/80 max-w-2xl mx-auto text-pretty leading-relaxed">
            Bringing your memories to life through detailed pencil sketches. Each portrait is carefully crafted to
            capture the essence and emotion of your special moments with modern artistic flair.
          </p>
        </div>

        <div>
          <Button
            size="lg"
            className="bg-white text-black hover:bg-gray-100 px-12 py-6 text-lg font-semibold shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105 hover:-translate-y-1 rounded-full border-2 border-white/20"
            asChild
          >
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-3 h-6 w-6" />
              Commission Your Sketch
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
