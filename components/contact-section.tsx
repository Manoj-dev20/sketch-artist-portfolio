import { Button } from "@/components/ui/button"
import { MessageCircle, Instagram, Mail } from "lucide-react"

export function ContactSection() {
  const whatsappNumber = "919740032030" // Replace with actual WhatsApp number
  const whatsappMessage = "Hi! I'd like to discuss commissioning a pencil sketch."
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`

  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-16 opacity-0 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 tracking-tight">Let's Connect</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Ready to commission your custom pencil sketch? Get in touch to discuss your vision and bring your memories
            to life.
          </p>
        </div>

        <div className="mb-16 opacity-0 animate-fade-in-up animate-delay-200">
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-12 py-6 text-xl mb-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-1"
            asChild
          >
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-3 h-6 w-6" />
              Start Your Commission
            </a>
          </Button>
          <p className="text-base text-muted-foreground">Click to message me directly on WhatsApp</p>
        </div>

        <div className="flex justify-center items-center space-x-8 mb-16 opacity-0 animate-fade-in-up animate-delay-400">
          <a
            href="https://www.instagram.com/portraits.by.manoj?igsh=eW9ybXB2eDQ2cDhw"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-16 h-16 bg-muted hover:bg-primary/10 rounded-full transition-all duration-300 hover:scale-110 hover:-translate-y-1 border-2 border-transparent hover:border-primary/20"
          >
            <Instagram className="w-7 h-7 text-muted-foreground hover:text-primary transition-colors" />
            <span className="sr-only">Instagram</span>
          </a>
          <a
            href="mailto:your.email@example.com"
            className="flex items-center justify-center w-16 h-16 bg-muted hover:bg-primary/10 rounded-full transition-all duration-300 hover:scale-110 hover:-translate-y-1 border-2 border-transparent hover:border-primary/20"
          >
            <Mail className="w-7 h-7 text-muted-foreground hover:text-primary transition-colors" />
            <span className="sr-only">Email</span>
          </a>
        </div>

        <div className="mt-20 pt-8 border-t border-border opacity-0 animate-fade-in-up animate-delay-600">
          <p className="text-base text-muted-foreground">© 2024 Artist Name. All rights reserved.</p>
        </div>
      </div>
    </section>
  )
}
