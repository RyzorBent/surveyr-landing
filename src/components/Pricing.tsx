import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Check, Calculator } from "lucide-react";

const Pricing = () => {
  const [respondents, setRespondents] = useState(25);
  
  const plans = [
    {
      name: "Per Project",
      price: "$8",
      unit: "per respondent",
      description: "Perfect for one-time research projects",
      features: [
        "Unlimited questions",
        "AI-powered analysis",
        "Multi-channel recruitment",
        "Basic reporting",
        "Email support"
      ]
    },
    {
      name: "Monthly",
      price: "$299",
      unit: "per month",
      description: "For ongoing research programs",
      features: [
        "Up to 50 respondents/month",
        "Everything in Per Project",
        "Advanced analytics",
        "Priority support",
        "Custom branding",
        "Team collaboration"
      ]
    },
    {
      name: "Enterprise",
      price: "Custom",
      unit: "",
      description: "For large-scale research operations",
      features: [
        "Unlimited respondents",
        "Everything in Monthly",
        "Dedicated account manager",
        "Custom integrations",
        "SLA guarantees",
        "White-label options"
      ]
    }
  ];

  return (
    <section id="pricing" className="py-24 px-4 bg-background-alt scroll-mt-16">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-12">
          <h2 className="text-h2 mb-4 text-foreground">
            Simple, transparent pricing
          </h2>
          <p className="text-body text-muted-foreground max-w-xl mx-auto">
            Pay per project or subscribe monthly. No hidden fees.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className="bg-card border-0 shadow-card rounded-card hover-lift group"
            >
              <CardHeader className="pb-4">
                <CardTitle className="text-h3 font-medium">{plan.name}</CardTitle>
                <CardDescription className="text-small">{plan.description}</CardDescription>
                <div className="pt-4">
                  <span className="text-h2 font-semibold text-foreground">{plan.price}</span>
                  {plan.unit && <span className="text-muted-foreground ml-2">{plan.unit}</span>}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                      <span className="text-small text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  className="w-full mt-6 rounded-button opacity-0 group-hover:opacity-100 transition-opacity duration-300" 
                  variant={plan.name === "Enterprise" ? "outline" : "default"}
                >
                  {plan.name === "Enterprise" ? "Talk to us" : "Get started"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Calculator */}
        <div className="mt-12">
          <Card className="bg-accent-soft/30 border-0 shadow-card rounded-card">
            <CardContent className="p-6 md:p-8">
              <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-8">
                <div className="flex items-center gap-4 md:flex-shrink-0">
                  <div className="w-10 h-10 rounded-lg bg-primary-muted flex items-center justify-center">
                    <Calculator className="w-5 h-5 text-primary" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-h3 font-medium text-foreground">Calculate Your Project Cost</h3>
                </div>
                
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 flex-1">
                  <div className="flex items-center gap-3 flex-1">
                    <label className="text-small font-medium text-muted-foreground whitespace-nowrap">
                      Respondents
                    </label>
                    <Input 
                      type="number" 
                      value={respondents}
                      onChange={(e) => setRespondents(Math.max(1, Number(e.target.value)))}
                      min="1"
                      className="text-body h-11 rounded-button border-border bg-card w-24"
                    />
                  </div>
                  
                  <div className="flex items-center justify-between sm:justify-end gap-4 p-4 sm:p-0 rounded-button bg-background sm:bg-transparent flex-1 sm:flex-none">
                    <span className="text-body text-muted-foreground">
                      {respondents} × $8 =
                    </span>
                    <span className="text-h3 text-primary font-semibold">
                      ${respondents * 8}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
