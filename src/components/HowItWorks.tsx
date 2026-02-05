const HowItWorks = () => {
  const steps = [
    {
      number: "01",
      title: "Define your question",
      description: "Start with what you want to learn about your users."
    },
    {
      number: "02",
      title: "Invite participants",
      description: "Reach people through WhatsApp, SMS, or email."
    },
    {
      number: "03",
      title: "Converse naturally",
      description: "AI guides the conversation with intelligent follow-ups."
    },
    {
      number: "04",
      title: "Receive structured insight",
      description: "Get themes, patterns, and actionable recommendations."
    }
  ];

  return (
    <section id="how-it-works" className="py-24 px-4 bg-background-alt scroll-mt-16">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-h2 text-center mb-16 text-foreground">
          How it works
        </h2>

        <div className="relative">
          {/* Connecting line */}
          <div className="absolute left-[27px] top-8 bottom-8 w-px bg-gradient-to-b from-primary/40 via-primary/20 to-transparent hidden md:block" />

          <div className="space-y-0">
            {steps.map((step, index) => (
              <div 
                key={index} 
                className="relative group"
              >
                <div className="flex gap-6 md:gap-10 py-8 items-start">
                  {/* Step number indicator */}
                  <div className="relative flex-shrink-0">
                    <div className="w-14 h-14 rounded-full bg-primary-muted flex items-center justify-center border-2 border-primary/20 group-hover:border-primary/40 group-hover:bg-primary/10 transition-all duration-300">
                      <span className="text-primary font-semibold text-sm tracking-wider">
                        {step.number}
                      </span>
                    </div>
                    {/* Pulse effect on hover */}
                    <div className="absolute inset-0 rounded-full bg-primary/10 scale-100 opacity-0 group-hover:scale-125 group-hover:opacity-100 transition-all duration-500 -z-10" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 pt-2">
                    <h3 className="text-h3 font-medium text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                      {step.title}
                    </h3>
                    <p className="text-body text-muted-foreground max-w-md">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Divider */}
                {index < steps.length - 1 && (
                  <div className="h-px bg-gradient-to-r from-border via-border/50 to-transparent ml-20 md:ml-24" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
