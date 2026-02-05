const SocialProof = () => {
  const logos = [
    "TechCorp",
    "FinanceX",
    "HealthPlus",
    "EduGlobal",
    "RetailCo",
    "MediaHub",
  ];

  return (
    <section className="py-16 px-4 bg-background-alt">
      <div className="container mx-auto">
        <p className="text-center text-muted-foreground text-body mb-10">
          Trusted by research teams across Africa
        </p>
        
        <div className="flex flex-wrap justify-center items-center gap-12">
          {logos.map((logo, i) => (
            <div
              key={i}
              className="text-muted-foreground/40 font-medium text-lg tracking-wide"
            >
              {logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
