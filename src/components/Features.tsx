import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare, BookOpen, Users, Brain } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: MessageSquare,
      title: "WhatsApp AI interviews",
      description: "Conduct natural, conversational interviews through WhatsApp with AI-powered follow-ups and real-time insights."
    },
    {
      icon: BookOpen,
      title: "Digital diary studies",
      description: "Capture authentic behaviors over time through WhatsApp diary entries with automated analysis of user journeys."
    },
    {
      icon: Users,
      title: "Smart panel management",
      description: "Multi-channel outreach via Email, SMS, and WhatsApp with automated follow-ups and participant tracking."
    },
    {
      icon: Brain,
      title: "AI-powered insights",
      description: "Automated theme extraction, sentiment analysis, and actionable recommendations from unstructured data."
    }
  ];

  return (
    <section id="features" className="py-20 px-4 bg-background scroll-mt-16">
      <div className="container mx-auto">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground">
            Higher engagement. Deeper insights. Faster results.
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            WhatsApp-powered research delivers 7x higher response rates compared to traditional email surveys, 
            with AI analysis that turns conversations into actionable insights.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="bg-gradient-card shadow-card hover:shadow-hover transition-all duration-300 border-border"
            >
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
