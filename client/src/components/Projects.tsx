import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

import quickDeckImage from "@assets/generated_images/Quick_Deck_AI_slide_generator_0c925c27.png";
import solfinityImage from "@assets/generated_images/Solfinity_Web3_wallet_interface_9ade9a3e.png";
import motionNoteImage from "@assets/generated_images/Motion-Note_productivity_app_103d9cc6.png";

const projects = [
  {
    title: "Quick Deck",
    description: "AI-powered slide generator that converts text into ready-to-export slides (PDF/PPTX). Features secure Firebase authentication, route protection, and dark mode support.",
    image: quickDeckImage,
    tech: ["Next.js", "TypeScript", "Gemini API", "Firebase", "Tailwind CSS"],
    github: "#",
    demo: "#",
  },
  {
    title: "Solfinity",
    description: "Solana Web3 wallet for secure SOL transfers, balance tracking, and keypair management. Integrated airdrop requests and wallet creation using Solana Web3.js.",
    image: solfinityImage,
    tech: ["Next.js", "TypeScript", "Solana Web3.js", "Shadcn/UI"],
    github: "#",
    demo: "#",
  },
  {
    title: "Motion-Note",
    description: "Secure note-taking app with authentication, search, and hierarchical document management. Improved user experience by 20% through dark/light mode and UI optimizations.",
    image: motionNoteImage,
    tech: ["Next.js", "TypeScript", "Convex", "Clerk", "Tailwind CSS"],
    github: "#",
    demo: "#",
  },
];

export default function Projects() {
  const handleClick = (action: string, project: string) => {
    console.log(`${action} clicked for ${project}`);
  };

  return (
    <section id="projects" className="py-20 md:py-32">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="space-y-4 text-center">
            <h2 className="text-4xl md:text-5xl font-semibold font-serif">Featured Projects</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Showcasing my recent work in web development and blockchain applications
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <Card 
                key={project.title} 
                className="overflow-hidden hover-elevate transition-all duration-300 flex flex-col"
                data-testid={`card-project-${project.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <div className="relative aspect-video overflow-hidden bg-muted">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-primary/0 hover:bg-primary/10 transition-colors duration-300" />
                </div>

                <CardHeader className="space-y-2 pb-4">
                  <h3 className="text-2xl font-semibold font-serif">{project.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                </CardHeader>

                <CardContent className="pb-4 flex-1">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <Badge 
                        key={tech} 
                        variant="outline" 
                        className="text-xs"
                        data-testid={`badge-project-tech-${tech.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>

                <CardFooter className="gap-2 pt-4 border-t">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1"
                    onClick={() => handleClick('GitHub', project.title)}
                    data-testid={`button-github-${project.title.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <Github className="w-4 h-4 mr-2" />
                    Code
                  </Button>
                  <Button 
                    size="sm" 
                    className="flex-1"
                    onClick={() => handleClick('Demo', project.title)}
                    data-testid={`button-demo-${project.title.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Demo
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
