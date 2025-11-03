import { Card, CardContent } from "@/components/ui/card"

export function About() {
  return (
    <section id="about" className="py-20 bg-background" aria-labelledby="about-heading">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 id="about-heading" className="text-4xl font-bold text-center mb-12 text-balance">
            About <span className="text-primary">Me</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-2xl font-semibold mb-4 text-primary">Welcome to my Online Profile!</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    IT has been a hobby of mine for over twenty years in which time I have set-up varying game servers
                    from TrinityCore to Minecraft, VPS provisioning servers, web pages, WordPress sites and much more!
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3 text-accent">Continuous Learning</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    In the last five years web design and web development have caught my interest and as a lifelong
                    learner I have been continually expanding my knowledge and skillsets with government funded courses and self-paced study from Udemy.com.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3 text-accent">Education & Training</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    I have taken web development bootcamps on Udemy and also studied some of their React, Vue and
                    Express courses.  I have also completed the following skills for life courses:
                  </p>
                  <div className="space-y-2">
                    <div className="p-3 bg-muted rounded-lg">
                      <p className="font-medium">edX: Front-End Web Development Bootcamp</p>
                      <p className="text-sm text-muted-foreground">U.K. government funded</p>
                    </div>
                    <div className="p-3 bg-muted rounded-lg">
                      <p className="font-medium">The Skills Network: Service Desk Technician Bootcamp</p>
                      <p className="text-sm text-muted-foreground">U.K. government funded</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3 text-primary">Career Goals</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    I am interested in gaining private work or a full-time role in an I.T. company. I am highly
                    educated with a large variety of I.T. skills and will be an asset to anyone who employs my services.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
