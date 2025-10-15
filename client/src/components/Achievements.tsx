import { Card } from "@/components/ui/card";
import { Award, Trophy } from "lucide-react";

const achievements = [
  {
    title: "Pre-Finalist, Tally CodeBrewers 2023",
    description: "Top 200 out of 12,000+ teams in national coding competition",
    icon: Trophy,
  },
  {
    title: "Postman API Fundamentals Student Expert",
    description: "Certified in API development and testing (June 2025)",
    icon: Award,
  },
];

export default function Achievements() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="space-y-4 text-center">
            <h2 className="text-4xl md:text-5xl font-semibold font-serif">Achievements</h2>
            <p className="text-lg text-muted-foreground">
              Recognition and certifications
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievements.map((achievement, index) => (
              <Card 
                key={index} 
                className="p-6 hover-elevate transition-all duration-300"
                data-testid={`card-achievement-${index}`}
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <achievement.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="space-y-1 flex-1">
                    <h3 className="text-lg font-semibold">{achievement.title}</h3>
                    <p className="text-sm text-muted-foreground">{achievement.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
