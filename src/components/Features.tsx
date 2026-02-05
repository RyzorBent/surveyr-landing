import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare, BookOpen, Brain, Globe } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: MessageSquare,
      title: "WhatsApp-first interviews",
      description: "Natural conversations with intelligent follow-ups."
    },
    {
      icon: BookOpen,
      title: "Diary studies over time",
      description: "Capture behavior, not just opinions."
    },
    {
      icon: Brain,
      title: "Automated insight extraction",
      description: "Themes, sentiment, and signals — instantly."
    },
    {
      icon: Globe,
      title: "Built for emerging markets",
      description: "High participation where email fails."
    }
  ];

  return (
    <section id="features" className="py-24 px-4 bg-background scroll-mt-16">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-h2 text-foreground">
            What makes ResearchAI different
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="bg-card border-0 shadow-card rounded-card hover-lift"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader className="pb-2">
                <div className="w-10 h-10 rounded-lg bg-primary-muted flex items-center justify-center mb-4">
                  <feature.icon className="w-5 h-5 text-primary" strokeWidth={1.5} />
                </div>
                <CardTitle className="text-h3 font-medium">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-body text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
