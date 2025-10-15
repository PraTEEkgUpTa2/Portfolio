import { Card } from "@/components/ui/card";
import { Code2 } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 md:py-32">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="space-y-4 text-center animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-semibold font-serif">About Me</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              I'm Prateek Gupta, a Full-Stack Developer passionate about building scalable web applications 
              and solving complex problems through clean, efficient code.
            </p>
          </div>

          <Card className="p-8 space-y-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Code2 className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1 space-y-4">
                <p className="text-base leading-relaxed">
                  I specialize in <span className="font-medium text-primary">React, Next.js, Node.js, and TypeScript</span>, 
                  with hands-on experience integrating APIs, managing databases, and optimizing performance.
                </p>
                <p className="text-base leading-relaxed text-muted-foreground">
                  Currently pursuing my B.Tech at <span className="font-medium text-foreground">NIT Rourkela</span> (2021–2025), 
                  I focus on developing fast, user-friendly, and impactful digital products.
                </p>
              </div>
            </div>

            <div className="pt-6 border-t">
              <div className="bg-muted/50 rounded-lg p-4 font-mono text-sm">
                <div className="text-muted-foreground mb-1">// Sample TypeScript code</div>
                <code className="block">
                  <span className="text-primary">const</span> developer = &#123;
                  <br />
                  <span className="ml-4">name: <span className="text-chart-2">"Prateek Gupta"</span>,</span>
                  <br />
                  <span className="ml-4">role: <span className="text-chart-2">"Full-Stack Developer"</span>,</span>
                  <br />
                  <span className="ml-4">focus: <span className="text-chart-2">"Building impactful products"</span></span>
                  <br />
                  &#125;;
                </code>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
