import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText } from "lucide-react";

const Templates = () => {
  const templates = [
    "User Journey Mapping",
    "Product Feedback Loop",
    "Brand Perception Study",
    "Usability Testing",
    "Customer Satisfaction",
    "Market Entry Research"
  ];

  return (
    <section className="py-20 px-4 bg-background">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
          Ready-to-use research templates
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map((template, index) => (
            <Card key={index} className="bg-gradient-card shadow-card hover:shadow-hover transition-all duration-300">
              <CardHeader>
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-2">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <CardTitle className="text-lg">{template}</CardTitle>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">Use</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Templates;
