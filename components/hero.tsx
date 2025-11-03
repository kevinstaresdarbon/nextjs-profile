"use client"

import { Button } from "@/components/ui/button"
import { ArrowDown } from "lucide-react"

export function Hero() {
  const scrollToAbout = () => {
    const element = document.getElementById("about")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-linear-to-br from-background to-muted"
      aria-label="Hero section - Introduction"
    >
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-7xl font-bold mb-6 text-balance">
            <span className="text-foreground">Hi, I'm </span>
            <span className="text-primary">Kevin</span>
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-pretty">
            Aspiring Web Developer & IT Professional.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" onClick={scrollToAbout} aria-label="Learn more about Kevin - go to about section">
              Learn More About Me
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => {
                const element = document.getElementById("contact")
                if (element) element.scrollIntoView({ behavior: "smooth" })
              }}
              aria-label="Let's work together - go to contact section"
            >
              Let's Work Together
            </Button>
          </div>
          <div className="mt-12 animate-bounce" role="img" aria-label="Scroll down indicator">
            <ArrowDown className="mx-auto text-muted-foreground" size={24} aria-hidden="true" />
            <span className="sr-only">Scroll down to see more content</span>
          </div>
        </div>
      </div>
    </section>
  )
}
