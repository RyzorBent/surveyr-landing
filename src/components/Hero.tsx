import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Shield, Lock, TrendingUp } from "lucide-react";

const Hero = () => {
  const handleCTAClick = (target: string) => {
    const element = document.querySelector(target);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-hero pt-24 pb-16 px-4">
      <div className="container mx-auto text-center">
        <div className="animate-fade-in space-y-8 max-w-4xl mx-auto">
          <Badge variant="secondary" className="text-base px-4 py-2">
            New • WhatsApp-powered research
          </Badge>

          <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground leading-tight">
            Gain Deeper Insights with WhatsApp-Powered AI Research
          </h1>

          <p className="text-lg md:text-xl text-primary-foreground/90 max-w-3xl mx-auto">
            Unlock authentic user insights through WhatsApp AI interviews and digital diary studies. 
            Achieve significantly higher response rates compared to email, with AI-assisted analysis 
            tailored for African and emerging markets.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              className="bg-background text-primary hover:bg-background/90 font-semibold"
              onClick={() => handleCTAClick("#cta")}
            >
              Get Started
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10"
              onClick={() => handleCTAClick("#try")}
            >
              See the demo
            </Button>
          </div>

          <div className="flex flex-wrap justify-center gap-6 pt-8">
            <div className="flex items-center gap-2 text-primary-foreground">
              <Shield className="w-5 h-5" />
              <span>POPIA compliant</span>
            </div>
            <div className="flex items-center gap-2 text-primary-foreground">
              <Lock className="w-5 h-5" />
              <span>Secure data</span>
            </div>
            <div className="flex items-center gap-2 text-primary-foreground">
              <TrendingUp className="w-5 h-5" />
              <span>89% response rate</span>
            </div>
          </div>

          {/* Logo Section with Parallax */}
          <div className="pt-16 pb-8">
            <div className="overflow-hidden">
              <div className="flex items-center gap-12 animate-scroll-logos">
                {[...Array(8)].map((_, i) => (
                  <div
                    key={i}
                    className="flex-shrink-0 w-32 h-16 bg-background/20 backdrop-blur-sm rounded-lg flex items-center justify-center grayscale opacity-70 hover:opacity-100 transition-opacity duration-300"
                  >
                    <div className="text-primary-foreground/80 font-bold text-sm">
                      LOGO {i + 1}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
