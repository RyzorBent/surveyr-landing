import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
  const faqs = [
    {
      question: "How does WhatsApp research achieve higher response rates?",
      answer: "WhatsApp is the preferred communication channel in African and emerging markets, with 89% response rates compared to 12% for email. Users feel more comfortable sharing authentic insights through familiar messaging interfaces."
    },
    {
      question: "What types of research can I conduct?",
      answer: "Our platform supports AI-powered interviews, digital diary studies, usability testing, customer satisfaction surveys, and market research. All optimized for WhatsApp engagement with multi-channel recruitment."
    },
    {
      question: "Is the platform GDPR and POPIA compliant?",
      answer: "Yes, we maintain full compliance with GDPR, POPIA, and other data protection regulations. All participant data is encrypted, anonymized, and stored securely with explicit consent management."
    },
    {
      question: "How does AI analysis work?",
      answer: "Our AI automatically extracts themes, performs sentiment analysis, and generates actionable insights from unstructured conversation data. It identifies patterns, pain points, and opportunities that manual analysis might miss."
    }
  ];

  return (
    <section id="faq" className="py-24 px-4 bg-background-alt scroll-mt-16">
      <div className="container mx-auto max-w-2xl">
        <h2 className="text-h2 text-center mb-12 text-foreground">
          Common questions
        </h2>

        <Accordion type="single" collapsible className="space-y-2">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`} 
              className="border-0 border-b border-border"
            >
              <AccordionTrigger className="text-left text-body font-medium hover:no-underline py-6 text-foreground">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-body pb-6">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQ;
