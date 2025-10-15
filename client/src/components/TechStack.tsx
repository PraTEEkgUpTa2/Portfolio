import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const techCategories = [
  {
    category: "Languages",
    items: ["C++", "JavaScript", "TypeScript"],
  },
  {
    category: "Frontend",
    items: ["React.js", "Next.js", "Redux", "Context API", "Tailwind CSS", "Shadcn/UI"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "REST APIs", "WebSockets"],
  },
  {
    category: "Database",
    items: ["MongoDB", "MySQL"],
  },
  {
    category: "Tools & Services",
    items: ["Firebase", "Clerk", "Git", "GitHub"],
  },
];

export default function TechStack() {
  return (
    <section id="tech-stack" className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="space-y-4 text-center">
            <h2 className="text-4xl md:text-5xl font-semibold font-serif">Tech Stack</h2>
            <p className="text-lg text-muted-foreground">
              Technologies and tools I work with
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {techCategories.map((tech) => (
              <Card 
                key={tech.category} 
                className="p-6 space-y-4 hover-elevate transition-transform duration-300"
                data-testid={`card-tech-${tech.category.toLowerCase()}`}
              >
                <h3 className="text-xl font-semibold font-serif">{tech.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {tech.items.map((item) => (
                    <Badge 
                      key={item} 
                      variant="secondary" 
                      className="text-sm"
                      data-testid={`badge-tech-${item.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                    >
                      {item}
                    </Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
