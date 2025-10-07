import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Check } from "lucide-react";

const Pricing = () => {
  const [respondents, setRespondents] = useState(100);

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
      ],
      popular: true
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
    <section id="pricing" className="py-20 px-4 bg-background scroll-mt-16">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">
            Transparent Research Pricing
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Pay per project or subscribe monthly. No hidden fees, no setup costs. 
            Just $8 per respondent for high-quality WhatsApp research.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative ${plan.popular ? 'border-2 border-primary shadow-hover' : 'shadow-card'} bg-gradient-card hover:shadow-hover transition-all duration-300`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                  {plan.unit && <span className="text-muted-foreground ml-2">{plan.unit}</span>}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
                      <span className="text-card-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full mt-6" variant={plan.popular ? "default" : "outline"}>
                  {plan.name === "Enterprise" ? "Contact Sales" : "Get Started"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Calculator */}
        <Card className="max-w-md mx-auto bg-gradient-card shadow-card">
          <CardHeader>
            <CardTitle>Calculate Your Project Cost</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                Number of respondents
              </label>
              <Input 
                type="number" 
                value={respondents}
                onChange={(e) => setRespondents(Number(e.target.value))}
                min="1"
                className="text-lg"
              />
            </div>
            <div className="flex items-center justify-between text-lg font-semibold">
              <span className="text-muted-foreground">
                {respondents} respondents × $8
              </span>
              <span className="text-2xl text-primary">
                ${respondents * 8}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Pricing;
