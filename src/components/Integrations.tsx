import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageCircle, Send, BarChart3 } from "lucide-react";

const Integrations = () => {
  const integrations = [
    {
      icon: MessageCircle,
      title: "WhatsApp Business",
      description: "Direct integration for high-engagement research conversations."
    },
    {
      icon: Send,
      title: "Multi-channel outreach",
      description: "Email, SMS, and WhatsApp recruitment with automated follow-ups."
    },
    {
      icon: BarChart3,
      title: "Analytics platforms",
      description: "Export insights to Tableau, Power BI, and other analytics tools."
    }
  ];

  return (
    <section id="integrations" className="py-20 px-4 bg-muted scroll-mt-16">
      <div className="container mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-12 text-foreground">
          Connect with your research stack
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {integrations.map((integration, index) => (
            <Card key={index} className="bg-card shadow-card hover:shadow-hover transition-all duration-300">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <integration.icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{integration.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">{integration.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Integrations;
