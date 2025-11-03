import { Github, Linkedin, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-muted py-12" role="contentinfo" aria-label="Site footer">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-4">Kevin Stares-Darbon</h3>
            <p className="text-muted-foreground">Aspiring Web Developer & IT Professional</p>
          </div>

          <nav className="flex justify-center space-x-6 mb-8" aria-label="Social media links">
            <a
              href="mailto:red.inshou@gmail.com"
              className="text-muted-foreground hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-md p-1"
              aria-label="Send email to Kevin"
            >
              <Mail size={24} aria-hidden="true" />
            </a>
            <a
              href="https://www.linkedin.com/in/kevin-stares-darbon-670356293/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-md p-1"
              aria-label="Connect with Kevin on LinkedIn - opens in new tab"
            >
              <Linkedin size={24} aria-hidden="true" />
            </a>
            <a
              href="https://github.com/kevinstaresdarbon"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-md p-1"
              aria-label="View Kevin's GitHub profile - opens in new tab"
            >
              <Github size={24} aria-hidden="true" />
            </a>
          </nav>

          <div className="border-t border-border pt-8">
            <p className="text-muted-foreground text-sm">© 2024 Kevin Stares-Darbon. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
