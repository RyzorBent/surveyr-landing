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
    <section className="min-h-screen flex items-center pt-16 pb-20 px-4 bg-background">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Copy */}
          <div className="space-y-8 animate-fade-in-up">
            <p className="text-muted-foreground text-body">
              Research, reimagined for real conversations
            </p>

            <h1 className="text-hero-mobile md:text-hero text-foreground">
              Understand people where they already talk
            </h1>

            <p className="text-body text-muted-foreground max-w-lg">
              ResearchAI turns WhatsApp conversations into structured insights — with response rates email can't touch.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg"
                className="rounded-button px-8"
                onClick={() => handleCTAClick("#cta")}
              >
                Start a study
              </Button>
              <Button 
                size="lg"
                variant="ghost"
                className="rounded-button border border-border hover:bg-primary-muted"
                onClick={() => handleCTAClick("#how-it-works")}
              >
                See how it works
              </Button>
            </div>

            {/* Stats Row */}
            <div className="flex flex-wrap items-center gap-6 pt-4 text-small text-muted-foreground">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                <span>89% response rate</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4" />
                <span>POPIA compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4" />
                <span>Secure by design</span>
              </div>
            </div>
          </div>

          {/* Right Column - Abstract UI */}
          <div className="relative animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="relative">
              {/* Main Glass Card */}
              <div className="glass-card p-8 space-y-6">
                {/* Fake message bubbles */}
                <div className="space-y-4">
                  <div className="flex justify-end">
                    <div className="bg-primary/10 rounded-2xl rounded-tr-md px-4 py-3 max-w-[80%]">
                      <p className="text-small text-foreground">What made you choose this product?</p>
                    </div>
                  </div>
                  <div className="flex justify-start">
                    <div className="bg-muted rounded-2xl rounded-tl-md px-4 py-3 max-w-[80%]">
                      <p className="text-small text-muted-foreground">The simplicity honestly. I tried others but they were too complicated.</p>
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <div className="bg-primary/10 rounded-2xl rounded-tr-md px-4 py-3 max-w-[80%]">
                      <p className="text-small text-foreground">Can you tell me more about that experience?</p>
                    </div>
                  </div>
                </div>

                {/* Typing indicator */}
                <div className="flex items-center gap-1 pl-2">
                  <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                  <div className="w-2 h-2 rounded-full bg-accent animate-pulse" style={{ animationDelay: '0.2s' }} />
                  <div className="w-2 h-2 rounded-full bg-accent animate-pulse" style={{ animationDelay: '0.4s' }} />
                </div>
              </div>

              {/* Floating insight card */}
              <div className="absolute -bottom-6 -left-6 glass-card p-4 shadow-hover max-w-[200px]">
                <p className="text-small font-medium text-foreground">Theme detected</p>
                <p className="text-small text-muted-foreground mt-1">Simplicity preference</p>
              </div>

              {/* Floating stats card */}
              <div className="absolute -top-[23px] -right-4 glass-card p-4 shadow-hover">
                <p className="text-small font-medium text-foreground">Response rate</p>
                <p className="text-h3 text-primary mt-1">89%</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
