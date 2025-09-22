"use client"

import { Instagram, Mail, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function SocialFooter() {
  const { ref: footerRef, isVisible } = useScrollAnimation({ threshold: 0.1 })

  const whatsappNumber = "919740032030" // Replace with actual WhatsApp number
  const whatsappMessage = "Hi! I'm interested in commissioning a pencil sketch."
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`

  return (
    <footer
      ref={footerRef}
      className="relative py-20 px-4 overflow-hidden bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300"
    >
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <div className={`mb-12 scroll-animate slide-up ${isVisible ? "animate" : ""}`}>
          <h2 className="text-5xl md:text-6xl font-bold text-black mb-6 text-balance">Let's Connect</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-pretty leading-relaxed mb-8">
            Ready to commission your custom pencil sketch? Get in touch to discuss your vision and bring your memories
            to life.
          </p>
        </div>

        <div
          className={`mb-16 scroll-animate scale ${isVisible ? "animate" : ""}`}
          style={{ transitionDelay: isVisible ? "0.2s" : "0s" }}
        >
          <Button
            size="lg"
            className="bg-white text-black hover:bg-gray-50 px-12 py-6 text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 rounded-full border-2 border-gray-200"
            asChild
          >
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-3 h-6 w-6" />
              Start Your Commission
            </a>
          </Button>
          <p className="text-gray-500 text-sm mt-4">Click to message me directly on WhatsApp</p>
        </div>

        <div
          className={`flex justify-center items-center gap-12 mb-12 scroll-animate slide-up ${isVisible ? "animate" : ""}`}
          style={{ transitionDelay: isVisible ? "0.4s" : "0s" }}
        >
          <a
            href="https://www.instagram.com/portraits.by.manoj?igsh=eW9ybXB2eDQ2cDhw"
            target="_blank"
            rel="noopener noreferrer"
            className="group transition-all duration-300 hover:scale-110"
          >
            <Instagram className="w-12 h-12 text-gray-600 group-hover:text-gray-800 transition-colors duration-300" />
          </a>

          <a href="mailto:artist@sketches.com" className="group transition-all duration-300 hover:scale-110">
            <Mail className="w-12 h-12 text-gray-600 group-hover:text-gray-800 transition-colors duration-300" />
          </a>
        </div>

        <div
          className={`border-t border-gray-300 pt-8 scroll-animate fade ${isVisible ? "animate" : ""}`}
          style={{ transitionDelay: isVisible ? "0.6s" : "0s" }}
        >
          <p className="text-gray-500 text-sm">© 2024 Artist Name. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
