"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, Phone, MapPin, Github, Linkedin, ExternalLink } from "lucide-react"

export function Contact() {
  return (
    <section id="contact" className="py-20 bg-background" aria-labelledby="contact-heading">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 id="contact-heading" className="text-4xl font-bold text-center mb-12 text-balance">
            Get In <span className="text-primary">Touch</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Let's Work Together</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-muted-foreground leading-relaxed">
                    I'm always interested in new opportunities and exciting projects. If you need a web development apprentice I'd love to hear from you.
                  </p>

                  <div className="space-y-4" role="list" aria-label="Contact information">
                    <div className="flex items-center gap-3" role="listitem">
                      <Mail className="text-primary" size={20} aria-hidden="true" />
                      <a
                        href="mailto:red.inshou@gmail.com"
                        className="text-foreground hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-md"
                        aria-label="Send email to red.inshou@gmail.com"
                      >
                        red.inshou@gmail.com
                      </a>
                    </div>
                    <div className="flex items-center gap-3" role="listitem">
                      <Phone className="text-primary" size={20} aria-hidden="true" />
                      <span className="text-muted-foreground">+44 736 330 368</span>
                    </div>
                    <div className="flex items-center gap-3" role="listitem">
                      <MapPin className="text-primary" size={20} aria-hidden="true" />
                      <span className="text-muted-foreground">Remote & UK-based</span>
                    </div>
                  </div>

                  <div className="pt-4">
                    <h3 className="font-semibold mb-2 text-accent">Services I Offer:</h3>
                    <ul className="space-y-1 text-muted-foreground" role="list">
                      <li role="listitem">• Web Development & Design</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Connect With Me</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-muted-foreground">
                    Ready to start a project? Reach out directly through any of these channels:
                  </p>

                  <div className="space-y-4" role="list" aria-label="Contact methods">
                    <Button
                      asChild
                      className="w-full justify-start bg-transparent"
                      variant="outline"
                      aria-label="Send email to Kevin"
                    >
                      <a href="mailto:red.inshou@gmail.com" className="flex items-center gap-3">
                        <Mail size={20} aria-hidden="true" />
                        Send Me an Email: red.inshou@gmail.com
                      </a>
                    </Button>

                    <Button
                      asChild
                      className="w-full justify-start bg-transparent"
                      variant="outline"
                      aria-label="View Kevin's GitHub profile - opens in new tab"
                    >
                      <a
                        href="https://github.com/kevinstaresdarbon"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3"
                      >
                        <Github size={20} aria-hidden="true" />
                        View GitHub Profile
                        <ExternalLink size={16} className="ml-auto" aria-hidden="true" />
                      </a>
                    </Button>

                    <Button
                      asChild
                      className="w-full justify-start bg-transparent"
                      variant="outline"
                      aria-label="Connect with Kevin on LinkedIn - opens in new tab"
                    >
                      <a
                        href="https://www.linkedin.com/in/kevin-stares-darbon-670356293/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3"
                      >
                        <Linkedin size={20} aria-hidden="true" />
                        Connect on LinkedIn
                        <ExternalLink size={16} className="ml-auto" aria-hidden="true" />
                      </a>
                    </Button>
                  </div>

                  <div className="pt-4 border-t">
                    <h3 className="font-semibold mb-3">Response Time</h3>
                    <p className="text-sm text-muted-foreground">
                      I typically respond to emails within 48 hours during business days. For urgent matters, please
                      mention "URGENT" in your subject line.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
