"use client"

import { useState } from "react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const faqs = [
  {
    question: "How do I place a commission order?",
    answer: "Simply message me on WhatsApp with your photo or idea. We'll discuss details and finalize before I start.",
  },
  {
    question: "How long does it take to complete a sketch?",
    answer:
      "Usually 3–5 days depending on the size and level of detail. Larger or complex sketches may take a little longer.",
  },
  {
    question: "Do you deliver outside my city?",
    answer:
      "Yes! I ship sketches securely packed so they reach you in perfect condition, even if you're outside my city.",
  },
  {
    question: "What sizes are available?",
    answer: "I generally work on A4 and A3 sheets, but custom sizes are also available based on your requirement.",
  },
  {
    question: "What materials do you use?",
    answer:
      "High-quality professional graphite pencils and textured sketch paper, ensuring durability and fine details.",
  },
]

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const { ref, isVisible } = useScrollAnimation()

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-balance">Frequently Asked Questions</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto text-pretty">
            Here are some common queries about commissions and sketches.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden transition-all duration-1000 delay-${index * 100} ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-6 md:px-8 md:py-8 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset"
              >
                <h3 className="text-lg md:text-xl font-semibold text-gray-900 pr-4 text-balance">{faq.question}</h3>
                <div
                  className={`flex-shrink-0 w-6 h-6 transition-transform duration-300 ease-in-out ${
                    openIndex === index ? "rotate-180" : "rotate-0"
                  }`}
                >
                  <svg className="w-full h-full text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="px-6 pb-6 md:px-8 md:pb-8">
                  <div className="pt-2 border-t border-gray-100">
                    <p className="text-gray-700 leading-relaxed text-pretty mt-4">{faq.answer}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
