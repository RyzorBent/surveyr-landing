import { useState, useEffect } from "react";

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      quote: "ResearchAI transformed our user research. We went from 15% response rates to 87% with WhatsApp interviews.",
      author: "Sarah Mwangi",
      role: "Head of UX Research, TechCorp Kenya"
    },
    {
      quote: "The diary studies feature is incredible. We captured authentic user behaviors over 2 weeks with 94% completion rates.",
      author: "James Ochieng",
      role: "Product Manager, FinTech Solutions"
    },
    {
      quote: "Finally, a research platform built for African markets. Our participants love the WhatsApp interface.",
      author: "Amara Ndoye",
      role: "Research Director, Market Insights Ltd"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const testimonial = testimonials[currentIndex];

  return (
    <section className="py-24 px-4 bg-background">
      <div className="container mx-auto max-w-3xl text-center">
        <div 
          key={currentIndex}
          className="animate-fade-in"
        >
          <blockquote className="text-h2 font-normal text-foreground leading-relaxed mb-8">
            "{testimonial.quote}"
          </blockquote>
          <div className="text-muted-foreground">
            <p className="font-medium text-foreground">{testimonial.author}</p>
            <p className="text-small">{testimonial.role}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
