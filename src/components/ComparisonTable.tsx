import { Mail, MessageCircle, TrendingUp, Users, Smartphone, CheckCircle, Sparkles } from "lucide-react";

const ComparisonTable = () => {
  const comparisons = [
    {
      metric: "Response rates",
      icon: TrendingUp,
      whatsapp: "89%",
      email: "12%",
    },
    {
      metric: "User engagement",
      icon: Users,
      whatsapp: "Real-time, natural",
      email: "Delayed, formal",
    },
    {
      metric: "Platform familiarity",
      icon: Smartphone,
      whatsapp: "Daily-use app",
      email: "Often ignored",
    },
    {
      metric: "Study completion",
      icon: CheckCircle,
      whatsapp: "94%",
      email: "31%",
    },
    {
      metric: "Insight quality",
      icon: Sparkles,
      whatsapp: "Authentic",
      email: "Filtered",
    },
  ];

  return (
    <section className="py-24 px-4 bg-background">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-h2 mb-4 text-foreground">
            Why teams are moving beyond email surveys
          </h2>
        </div>

        {/* Column Headers */}
        <div className="grid grid-cols-2 gap-6 md:gap-10 mb-8">
          <div className="text-center">
            <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-3">
              <Mail className="w-7 h-7 text-muted-foreground" strokeWidth={1.5} />
            </div>
            <h3 className="text-h3 text-muted-foreground">Email</h3>
          </div>
          <div className="text-center">
            <div className="w-14 h-14 rounded-2xl bg-primary-muted flex items-center justify-center mx-auto mb-3">
              <MessageCircle className="w-7 h-7 text-primary" strokeWidth={1.5} />
            </div>
            <h3 className="text-h3 text-foreground">WhatsApp</h3>
          </div>
        </div>

        {/* Comparison Cards */}
        <div className="space-y-4">
          {comparisons.map((item, index) => (
            <div 
              key={index} 
              className="grid grid-cols-2 gap-6 md:gap-10 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Email Card */}
              <div className="bg-card rounded-card p-5 md:p-6 shadow-card border border-border/50">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-muted-foreground" strokeWidth={1.5} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-small text-muted-foreground mb-1">{item.metric}</p>
                    <p className="text-h3 text-muted-foreground font-medium truncate">{item.email}</p>
                  </div>
                </div>
              </div>

              {/* WhatsApp Card */}
              <div className="bg-card rounded-card p-5 md:p-6 shadow-card border-2 border-primary/20">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary-muted flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-primary" strokeWidth={1.5} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-small text-muted-foreground mb-1">{item.metric}</p>
                    <p className="text-h3 text-foreground font-medium truncate">{item.whatsapp}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ComparisonTable;
