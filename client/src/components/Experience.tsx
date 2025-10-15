import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, Calendar } from "lucide-react";

const experiences = [
  {
    role: "Web Development Intern",
    company: "CodSoft",
    period: "July 2024 – September 2024",
    location: "Remote",
    achievements: [
      "Enhanced web apps using React.js, Redux, and Node.js — improving performance by 15%",
      "Integrated Redux and Context API for efficient data management and fewer re-renders",
      "Collaborated with UX teams to improve UI consistency — increasing engagement by 20%",
      "Debugged and resolved 30+ performance and API issues",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="space-y-4 text-center">
            <h2 className="text-4xl md:text-5xl font-semibold font-serif">Experience</h2>
            <p className="text-lg text-muted-foreground">
              My professional journey and contributions
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-primary/20 hidden md:block" />

            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <div key={index} className="relative">
                  {/* Timeline dot */}
                  <div className="absolute left-6 top-8 w-5 h-5 rounded-full bg-primary border-4 border-background hidden md:block" />

                  <Card className="md:ml-20 p-6 hover-elevate transition-all duration-300">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="space-y-2">
                          <h3 className="text-2xl font-semibold font-serif flex items-center gap-2">
                            <Briefcase className="w-5 h-5 text-primary" />
                            {exp.role}
                          </h3>
                          <div className="flex flex-wrap items-center gap-2 text-muted-foreground">
                            <span className="font-medium text-foreground">{exp.company}</span>
                            <span>•</span>
                            <span>{exp.location}</span>
                          </div>
                        </div>
                        <Badge variant="secondary" className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {exp.period}
                        </Badge>
                      </div>

                      <ul className="space-y-2 list-none">
                        {exp.achievements.map((achievement, i) => (
                          <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                            <span className="text-primary mt-1.5">▸</span>
                            <span className="flex-1">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
