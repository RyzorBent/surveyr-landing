import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

const FinalCTA = () => {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "You're on the list",
      description: "We'll be in touch soon.",
    });
    setEmail("");
  };

  return (
    <section id="cta" className="py-24 px-4 bg-gradient-to-b from-primary-muted to-background scroll-mt-16">
      <div className="container mx-auto max-w-2xl text-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <p className="text-h2 text-foreground">
              Stop guessing.
            </p>
            <p className="text-h2 text-foreground">
              Start understanding real people.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-4">
            <Input 
              type="email" 
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 rounded-button border-border bg-card h-12"
            />
            <Button type="submit" className="rounded-button h-12 px-8">
              Create your first study
            </Button>
          </form>

          <p className="text-small text-muted-foreground">
            Free to start. No credit card required.
          </p>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
