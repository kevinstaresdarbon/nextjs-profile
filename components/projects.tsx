"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, Star } from "lucide-react"

const projects = [
   {
    title: "Evoke Garden Designs",
    description: "A fully functioning website for Phil Clarke, a Garden Designer, complete with contact email form",
    image: "/evoke.png",
    liveUrl: "https://evokegardendesigns.co.uk/",
    // githubUrl:  repository is private
    featured: true, // Added featured flag
  },
  {
    title: "Pursuit of Wits",
    description: "A multiplayer game featuring trivia questions and an interactive colorful game board for fun.",
    image: "/pursuit-of-wits-game-interface.png",
    liveUrl: "https://pursuit-of-wits.netlify.app/",
    githubUrl: "https://github.com/annabrisland/pursuit-of-wits",
    featured: false, // Added featured flag
  },
  {
    title: "Simon's Game",
    description: "A digital recreation of the classic Simon memory game with colorful interactive buttons.",
    image: "/simons-game-interface.png",
    liveUrl: "https://kevinstaresdarbon.github.io/SimonGame/",
    githubUrl: "https://github.com/kevinstaresdarbon/SimonGame",
  },
]

export function Projects() {
  const featuredProject = projects.find((p) => p.featured)
  const regularProjects = projects.filter((p) => !p.featured)

  return (
    <section id="projects" className="py-20 bg-muted/30" aria-labelledby="projects-heading">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 id="projects-heading" className="text-4xl font-bold mb-4 text-balance">
            Featured Projects
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Explore my portfolio of web applications and interactive projects that showcase my development skills and
            creativity.
          </p>
        </div>

        {featuredProject && (
          <div className="mb-16" role="region" aria-labelledby="featured-project-heading">
            <div className="flex items-center justify-center gap-2 mb-8">
              <Star className="w-6 h-6 text-amber-500 fill-amber-500" aria-hidden="true" />
              <h3 id="featured-project-heading" className="text-2xl font-semibold text-amber-600">
                Featured Project
              </h3>
              <Star className="w-6 h-6 text-amber-500 fill-amber-500" aria-hidden="true" />
            </div>
            <Card className="max-w-4xl mx-auto group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-2 border-amber-200 bg-linear-to-br from-amber-50 to-orange-50">
              <div className="grid md:grid-cols-2 gap-0">
                <div className="aspect-video md:aspect-auto overflow-hidden rounded-l-lg">
                  <img
                    src={featuredProject.image}
                    alt={`Screenshot of ${featuredProject.title} - a garden designer's website`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-8 flex flex-col justify-center">
                  <CardHeader className="p-0 mb-6">
                    <CardTitle className="text-3xl mb-3 text-amber-900">{featuredProject.title}</CardTitle>
                    <CardDescription className="text-lg text-amber-700 text-pretty">
                      {featuredProject.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="flex gap-4">
                      <Button
                        asChild
                        size="lg"
                        className="flex-1 bg-amber-600 hover:bg-amber-700"
                        aria-label={`Play ${featuredProject.title} - opens in new tab`}
                      >
                        <a href={featuredProject.liveUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-5 h-5 mr-2" aria-hidden="true" />
                          View live
                        </a>
                      </Button>
                      {/* <Button
                        asChild
                        variant="outline"
                        size="lg"
                        className="border-amber-600 text-amber-600 hover:bg-amber-50 bg-transparent"
                        aria-label={`View ${featuredProject.title} source code on GitHub - opens in new tab`}
                      >
                        <a href={featuredProject.githubUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="w-5 h-5" aria-hidden="true" />
                          <span className="sr-only">View source code</span>
                        </a>
                      </Button> This is a private repository*/}
                    </div>
                  </CardContent>
                </div>
              </div>
            </Card>
          </div>
        )}

        <div className="grid grid-cols-1 max-w-md mx-auto" role="region" aria-label="Other projects">
          {regularProjects.map((project, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="aspect-video overflow-hidden rounded-t-lg">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={`Screenshot of ${project.title} showing the classic Simon memory game with four colored buttons`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-xl">{project.title}</CardTitle>
                <CardDescription className="text-pretty">{project.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-3">
                  <Button
                    asChild
                    size="sm"
                    className="flex-1"
                    aria-label={`View ${project.title} live demo - opens in new tab`}
                  >
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 mr-2" aria-hidden="true" />
                      View Live
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    aria-label={`View ${project.title} source code on GitHub - opens in new tab`}
                  >
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4" aria-hidden="true" />
                      <span className="sr-only">View source code</span>
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
