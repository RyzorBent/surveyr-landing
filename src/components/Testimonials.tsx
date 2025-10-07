import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      quote: "ResearchAI transformed our user research process. We went from 15% email response rates to 87% with WhatsApp interviews. The AI insights helped us identify pain points we never knew existed.",
      author: "Sarah Mwangi",
      role: "Head of UX Research, TechCorp Kenya"
    },
    {
      quote: "The diary studies feature is incredible. We captured authentic user behaviors over 2 weeks with 94% completion rates. The AI analysis revealed patterns that would have taken weeks to identify manually.",
      author: "James Ochieng",
      role: "Product Manager, FinTech Solutions"
    },
    {
      quote: "Finally, a research platform built for African markets. Our participants love the WhatsApp interface, and we're getting deeper insights than ever before. The ROI has been phenomenal.",
      author: "Amara Ndoye",
      role: "Research Director, Market Insights Ltd"
    }
  ];

  return (
    <section className="py-20 px-4 bg-muted">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">
            Loved by research teams worldwide
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See how leading organizations are transforming their research with WhatsApp-powered insights.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-card shadow-card hover:shadow-hover transition-all duration-300">
              <CardContent className="pt-6 space-y-4">
                <Quote className="w-10 h-10 text-primary/30" />
                <p className="text-card-foreground leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <div className="border-t border-border pt-4">
                  <p className="font-semibold text-foreground">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
