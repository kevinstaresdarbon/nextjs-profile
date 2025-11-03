import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { ChevronDown, Code, Award, Users } from "lucide-react"

export function Skills() {
  return (
    <section id="skills" className="py-20 bg-muted/30" aria-labelledby="skills-heading">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 id="skills-heading" className="text-4xl font-bold text-center mb-12 text-balance">
            My <span className="text-primary">Skills</span>
          </h2>

          <div className="space-y-6" role="region" aria-label="Skills categories">
            <Collapsible>
              <CollapsibleTrigger
                className="w-full focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-lg"
                aria-label="Expand web development and frameworks skills"
              >
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Code className="text-primary" size={24} aria-hidden="true" />
                        <span>Web Development and Frameworks</span>
                      </div>
                      <ChevronDown className="text-muted-foreground" size={20} aria-hidden="true" />
                    </CardTitle>
                  </CardHeader>
                </Card>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <Card className="mt-2">
                  <CardContent className="p-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold mb-2 text-accent">Frontend Technologies</h4>
                        <ul className="space-y-1 text-muted-foreground" role="list">
                          <li role="listitem">• HTML5 & CSS3</li>
                          <li role="listitem">• JavaScript (ES6+)</li>
                          <li role="listitem">• React.js</li>
                          <li role="listitem">• Vue.js</li>
                          <li role="listitem">• Next.js</li>
                          <li role="listitem">• Responsive Design</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2 text-accent">Backend & Tools</h4>
                        <ul className="space-y-1 text-muted-foreground" role="list">
                          <li role="listitem">• Node.js & Express</li>
                          <li role="listitem">• Database Management</li>
                          <li role="listitem">• Version Control (Git)</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </CollapsibleContent>
            </Collapsible>

            {/* <Collapsible>
              <CollapsibleTrigger
                className="w-full focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-lg"
                aria-label="Expand other qualifications skills"
              >
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Award className="text-primary" size={24} aria-hidden="true" />
                        <span>Other Qualifications</span>
                      </div>
                      <ChevronDown className="text-muted-foreground" size={20} aria-hidden="true" />
                    </CardTitle>
                  </CardHeader>
                </Card>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <Card className="mt-2">
                  <CardContent className="p-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold mb-2 text-accent">Server & Infrastructure</h4>
                        <ul className="space-y-1 text-muted-foreground" role="list">
                          <li role="listitem">• VPS Management</li>
                          <li role="listitem">• Linux Administration</li>
                          <li role="listitem">• Game Server Setup</li>
                          <li role="listitem">• Network Configuration</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2 text-accent">IT Support</h4>
                        <ul className="space-y-1 text-muted-foreground" role="list">
                          <li role="listitem">• Service Desk Operations</li>
                          <li role="listitem">• Technical Troubleshooting</li>
                          <li role="listitem">• System Maintenance</li>
                          <li role="listitem">• User Support</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </CollapsibleContent>
            </Collapsible> */}

            <Collapsible>
              <CollapsibleTrigger
                className="w-full focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-lg"
                aria-label="Expand interpersonal skills"
              >
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Users className="text-primary" size={24} aria-hidden="true" />
                        <span>Interpersonal Skills</span>
                      </div>
                      <ChevronDown className="text-muted-foreground" size={20} aria-hidden="true" />
                    </CardTitle>
                  </CardHeader>
                </Card>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <Card className="mt-2">
                  <CardContent className="p-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold mb-2 text-accent">Communication</h4>
                        <ul className="space-y-1 text-muted-foreground" role="list">
                          <li role="listitem">• Client Relations</li>
                          <li role="listitem">• Technical Documentation</li>
                          <li role="listitem">• Team Collaboration</li>
                          <li role="listitem">• Problem Solving</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2 text-accent">Professional</h4>
                        <ul className="space-y-1 text-muted-foreground" role="list">
                          <li role="listitem">• Continuous Learning</li>
                          <li role="listitem">• Adaptability</li>
                          <li role="listitem">• Attention to Detail</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </CollapsibleContent>
            </Collapsible>
          </div>
        </div>
      </div>
    </section>
  )
}
