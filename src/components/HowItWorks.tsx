import { Card, CardContent } from "@/components/ui/card";
import { Settings, Users, Database, Lightbulb } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      icon: Settings,
      title: "Setup study",
      description: "Define your research questions and methodology in minutes"
    },
    {
      icon: Users,
      title: "Recruit participants",
      description: "Multi-channel outreach via Email, SMS, and WhatsApp"
    },
    {
      icon: Database,
      title: "Collect data",
      description: "Natural conversations through WhatsApp with AI follow-ups"
    },
    {
      icon: Lightbulb,
      title: "Generate insights",
      description: "Automated analysis with AI-powered recommendations"
    }
  ];

  return (
    <section id="how-it-works" className="py-20 px-4 bg-muted scroll-mt-16">
      <div className="container mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-12 text-foreground">
          From research question to insights in four steps
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <Card key={index} className="relative bg-card shadow-card hover:shadow-hover transition-all duration-300">
              <CardContent className="pt-6 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                  <step.icon className="w-8 h-8 text-primary" />
                </div>
                <div className="absolute top-4 left-4 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                  {index + 1}
                </div>
                <h3 className="text-xl font-semibold text-foreground">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
