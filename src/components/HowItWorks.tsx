const HowItWorks = () => {
  const steps = [
    {
      title: "Define your question",
      description: "Start with what you want to learn about your users."
    },
    {
      title: "Invite participants",
      description: "Reach people through WhatsApp, SMS, or email."
    },
    {
      title: "Converse naturally",
      description: "AI guides the conversation with intelligent follow-ups."
    },
    {
      title: "Receive structured insight",
      description: "Get themes, patterns, and actionable recommendations."
    }
  ];

  return (
    <section id="how-it-works" className="py-24 px-4 bg-background-alt scroll-mt-16">
      <div className="container mx-auto max-w-2xl">
        <h2 className="text-h2 text-center mb-16 text-foreground">
          How it works
        </h2>

        <div className="space-y-0">
          {steps.map((step, index) => (
            <div 
              key={index} 
              className="relative py-10 border-b border-border last:border-0"
            >
              <h3 className="text-h3 font-medium text-foreground mb-3">
                {step.title}
              </h3>
              <p className="text-body text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
