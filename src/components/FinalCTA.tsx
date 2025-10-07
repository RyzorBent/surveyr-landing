import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const FinalCTA = () => {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Success!",
      description: "We'll be in touch soon with your free consultation.",
    });
    setEmail("");
  };

  const benefits = [
    "89% response rates with WhatsApp research",
    "AI-powered insights in minutes",
    "GDPR compliant and secure"
  ];

  return (
    <section id="cta" className="py-20 px-4 bg-gradient-hero scroll-mt-16">
      <div className="container mx-auto max-w-4xl text-center">
        <div className="space-y-8">
          <h2 className="text-3xl md:text-5xl font-bold text-primary-foreground">
            Stop guessing. Start understanding.
          </h2>
          <p className="text-lg md:text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            Get deeper insights with WhatsApp-powered AI research. 
            Join leading teams across Africa and emerging markets.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input 
              type="email" 
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 bg-background/10 border-primary-foreground/30 text-primary-foreground placeholder:text-primary-foreground/60"
            />
            <Button type="submit" className="bg-background text-primary hover:bg-background/90 font-semibold">
              Get Started
            </Button>
          </form>

          <p className="text-sm text-primary-foreground/70">
            Free consultation. No spam. GDPR compliant.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start gap-3 text-left">
                <div className="w-6 h-6 rounded-full bg-success flex items-center justify-center flex-shrink-0 mt-1">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <span className="text-primary-foreground">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
